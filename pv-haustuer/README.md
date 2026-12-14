# PV-Haustür

Web-App für den PV-Vertrieb an der Haustür: Route vorbereiten, an der Tür die Ersparnis pro Monat zeigen, Häuser abhaken.

Link: https://p5gv5yshgj-hub.github.io/pv-haustuer/

## Aufbau

| Teil | Wo |
|---|---|
| App | `pv-haustuer/index.html` (eine Datei, läuft komplett im Browser) |
| Datenbau | `pv-haustuer/tools/build_gemeinde.py` + `.github/workflows/pv-haustuer-daten.yml` |
| Gebaute Dachdaten | Branch `pv-haustuer-state`, Ordner `daten/` (`gemeinden.json` + `gemeinden/<name>.json`) |
| Gemeinden-Liste | `pv-haustuer/gemeinden.txt` – neue Zeile = Gemeinde wird gebaut |

## Datenschutz

- Im Repository liegen nur der App-Code und öffentliche Daten (Solarkataster NRW, OSM-Adressen).
- Routen, Status, Notizen, Kundenzahlen und der optionale GitHub-Schlüssel bleiben **nur auf dem Gerät** (localStorage/IndexedDB).

## Neue Gemeinde

1. In der App unter **Route → Neue Gemeinde anfordern** (mit hinterlegtem Schlüssel), oder
2. auf GitHub unter Actions → `pv-haustuer-daten` → *Run workflow*, oder
3. Zeile in `gemeinden.txt` ergänzen.

## Routendatei (Modus „Von Claude“)

```json
{"typ":"pv-route","name":"Harpen Test","sortiert":true,
 "haeuser":[{"str":"Musterstraße","hn":"1","plz":"44805","lat":51.5,"lon":7.27,"kwp":8.2,"kwh":7100,"area":48,"dir":"Süd"}]}
```

## Quellen

- Solarkataster NRW, LANUK – Datenlizenz Deutschland – Zero 2.0
- Adressen © OpenStreetMap-Mitwirkende (ODbL)
- Rechnung: vereinfachtes Schätzmodell, keine verbindliche Zusage.
