"""Baut die Dachdaten einer NRW-Gemeinde für die PV-Haustür-App.

Quelle Dächer: Solarkataster NRW (LANUK), Open Data
Quelle Adressen: OpenStreetMap (Overpass API), © OpenStreetMap-Mitwirkende, ODbL

Aufruf: python build_gemeinde.py "Bochum" <ausgabeordner>
Schreibt <ausgabeordner>/gemeinden/<slug>.json, aktualisiert <ausgabeordner>/gemeinden.json
und legt einen Bericht in <ausgabeordner>/berichte/<slug>.txt ab.
"""
import io, json, os, re, sys, time, unicodedata, zipfile, glob, tempfile, datetime

import requests
import geopandas as gpd
import pandas as pd
from shapely.geometry import Point

BASE = "https://www.opengeodata.nrw.de/produkte/umwelt_klima/energie/solarkataster/photovoltaik/"
OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]
UA = {"User-Agent": "pv-haustuer-app (GitHub Actions, private Nutzung)"}

log_lines = []
def log(*a):
    s = " ".join(str(x) for x in a)
    print(s, flush=True)
    log_lines.append(s)


def norm(s):
    s = s.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "", s)


def slugify(s):
    s = s.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def find_zip(name):
    r = requests.get(BASE, headers=UA, timeout=120)
    r.raise_for_status()
    txt = r.text
    names = sorted(set(re.findall(r"Solarkataster-Potentiale-Photovoltaik_\d+_[^\"'<>\s]*?_Shape\.zip", txt)))
    log(f"Index: {len(names)} Shape-Dateien gefunden")
    want = norm(name)
    exact = [n for n in names if norm(n.split("_")[2]) == want]
    cands = exact or [n for n in names if want in norm(n)]
    if not cands:
        raise SystemExit(f"Keine Gemeinde passend zu '{name}' gefunden. Beispiele: {names[:15]}")
    fn = cands[0]
    urls = re.findall(r"https?://[^\"'<>\s]*" + re.escape(fn), txt)
    url = urls[0] if urls else BASE + fn
    pretty = fn.split("_")[2]
    log(f"Gemeinde-Datei: {fn} -> {url}")
    return url, pretty, fn.split("_")[1]


def pick(cols, *patterns, exclude=()):
    for p in patterns:
        for c in cols:
            if re.search(p, c, re.I) and not any(re.search(e, c, re.I) for e in exclude):
                return c
    return None


def overpass(bbox):
    s, w, n, e = bbox
    q = f"""[out:json][timeout:300];
(node["addr:housenumber"]["addr:street"]({s},{w},{n},{e});
 way["addr:housenumber"]["addr:street"]({s},{w},{n},{e});
 relation["addr:housenumber"]["addr:street"]({s},{w},{n},{e}););
out center tags;"""
    last = None
    for attempt in range(4):
        for url in OVERPASS:
            try:
                r = requests.post(url, data={"data": q}, headers=UA, timeout=400)
                if r.status_code == 200:
                    return r.json()["elements"]
                last = f"{url}: HTTP {r.status_code}"
            except Exception as ex:  # noqa
                last = f"{url}: {ex}"
            log("Overpass-Fehler:", last)
        time.sleep(30)
    raise SystemExit("Overpass nicht erreichbar: " + str(last))


def main():
    name, out = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(out, "gemeinden"), exist_ok=True)
    os.makedirs(os.path.join(out, "berichte"), exist_ok=True)
    url, pretty, ags = find_zip(name)
    slug = slugify(pretty)

    tmp = tempfile.mkdtemp()
    with requests.get(url, headers=UA, timeout=900, stream=True) as r:
        r.raise_for_status()
        zp = os.path.join(tmp, "d.zip")
        with open(zp, "wb") as f:
            for ch in r.iter_content(1 << 20):
                f.write(ch)
    log(f"Download: {os.path.getsize(zp)/1e6:.1f} MB")
    zipfile.ZipFile(zp).extractall(tmp)
    shps = glob.glob(os.path.join(tmp, "**", "*.shp"), recursive=True)
    log("Shapes:", [os.path.basename(s) for s in shps])
    shp = max(shps, key=os.path.getsize)
    roofs = gpd.read_file(shp)
    log(f"Dachflächen: {len(roofs)}  CRS: {roofs.crs}")
    log("Spalten:", list(roofs.columns))
    log("Beispiel:\n" + roofs.drop(columns="geometry").head(5).to_string())
    log("Statistik:\n" + roofs.drop(columns="geometry").describe(include="all").T.head(40).to_string())

    cols = [c for c in roofs.columns if c != "geometry"]
    c_kwp = pick(cols, r"kwp", r"leist", exclude=(r"spez",))
    c_kwh = pick(cols, r"str.*ertr", r"ertrag", r"kwh", exclude=(r"spez", r"m2", r"qm"))
    c_area = pick(cols, r"mod.*fl", r"modul", r"eig.*fl", r"fl.*eig", r"flaech", r"area", exclude=(r"spez",))
    c_neig = pick(cols, r"neig", r"tilt", r"slope")
    c_ausr = pick(cols, r"ausr", r"azim", r"orient", r"aspect")
    c_gid = pick(cols, r"geb.*id", r"gml", r"oi$", r"objid", r"building")
    log(f"Zuordnung: kWp={c_kwp} kWh={c_kwh} Fläche={c_area} Neigung={c_neig} Ausrichtung={c_ausr} Gebäude-ID={c_gid}")
    if not c_kwp:
        raise SystemExit("Keine Leistungs-Spalte erkannt – Bericht prüfen.")

    roofs = roofs.to_crs(25832)
    roofs["cx"] = roofs.geometry.representative_point().x
    roofs["cy"] = roofs.geometry.representative_point().y
    num = lambda c: pd.to_numeric(roofs[c], errors="coerce").fillna(0) if c else 0
    roofs["_kwp"] = num(c_kwp)
    roofs["_kwh"] = num(c_kwh)
    roofs["_area"] = num(c_area) if c_area else roofs.geometry.area
    roofs["_neig"] = num(c_neig)
    roofs["_ausr"] = roofs[c_ausr].astype(str) if c_ausr else ""
    # kWp unrealistisch groß? (z.B. W statt kW)
    if roofs["_kwp"].median() > 200:
        roofs["_kwp"] = roofs["_kwp"] / 1000
        log("kWp durch 1000 geteilt (Einheit W erkannt)")

    b = roofs.to_crs(4326).total_bounds  # minx, miny, maxx, maxy
    bbox = (round(b[1], 5), round(b[0], 5), round(b[3], 5), round(b[2], 5))
    log("BBox:", bbox)
    els = overpass(bbox)
    rows = []
    for e in els:
        t = e.get("tags", {})
        lat = e.get("lat") or (e.get("center") or {}).get("lat")
        lon = e.get("lon") or (e.get("center") or {}).get("lon")
        if lat is None:
            continue
        for hn in re.split(r"[;,]", t["addr:housenumber"]):
            rows.append((t["addr:street"].strip(), hn.strip(), t.get("addr:postcode", ""), lat, lon))
    adr = pd.DataFrame(rows, columns=["str", "hn", "plz", "lat", "lon"]).drop_duplicates(["str", "hn"])
    log(f"Adressen (OSM): {len(adr)}")
    ag = gpd.GeoDataFrame(adr, geometry=gpd.points_from_xy(adr.lon, adr.lat), crs=4326).to_crs(25832)

    pts = gpd.GeoDataFrame(roofs[["_kwp", "_kwh", "_area", "_neig", "_ausr"]],
                           geometry=gpd.points_from_xy(roofs.cx, roofs.cy), crs=25832)
    j = gpd.sjoin_nearest(pts, ag[["str", "hn", "plz", "lat", "lon", "geometry"]], max_distance=35, how="inner")
    log(f"Dachflächen mit Adresse: {j.index.nunique()} von {len(pts)}")

    def best_dir(g):
        g2 = g[g["_kwh"] > 0] if (g["_kwh"] > 0).any() else g
        return g2.loc[g2["_kwp"].idxmax(), "_ausr"] if len(g2) else ""

    agg = j.groupby(["str", "hn"]).agg(plz=("plz", "first"), lat=("lat", "first"), lon=("lon", "first"),
                                       kwp=("_kwp", "sum"), kwh=("_kwh", "sum"), area=("_area", "sum"),
                                       n=("_kwp", "size"))
    dirs = j.groupby(["str", "hn"]).apply(best_dir)
    agg["dir"] = dirs
    agg = agg.reset_index()
    agg = agg[agg.kwp >= 1.0]
    log(f"Adressen mit Potenzial >= 1 kWp: {len(agg)}")

    def hn_key(h):
        m = re.match(r"(\d+)(.*)", h)
        return (int(m.group(1)), m.group(2)) if m else (99999, h)

    streets = {}
    for s, g in agg.groupby("str"):
        g = g.sort_values("hn", key=lambda col: col.map(hn_key))
        streets[s] = [[r.hn, round(r.lat, 6), round(r.lon, 6), round(r.kwp, 1), int(round(r.kwh)),
                       int(round(r.area)), str(r.dir)[:12], r.plz] for r in g.itertuples()]
    data = {
        "gemeinde": pretty, "ags": ags,
        "stand": datetime.date.today().isoformat(),
        "felder": ["hausnr", "lat", "lon", "kWp", "kWh_jahr", "flaeche_m2", "ausrichtung", "plz"],
        "quelle": "Solarkataster NRW (LANUK, Datenlizenz Deutschland – Zero) + Adressen © OpenStreetMap-Mitwirkende (ODbL)",
        "strassen": streets,
    }
    with open(os.path.join(out, "gemeinden", slug + ".json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    log(f"Geschrieben: {slug}.json mit {len(streets)} Straßen")

    idx_p = os.path.join(out, "gemeinden.json")
    idx = json.load(open(idx_p, encoding="utf-8")) if os.path.exists(idx_p) else {"gemeinden": {}}
    idx["gemeinden"][slug] = {"name": pretty, "stand": data["stand"], "strassen": len(streets),
                              "adressen": int(len(agg))}
    json.dump(idx, open(idx_p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    try:
        main()
    except BaseException:
        import traceback
        log(traceback.format_exc())
        raise
    finally:
        if len(sys.argv) > 2:
            os.makedirs(os.path.join(sys.argv[2], "berichte"), exist_ok=True)
            with open(os.path.join(sys.argv[2], "berichte", slugify(sys.argv[1]) + ".txt"), "w") as f:
                f.write("\n".join(log_lines))
