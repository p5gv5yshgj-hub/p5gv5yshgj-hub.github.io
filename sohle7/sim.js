// Krawall auf Sohle 7 – Spieldaten, Partieregeln, Kampf und Computergegner (ohne Grafik)
'use strict';
const COLS = 5, ROWS = 4, BENCH = 5, MAXSTAR = 4;

// Vier Trupps, je ein Wort. 2 verschiedene Figuren = kleiner Bonus, 3 = großer Bonus, immer fürs ganze Team
const ORIGIN = {
  zeche:   {n:'Zeche',   w:'Schild',  c:'#f2b01e', v:[0,.18,.38], z:['','+18 %','+38 %']},
  huette:  {n:'Hütte',   w:'Kraft',   c:'#ee5a2c', v:[0,.18,.38], z:['','+18 %','+38 %']},
  kolonie: {n:'Kolonie', w:'Heilung', c:'#43a85c', v:[0,.015,.034],z:['','klein','groß']},
  schenke: {n:'Schenke', w:'Tempo',   c:'#9c55c8', v:[0,.08,.18], z:['','+8 %','+18 %']}
};
const vorne = id => UNITS[id].r==='malocher'||UNITS[id].r==='schlaeger';
// hp, dmg, as = Angriffe/Sek., rg = Reichweite in Feldern, mana = Schwung bis zur Fähigkeit
const UNITS = {
  hauer:    {n:'Hauer Hannes',w:'Haut hart zu',     cost:2,o:'zeche',  r:'schlaeger',hp:510,dmg:53,as:.85,rg:1.3,mana:60, ab:'Spitzhacke',     ad:'Haut mit 220 % Schaden zu.'},
  tauben:   {n:'Taubenvatter',w:'Trifft drei',     cost:2,o:'kolonie',r:'werfer',   hp:450,dmg:52,as:.8, rg:4.2,mana:70, ab:'Taubenschlag',   ad:'3 Tauben treffen zufällige Gegner mit 110 % Schaden.'},
  wirt:     {n:'Wirt Willi',w:'Lockt Gegner an',       cost:2,o:'schenke',r:'malocher', hp:670,dmg:34,as:.65,rg:1.3,mana:70, ab:'Lokalrunde',     ad:'Schild in Höhe von 30 % seines Lebens. Gegner in der Nähe gehen auf ihn los.'},
  pferd:    {n:'Grubenpferd Lotte',w:'Betäubt ringsum',cost:3,o:'zeche',  r:'malocher', hp:800,dmg:40,as:.7, rg:1.3,mana:80, ab:'Huftritt',       ad:'150 % Schaden an allen direkt daneben, 1 Sek. betäubt.'},
  schmelzer:{n:'Schmelzer Schorsch',w:'Verbrennt viele',cost:3,o:'huette',r:'werfer',   hp:445,dmg:62,as:.7, rg:3.8,mana:80, ab:'Flüssiges Eisen',ad:'150 % Schaden auf einer Fläche, danach brennt es 3 Sek.'},
  oma:      {n:'Oma Erna',w:'Heilt einen',         cost:3,o:'kolonie',r:'kuemmerer',hp:590,dmg:46,as:.7, rg:3.4,mana:60, ab:'Erbsensuppe',    ad:'Heilt den schwächsten Kumpel kräftig.'},
  wasch:    {n:'Waschfrau Wilma',w:'Betäubt einen',  cost:3,o:'kolonie',r:'schlaeger',hp:600,dmg:56,as:.85,rg:1.3,mana:62, ab:'Nasser Lappen',  ad:'180 % Schaden und 1,5 Sek. betäubt.'},
  steiger:  {n:'Steiger Stratmann',w:'Trifft viele',cost:4,o:'zeche',  r:'werfer',   hp:530,dmg:68,as:.75,rg:4.2,mana:75, ab:'Grubengas',      ad:'Gaswolke: 100 % Schaden, Gegner darin schlagen 4 Sek. 35 % langsamer.'},
  kalle:    {n:'Quetsch-Kalle',w:'Macht schneller',    cost:4,o:'schenke',r:'kuemmerer',hp:690,dmg:60,as:.75,rg:3.4,mana:70, ab:'Schunkelmarsch', ad:'Kumpel in der Nähe schlagen 4 Sek. 45 % schneller.'},
  amboss:   {n:'Amboss-Otto',w:'Betäubt ringsum',      cost:4,o:'huette', r:'malocher', hp:930,dmg:53,as:.6,rg:1.3,mana:90, ab:'Ambossschlag',   ad:'140 % Schaden im Umkreis, 1,3 Sek. betäubt.'},
  doktor:   {n:'Doktor Quacksalb',w:'Heilt alle', cost:5,o:'huette', r:'kuemmerer',hp:690,dmg:65,as:.75,rg:3.4,mana:85, ab:'Riechsalz',      ad:'Heilt das ganze Team.'},
  boxer:    {n:'Preisboxer Pitter',w:'K.-o.-Schlag',cost:5,o:'schenke',r:'schlaeger',hp:730,dmg:67,as:1.0,rg:1.3,mana:70, ab:'Uppercut',       ad:'350 % Schaden, der Gegner fliegt nach hinten.'},
  gustav:   {n:'Gärtner Gustav',w:'Heilt sich selbst',   cost:2,o:'kolonie',r:'malocher', hp:670,dmg:34,as:.65,rg:1.3,mana:70, ab:'Kohlkopf',       ad:'Heilt sich um 35 % seines Lebens.'},
  heinz:    {n:'Heizer Heinz',w:'Haut ringsum',     cost:3,o:'huette', r:'schlaeger',hp:590,dmg:55,as:.8, rg:1.3,mana:70, ab:'Feuerschaufel',  ad:'175 % Schaden an allen direkt daneben.'},
  siggi:    {n:'Skat-Siggi',w:'Trifft vier',       cost:3,o:'schenke',r:'werfer',   hp:520,dmg:62,as:.75,rg:4.2,mana:70, ab:'Grand Hand',     ad:'Vier Karten treffen je einen Gegner mit 95 % Schaden.'},
  karl:     {n:'Kanari-Karl',w:'Schützt alle',      cost:4,o:'zeche',  r:'kuemmerer',hp:650,dmg:54,as:.75,rg:3.4,mana:80, ab:'Kanarienalarm',  ad:'Das ganze Team bekommt ein Schild.'}
};
const COMBOS = {
  schlagwetter:{n:'Schlagwetter',k:'Gaswolke explodiert!',   u:['steiger','schmelzer'],d:'Das Grubengas entzündet sich: Explosion mit 220 % Schaden auf der ganzen Wolke.'},
  lore:        {n:'Volle Lore',k:'Kohlenlore überrollt eine Spalte!',     u:['hauer','pferd'],      d:'Zu Kampfbeginn rast eine Kohlenlore durch die Spalte vom Grubenpferd und betäubt alles, was im Weg steht.'},
  klatsch:     {n:'Kaffeeklatsch',k:'Beide bekommen ein Schild!',  u:['oma','wasch'],        d:'Beide starten mit Schild (35 %). Omas Suppe reicht für zwei.'},
  walzer:      {n:'Taubenwalzer',k:'Tauben treffen doppelt!',   u:['tauben','kalle'],     d:'Jeder Angriff vom Taubenvatter trifft zwei Gegner.'},
  gedeck:      {n:'Herrengedeck',k:'Pitter schlägt schneller!',   u:['wirt','boxer'],       d:'Pitter schlägt 18 % schneller, und Willis Lokalrunde gibt auch ihm ein Schild.'},
  lunge:       {n:'Eiserne Lunge',k:'Otto steht wieder auf!',  u:['amboss','doktor'],    d:'Fällt Otto, steht er einmal mit 40 % Leben wieder auf.'},
  dampf:       {n:'Unter Dampf',k:'Heinz legt sofort los!',    u:['heinz','karl'],      d:'Heizer Heinz startet mit vollem Schwung.'},
  garten:      {n:'Gartenlokal',k:'Siggi wirft schneller!',    u:['gustav','siggi'],    d:'Siggi wirft 18 % schneller, Gustav startet mit Schild (25 %).'}
};
const LEADERS = {
  krause:{n:'Obersteiger Krause',d:'Du startest mit 5 Kohle mehr.'},
  lotte: {n:'Kneipen-Käthe',     d:'Nach einer Niederlage gibt es 3 Kohle extra.'},
  baron: {n:'Baron von Flöz',    d:'Jede Runde 1 Kohle extra.'},
  wuttke:{n:'Wachtmeister Wuttke',d:'Zweimal pro Runde kommen neue Leute gratis.'}
};
const MODS = {
  normal:  {n:'Normalschicht',   d:'Keine Sonderregel. Einfach Krawall.'},
  zahltag: {n:'Zahltag',         d:'Jede dritte Runde gibt es 5 Kohle extra.'},
  akkord:  {n:'Akkordlohn',      d:'Wer gewinnt, bekommt 2 Kohle extra.'},
  luft:    {n:'Dicke Luft',      d:'Heilung wirkt nur halb so stark.'},
  kaffee:  {n:'Starker Kaffee',  d:'Fähigkeiten laden 40 % schneller auf.'},
  frueh:   {n:'Frühschicht',     d:'Alle starten mit 4 Kohle mehr.'}
};
// Solange Trupps noch nicht freigeschaltet sind, gleicht das den fehlenden Bonus aus (nur Schaden)
const AUSGLEICH={tauben:.86,gustav:.88,oma:.93,wasch:.95,wirt:.93,siggi:.96,amboss:1.28,heinz:1.24,schmelzer:1.18,karl:1.14,pferd:1.1,steiger:1.06};
// Rivalen: jeder setzt immer auf seinen Trupp (o)
const RIVALEN = {
  berta:  {n:'Brikett-Berta',   o:'zeche'},   kuno: {n:'Kohlen-Kuno',  o:'zeche'},  geroell:{n:'Graf Geröll', o:'zeche'},
  ede:    {n:'Eisen-Ede',       o:'huette'},  frieda:{n:'Funken-Frieda',o:'huette'}, rudi:   {n:'Ruß-Rudi',    o:'huette'},
  hilde:  {n:'Hühner-Hilde',    o:'kolonie'}, rolf: {n:'Rüben-Rolf',   o:'kolonie'},
  walli:  {n:'Würfel-Walli',    o:'schenke'}, toni: {n:'Tango-Toni',   o:'schenke'}
};
// Bosse, einer pro Sohle, in Runde 5 und 10. gefahr() liefert die Kumpel, die seine Attacke trifft (nach Startplatz).
const nah = (a,b) => a!==b && Math.max(Math.abs(a.c-b.c),Math.abs(a.r-b.r))<=1;
const BOSSE = [
  {id:'zkorb',m:1.08,    n:'Der Korbfresser',   w:'Packt jeden, der allein steht',           t:'Stell sie zusammen!',   ruf:'Komm her!',   g:us=>us.filter(u=>!us.some(v=>nah(u,v)))},
  {id:'zgaul',    n:'Gaul Goliath',      w:'Trampelt die vordere Reihe nieder',       t:'Weg von ganz vorn!',    ruf:'Trampel!',    g:us=>us.filter(u=>u.r===0), z:(c,r)=>r===0},
  {id:'zkoloss',m:1.18,  n:'Der Kohlenkoloss',  w:'Wirft Brocken auf die hintere Reihe',     t:'Weg von ganz hinten!',  ruf:'Steinschlag!',g:us=>us.filter(u=>u.r===3), z:(c,r)=>r===3},
  {id:'zlok',     n:'Der Dampfbulle',     w:'Überrollt die vollste Spalte',            t:'Verteil sie!',          ruf:'Tuuut!',      g:us=>{ const s=spalte(us); return us.filter(u=>u.c===s); }, z:(c,r,us)=>c===spalte(us)},
  {id:'zrohr',m:.93,    n:'Rohr-Rabauke',      w:'Spült weg, wer Schulter an Schulter steht',t:'Lass Lücken!',         ruf:'Wasser marsch!',g:us=>us.filter(u=>us.some(v=>v!==u&&v.r===u.r&&Math.abs(v.c-u.c)===1))},
  {id:'zkristall',m:.95,n:'Königin Kristalla', w:'Schießt Splitter auf beide Ränder',       t:'Ab in die Mitte!',      ruf:'Zersplittert!',g:us=>us.filter(u=>u.c===0||u.c===4), z:c=>c===0||c===4},
  {id:'zglut',m:.95,    n:'Der Glutfürst',     w:'Verbrennt alle, neben denen keiner aus der Kolonie steht',t:'Grüne schützen!',ruf:'Brennt!', g:us=>us.filter(u=>UNITS[u.id].o!=='kolonie'&&!us.some(v=>UNITS[v.id].o==='kolonie'&&nah(u,v)))}
];
function spalte(us){ const n=[0,0,0,0,0]; us.forEach(u=>n[u.c]++); const m=Math.max(...n); return m>1?n.indexOf(m):-1; }
const BOSSRUNDEN=[5,10], bossRunde=g=>g.boss!==undefined&&BOSSRUNDEN.includes(g.round), bossIn=g=>g.boss===undefined?0:(BOSSRUNDEN.find(r=>r>g.round)||0)-g.round;
const BOSS_HP=[4900,11900], BOSS_DMG=[340,640];
function machBoss(g){ const b=BOSSE[g.boss], z=g.round>=10?1:0; g.bossP={boss:true,name:b.n,hp:1,units:[{uid:-1,id:b.id,star:1,b:-1,c:2,r:1.35}],
  mhp:BOSS_HP[z]*(1+.045*(g.botLevel-1))*(1-.09*g.easy)*(g.trupps===false?.86:1), mdmg:(b.m||1)*BOSS_DMG[z]*(1+.045*(g.botLevel-1))*(1-.09*g.easy), wut:!!z}; }
const POOL = {2:16,3:14,4:12,5:10};
const LVL = l => 1 + .04*(l-1);
const STAR = s => 1.65**(s-1);
const copies = s => 2**(s-1);
const rnd = a => a[Math.random()*a.length|0];
const teamSize = r => r<2?2 : r<4?3 : r<6?4 : r<8?5 : 6;
const odds = r => r<=2?[70,30,0,0] : r<=5?[45,35,20,0] : r<=8?[28,34,27,11] : [18,28,32,22];

/* ---------- Partie ---------- */
let UID = 1, TR = true; // TR: zählen Trupps in dieser Partie?
function newMatch(o){ // o: units[], combos[], leader, levels{}, botLevel, skill(0..1), mod
  const da=new Set(o.units.map(u=>UNITS[u].o)), riv=Object.keys(RIVALEN).filter(k=>da.has(RIVALEN[k].o)).sort(()=>Math.random()-.5), wer=[]; for(const k of riv) if(wer.length<3&&!wer.some(x=>RIVALEN[x].o===RIVALEN[k].o)) wer.push(k); for(const k of riv) if(wer.length<3&&!wer.includes(k)) wer.push(k);
  const g = {round:0, units:o.units, combos:o.combos, mod:o.mod||'normal', pool:{}, players:[], out:[], botLevel:o.botLevel||1, skill:o.skill??.5, easy:o.easy||0, lastFoe:-1, boss:o.boss, bossL:o.bossL, faeh:o.faeh!==false, trupps:o.trupps!==false}; TR=g.trupps;
  for(const u of o.units) g.pool[u] = POOL[UNITS[u].cost];
  const lk = ['krause','lotte','baron'];
  for(let i=0;i<4;i++) g.players.push({i, name:i?RIVALEN[wer[i-1]].n:'Du', bild:i?'r'+wer[i-1]:null, bot:i>0||!!o.allBots, leader:i?lk[(i-1)%3]:o.leader, hp:100, kohle:(g.mod==='frueh'?4:0)+((i?lk[(i-1)%3]:o.leader)==='krause'?5:0),
    units:[], shop:[], levels:i?null:(o.levels||{}), won:null, streak:0, fav:i?RIVALEN[wer[i-1]].o:rnd(Object.keys(ORIGIN)), wins:0});
  return g;
}
const lvlOf = (g,p,id) => p.levels ? (p.levels[id]||1) : g.botLevel;
const onBoard = p => p.units.filter(u=>u.b<0);
const onBench = p => p.units.filter(u=>u.b>=0);
function drawShop(g,p){
  const w = odds(g.round), out=[];
  for(let k=0;k<3;k++){
    const da = g.units.filter(u=>g.pool[u]>0), neu = da.filter(u=>!out.includes(u)), c = neu.length?neu:da, tot = c.map(u=>w[UNITS[u].cost-2]*g.pool[u]/POOL[UNITS[u].cost]/ g.units.filter(v=>UNITS[v].cost===UNITS[u].cost).length);
    let s = tot.reduce((a,b)=>a+b,0)*Math.random(), pick=c[0];
    for(let i=0;i<c.length;i++){ s-=tot[i]; if(s<=0){pick=c[i];break;} }
    out.push(pick||null);
  }
  p.shop = out;
}
function startRound(g){
  TR=g.trupps!==false;
  g.round++; if(g.bossL) g.boss=g.round<=5?g.bossL[0]:g.bossL[1]??undefined;
  for(const p of g.players){ if(p.hp<=0) continue;
    let inc = 7 - (p.i?g.easy||0:0);
    if(g.mod==='zahltag' && g.round%3===0) inc+=5; if(p.leader==='baron') inc+=1;
    p.kohle += inc; p.frei = p.leader==='wuttke'?2:0; drawShop(g,p);
  }
  for(const p of g.players) if(p.bot && p.hp>0) botTurn(g,p);
  if(bossRunde(g)){ g.pairs=[]; machBoss(g); } else { g.bossP=null; pairUp(g); }
}
function pairUp(g){
  const a = g.players.filter(p=>p.hp>0).map(p=>p.i); g.pairs=[];
  if(a.length===2){ g.pairs=[[a[0],a[1]]]; return; }
  if(a.length===4){ const rot=[[0,1,2,3],[0,2,1,3],[0,3,1,2]][(g.round-1)%3]; g.pairs=[[rot[0],rot[1]],[rot[2],rot[3]]]; return; }
  if(a.length===3){ const k=g.round%3, s=a[k], rest=a.filter(x=>x!==s); // einer kämpft gegen ein Abbild
    const human = a.includes(0)&&s===0; g.pairs=[[rest[0],rest[1]],[s,human?rest[g.round%2]:rest[0],true]]; }
}
function foeOf(g,i){ if(g.bossP) return g.bossP; for(const [a,b,gh] of g.pairs){ if(a===i) return g.players[b]; if(b===i&&!gh) return g.players[a]; } return null; }
function freeBench(p){ for(let b=0;b<BENCH;b++) if(!p.units.some(u=>u.b===b)) return b; return -1; }
function freeCell(p,id,combos=[]){
  const pref = {malocher:[0,1,2,3],schlaeger:[0,1,2,3],kuemmerer:[2,3,1,0],werfer:[3,2,1,0]}[UNITS[id].r];
  const frei=(c,r)=>c>=0&&c<COLS&&r>=0&&r<ROWS&&!p.units.some(u=>u.b<0&&u.c===c&&u.r===r);
  for(const k of combos){ const q=COMBOS[k].u; if(!q.includes(id)) continue; const o=p.units.find(u=>u.b<0&&u.id!==id&&q.includes(u.id)); if(o) for(const r of pref) if(Math.abs(r-o.r)<=1) for(const d of [1,-1,0]) if(frei(o.c+d,r)) return [o.c+d,r]; }
  for(const r of pref) for(const c of [2,1,3,0,4]) if(!p.units.some(u=>u.b<0&&u.c===c&&u.r===r)) return [c,r];
}
function tryMerge(g,p){ // liefert die Liste der Verschmelzungen
  const done=[];
  for(let again=true;again;){ again=false;
    outer: for(const a of p.units) for(const b of p.units) if(a!==b && a.id===b.id && a.star===b.star && a.star<MAXSTAR){
      const keep = a.b<0?a:b.b<0?b:a, gone = keep===a?b:a;
      keep.star++; p.units.splice(p.units.indexOf(gone),1); p.kohle += 1;
      done.push(keep); again=true; break outer;
    }
  }
  return done;
}
function buy(g,p,slot){
  const id=p.shop[slot]; if(!id) return {err:'leer'};
  const cost=UNITS[id].cost; if(p.kohle<cost) return {err:'Zu wenig Kohle'};
  if(g.pool[id]<=0) return {err:'Davon ist keiner mehr da'};
  const canMerge = p.units.some(u=>u.id===id&&u.star===1), bench=freeBench(p), room = onBoard(p).length<teamSize(g.round);
  if(!canMerge && bench<0 && !room) return {err:'Alles voll. Verkauf erst einen.'};
  p.kohle-=cost; g.pool[id]--; p.shop[slot]=null;
  const u={uid:UID++, id, star:1, b:bench, c:0, r:0};
  if(room&&!canMerge){ const f=freeCell(p,id,g.combos); u.b=-1; u.c=f[0]; u.r=f[1]; } else if(bench<0) u.b=99;
  p.units.push(u);
  return {u, merges:tryMerge(g,p)};
}
const sellValue = u => UNITS[u.id].cost*copies(u.star) - 1;
function sell(g,p,u){ p.units.splice(p.units.indexOf(u),1); p.kohle+=sellValue(u); g.pool[u.id]+=copies(u.star); }
function reroll(g,p){ if(p.frei>0) p.frei--; else if(p.kohle<1) return false; else p.kohle-=1; drawShop(g,p); return true; }
function countTraits(units){ if(!TR) return {};
  const t={}, seen=new Set();
  for(const u of units){ if(seen.has(u.id)) continue; seen.add(u.id); const d=UNITS[u.id]; if(d) t[d.o]=(t[d.o]||0)+1; }
  return t;
}
const tier = n => n>=3?2:n>=2?1:0;
function activeCombos(units,allowed){
  const out=[];
  for(const k of allowed){ const [a,b]=COMBOS[k].u; let hit=null;
    for(const x of units) if(x.id===a) for(const y of units) if(y.id===b && Math.max(Math.abs(x.c-y.c),Math.abs(x.r-y.r))<=1 && (!hit||x.star+y.star>hit.s)) hit={k,a:x,b:y,s:x.star+y.star};
    if(hit) out.push(hit);
  }
  return out;
}

/* ---------- Computergegner ---------- */
const power = u => UNITS[u.id].cost**.8*STAR(u.star);
function teamScore(g,us){
  let s=us.reduce((a,u)=>a+power(u),0); const t=countTraits(us);
  for(const k in t) s*=1+[0,.12,.28][tier(t[k])]*(.4+.6*g.skill);
  const ids=new Set(us.map(u=>u.id));
  for(const k of g.combos) if(COMBOS[k].u.every(x=>ids.has(x))) s*=1+.12*g.skill;
  if(!us.some(u=>UNITS[u.id].r==='malocher'||UNITS[u.id].r==='schlaeger')) s*=.75;
  return s;
}
function pickTeam(g,p,n){
  const pool=[...p.units].sort((a,b)=>power(b)-power(a)); let team=pool.slice(0,n);
  for(let k=0;k<3;k++) for(let i=0;i<team.length;i++) for(const c of pool){ if(team.includes(c)) continue;
    const alt=[...team]; alt[i]=c; if(teamScore(g,alt)>teamScore(g,team)*1.001) team=alt; }
  return team;
}
function botTurn(g,p){
  const n=teamSize(g.round), sk=g.skill;
  const want = id => { const own=p.units.filter(u=>u.id===id), d=UNITS[id]; let s=0;
    if(own.some(u=>u.star===1)) s+=5; else if(own.length) s+=2.5;
    if(d.o===p.fav) s+=1.5*sk+1.2; if(!own.length&&p.units.some(u=>UNITS[u.id].o===d.o)) s+=1.4*sk;
    for(const k of g.combos){ const q=COMBOS[k].u; if(q.includes(id)&&p.units.some(u=>q.includes(u.id)&&u.id!==id)) s+=1.6*sk; }
    s+=(d.cost-2)*.5; if(p.units.length<n) s+=4; if(g.round>=6&&d.cost===2&&!own.length) s-=2; return s+Math.random()*(1.5-sk); };
  const shopping=()=>{ for(;;){ let best=-1,bs=2.2;
      p.shop.forEach((id,i)=>{ if(id&&UNITS[id].cost<=p.kohle){ const w=want(id); if(w>bs){bs=w;best=i;} } });
      if(best<0) return; if(buy(g,p,best).err){ // Platz schaffen
        const w=[...onBench(p)].sort((a,b)=>power(a)-power(b))[0]; if(!w||power(w)>=3||buy.guard>6) return; buy.guard++; sell(g,p,w); } } };
  buy.guard=0; shopping();
  const keep = p.hp<35||g.round>=11 ? 0 : 0;
  let rolls=0; while(p.kohle-1>=keep+2 && rolls++<14){ reroll(g,p); shopping(); }
  const team=pickTeam(g,p,n); placeBot(g,p,team);
}
function placeBot(g,p,team){
  const rest=p.units.filter(u=>!team.includes(u)); p.units=[...team,...rest];
  rest.forEach((u,i)=>{ if(i<BENCH) u.b=i; else { sell(g,p,u); } });
  const used=new Set(), key=(c,r)=>c+','+r;
  const put=(u,c,r)=>{u.b=-1;u.c=c;u.r=r;used.add(key(c,r));};
  const pref={malocher:[0,1,2,3],schlaeger:[0,1,2,3],kuemmerer:[1,2,3,0],werfer:[3,2,1,0]}, cols=[2,1,3,0,4].sort(()=>Math.random()-.5);
  const free=(u)=>{for(const r of pref[UNITS[u.id].r]) for(const c of cols) if(!used.has(key(c,r))) return [c,r];};
  const left=[...team].sort((a,b)=>['malocher','schlaeger','werfer','kuemmerer'].indexOf(UNITS[a.id].r)-['malocher','schlaeger','werfer','kuemmerer'].indexOf(UNITS[b.id].r));
  while(left.length){ const u=left.shift(); put(u,...free(u));
    if(Math.random()>.35+.65*g.skill) continue;
    for(const k of g.combos){ const q=COMBOS[k].u; if(!q.includes(u.id)) continue; const j=left.findIndex(v=>v.id!==u.id&&q.includes(v.id)); if(j<0) continue;
      const v=left[j]; let best=null; for(const r of pref[UNITS[v.id].r]) for(const dc of [1,-1,0]){ const c=u.c+dc; if(c<0||c>=COLS||Math.abs(r-u.r)>1||used.has(key(c,r))) continue; best=best||[c,r]; }
      if(best){ left.splice(j,1); put(v,...best); } }
  }
}

/* ---------- Vorschau: Probekämpfe gegen den nächsten Gegner ---------- */
function preview(g,A,B,n=14){ if(!onBoard(A).length) return -1; let m=0; for(let i=0;i<n;i++) m+=new Battle(g,A,B).run().marge; return m/n; } // -1 klar hinten … +1 klar vorn
/* ---------- Kampf ---------- */
class Battle{
  constructor(g,A,B){ // A steht unten (Reihen 4–7), B oben
    this.g=g; this.t=0; this.over=false; this.ev=[]; this.u=[]; this.shots=[]; this.clouds=[]; this.later=[]; this.win=null; this.dmgBy={};
    this.teams=[A,B].map((p,ti)=>{ const us=onBoard(p), tr=countTraits(us), T={p,tr,x:k=>tier(tr[k]||0),combos:activeCombos(us,g.combos)};
      if(p.boss){ const b=BOSSE.find(x=>x.id===us[0].id), d={mana:100,hp:p.mhp}; this.u.push(this.boss={src:us[0],id:b.id,star:1,team:ti,d,b,boss:true,wut:p.wut,x:2,y:1.65,hp:p.mhp,max:p.mhp,dmg:p.mdmg,as:.75,rg:1.75,mana:72,cd:1,stun:0,sh:0,haste:0,hasteV:0,slow:0,burn:0,burnV:0,burnBy:null,tg:null,alive:true,atk:0,move:false,face:-1,hit:0}); return T; }
      for(const s of us){ const d=UNITS[s.id], m=STAR(s.star)*LVL(lvlOf(g,p,s.id)), aus=(g.trupps===false?AUSGLEICH[s.id]||1:1)*(g.faeh===false?1.25:1);
        this.u.push({src:s,id:s.id,star:s.star,team:ti,d,x:ti?COLS-1-s.c:s.c,y:ti?3-s.r:4+s.r,hp:d.hp*m,max:d.hp*m,dmg:d.dmg*m*aus,as:d.as,rg:d.rg,mana:0,cd:.3+Math.random()*.4,
          stun:0,sh:0,haste:0,hasteV:0,slow:0,burn:0,burnV:0,burnBy:null,tg:null,alive:true,atk:0,move:false,face:ti?-1:1,hit:0}); }
      return T; });
    for(const u of this.u){ const T=this.teams[u.team], d=u.d; u.px=u.x; u.py=u.y;
      const b=k=>ORIGIN[k].v[T.x(k)];
      u.sh+=u.max*b('zeche'); u.dmg*=1+b('huette'); u.as*=1+b('schenke'); u.reg=u.max*b('kolonie'); u.arm=1; u.ls=0;
    }
    this.teams.forEach((T,ti)=>T.combos.forEach((c,i)=>{ const f=s=>this.u.find(u=>u.src===s&&u.team===ti), a=f(c.a), b=f(c.b);
      this.ev.push({k:'combo',c:c.k,a,b,ti,i});
      if(c.k==='schlagwetter') a.boom=true;
      if(c.k==='klatsch'){ a.sh+=a.max*.35; b.sh+=b.max*.35; a.two=true; }
      if(c.k==='walzer') a.twin=true;
      if(c.k==='gedeck'){ b.as*=1.18; a.mate=b; }
      if(c.k==='lunge') a.revive=true;
      if(c.k==='dampf') a.mana=a.d.mana;
      if(c.k==='garten'){ a.sh+=a.max*.25; b.as*=1.18; }
      if(c.k==='lore') this.later.push({t:.7,f:()=>{ const col=b.x, dm=(a.dmg+b.dmg)*1.2; this.ev.push({k:'lore',x:col,ti});
        for(const e of this.foes(ti)) if(Math.abs(e.x-col)<.8){ this.hurt(e,dm,a); this.stun(e,1.2); } }});
    }));
  }
  foes(t){ return this.u.filter(u=>u.alive&&u.team!==t); }
  mates(t){ return this.u.filter(u=>u.alive&&u.team===t); }
  /* Attacke des Bosses: trifft immer die Kumpel, die schon beim Aufstellen markiert waren */
  bossAttacke(u){ const wahl=new Set(u.b.g(this.u.filter(q=>q.team!==u.team).map(q=>q.src))), Z=this.foes(u.team).filter(q=>wahl.has(q.src)), erst=!u.n; u.n=(u.n||0)+1; u.mana=0; u.castT=.7; u.atk=1; this.ev.push({k:'cast',u},{k:'boss',u,Z});
    if(u.b.id==='zkristall') u.sh+=u.max*.05;
    this.later.push({t:this.t+.45,f:()=>Z.forEach(q=>{ if(!q.alive) return; this.hurt(q,q.max*(erst?.36:.24),u,{big:1}); this.stun(q,u.b.id==='zkorb'?2.2:1.1); if(u.b.id==='zglut'){ q.burn=4; q.burnV=q.max*.04; q.burnBy=u; } if(u.b.id==='zrohr'){ q.slow=4; q.y=Math.min(7,q.y+1); } })}); }
  stun(e,s){ if(e.boss) s*=.3; if(e.alive){ e.stun=Math.max(e.stun,s); this.ev.push({k:'stun',u:e}); } }
  heal(u,v){ if(!u.alive) return; if(this.g.mod==='luft') v*=.5; v=Math.min(v,u.max-u.hp); if(v<1) return; u.hp+=v; if(v>u.max*.04) this.ev.push({k:'heal',u,v}); }
  hurt(e,v,by,o={}){
    if(!e.alive) return; v*=e.arm*(this.t>18?2:1);
    if(by){ this.dmgBy[by.src.uid]=(this.dmgBy[by.src.uid]||0)+v; if(by.ls&&by.alive) this.heal(by,v*by.ls); }
    this.ev.push({k:'dmg',u:e,v,big:o.big,burn:o.burn}); e.hit=.15;
    const s=Math.min(e.sh,v); e.sh-=s; e.hp-=v-s; if(!o.burn&&!e.boss) this.gain(e,4);
    if(e.boss&&!e.wut&&e.hp>0&&e.hp<e.max*.4){ e.wut=true; e.dmg*=1.3; this.ev.push({k:'wut',u:e}); }
    if(e.hp<=0){
      if(e.revive){ e.revive=false; e.hp=e.max*.4; this.ev.push({k:'revive',u:e}); return; }
      e.alive=false; e.hp=0; this.ev.push({k:'dead',u:e});
    }
  }
  gain(u,v){ if(this.g.faeh===false) return; u.mana=Math.min(u.d.mana,u.mana+v*(this.g.mod==='kaffee'?1.4:1)); }
  dist(a,b){ return Math.hypot(a.x-b.x,a.y-b.y); }
  shoot(u,e,kind,f){ this.shots.push({x:u.x,y:u.y,sx:u.x,sy:u.y,e,kind,f,t:0,T:Math.max(.15,this.dist(u,e)/9),team:u.team}); }
  cast(u,e){
    const near=(o,r,l)=>l.filter(q=>this.dist(o,q)<=r), F=this.foes(u.team), M=this.mates(u.team); u.mana=0; u.castT=.5; this.ev.push({k:'cast',u});
    switch(u.id){
      case'hauer': this.hurt(e,u.dmg*2.2,u,{big:1}); break;
      case'tauben': for(let i=0;i<3;i++){ const q=rnd(F); this.shoot(u,q,'taube',()=>this.hurt(q,u.dmg*1.1,u)); } break;
      case'wirt': u.sh+=u.max*.3; if(u.mate&&u.mate.alive) u.mate.sh+=u.max*.3; near(u,2.4,F).forEach(q=>q.tg=u); this.ev.push({k:'ring',u,r:2.4,c:'#f6c945'}); break;
      case'pferd': near(u,1.6,F).forEach(q=>{this.hurt(q,u.dmg*1.5,u,{big:1});this.stun(q,1);}); this.ev.push({k:'ring',u,r:1.6,c:'#e8d6b0'}); break;
      case'schmelzer': this.shoot(u,e,'eisen',()=>{ near(e,1.4,this.foes(u.team)).forEach(q=>{this.hurt(q,u.dmg*1.5,u,{big:1});q.burn=3;q.burnV=u.dmg*.3;q.burnBy=u;}); this.ev.push({k:'fire',x:e.x,y:e.y,r:1.4}); }); break;
      case'oma': M.sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,u.two?2:1).forEach(q=>this.shoot(u,q,'suppe',()=>this.heal(q,u.dmg*7))); break;
      case'wasch': this.hurt(e,u.dmg*1.8,u,{big:1}); this.stun(e,1.5); break;
      case'steiger': this.shoot(u,e,'lampe',()=>{ const x=e.x,y=e.y,c={x,y,r:1.7,t:4,team:u.team,boom:u.boom}; this.clouds.push(c); near(c,c.r,this.foes(u.team)).forEach(q=>{this.hurt(q,u.dmg,u);q.slow=4;});
        if(u.boom) this.later.push({t:this.t+.8,f:()=>{ c.t=0; this.ev.push({k:'boom',x,y,r:1.9}); near(c,1.9,this.foes(u.team)).forEach(q=>this.hurt(q,u.dmg*2.4,u,{big:1})); }}); }); break;
      case'kalle': near(u,2.8,M).forEach(q=>{q.haste=4;q.hasteV=.45;}); this.ev.push({k:'ring',u,r:2.8,c:'#c78bea'}); break;
      case'amboss': near(u,1.9,F).forEach(q=>{this.hurt(q,u.dmg*1.4,u,{big:1});this.stun(q,1.3);}); this.ev.push({k:'ring',u,r:1.9,c:'#ff9a4a',shake:1}); break;
      case'doktor': M.forEach(q=>this.heal(q,u.dmg*3.2)); this.ev.push({k:'ring',u,r:4,c:'#8fe3b0'}); break;
      case'gustav': this.heal(u,u.max*.35); break;
      case'heinz': near(u,1.6,F).forEach(q=>this.hurt(q,u.dmg*1.75,u,{big:1})); this.ev.push({k:'ring',u,r:1.6,c:'#ff8a3a'}); break;
      case'siggi': for(let i=0;i<4;i++){ const q=F[i%F.length]; this.shoot(u,q,'karte',()=>this.hurt(q,u.dmg*.95,u)); } break;
      case'karl': M.forEach(q=>{ q.sh+=u.dmg*2.8; }); this.ev.push({k:'ring',u,r:4,c:'#ffe14a'}); break;
      case'boxer': this.hurt(e,u.dmg*3.5,u,{big:1}); if(e.alive){ if(!e.boss) e.y=Math.max(0,Math.min(7,e.y+(u.team?1:-1)*1.2)); this.stun(e,.5);} break;
    }
  }
  step(dt){
    if(this.over) return; this.t+=dt;
    for(const l of this.later) if(!l.d&&this.t>=l.t){ l.d=1; l.f(); } this.later=this.later.filter(l=>!l.d);
    for(const s of this.shots){ s.t+=dt/s.T; const k=Math.min(1,s.t); s.x=s.sx+(s.e.x-s.sx)*k; s.y=s.sy+(s.e.y-s.sy)*k; if(s.t>=1) s.f(); } this.shots=this.shots.filter(s=>s.t<1);
    for(const c of this.clouds) c.t-=dt; this.clouds=this.clouds.filter(c=>c.t>0);
    const order=this.u.filter(u=>u.alive); if((this.t*30|0)%2) order.reverse();
    for(const u of order){
      if(!u.alive) continue; u.px=u.x; u.py=u.y; u.move=false; u.atk=Math.max(0,u.atk-dt*3); u.hit=Math.max(0,u.hit-dt); u.castT=Math.max(0,(u.castT||0)-dt);
      u.haste=Math.max(0,u.haste-dt); u.slow=Math.max(0,u.slow-dt);
      if(u.burn>0){ u.burn-=dt; u.bt=(u.bt||0)+dt; if(u.bt>=.5){ u.bt=0; this.hurt(u,u.burnV*.5,u.burnBy,{burn:1}); if(!u.alive) continue; } }
      if(u.reg&&u.hp<u.max) u.hp=Math.min(u.max,u.hp+u.reg*dt*(this.g.mod==='luft'?.5:1));
      if(u.stun>0){ u.stun-=dt; continue; }
      const F=this.foes(u.team); if(!F.length) break;
      if(u.boss){ u.mana+=dt*(u.wut?20:16); if(u.mana>=100) this.bossAttacke(u); }
      if(!u.tg||!u.tg.alive||this.dist(u,u.tg)>u.rg) u.tg = F.reduce((a,b)=>this.dist(u,b)<this.dist(u,a)?b:a);
      const e=u.tg, D=this.dist(u,e); if(Math.abs(e.x-u.x)>.15) u.face=e.x>u.x?1:-1;
      u.cd-=dt*(1+(u.haste?u.hasteV:0))*(u.slow?.65:1)*u.as;
      if(D<=u.rg){
        if(!u.boss&&u.mana>=u.d.mana){ this.cast(u,e); u.atk=1; continue; }
        if(u.cd<=0){ u.cd=1; u.atk=1; if(!u.boss) this.gain(u,10);
          const hitIt=(q,f=1)=>{ const v=u.dmg*f*(.9+Math.random()*.2); if(u.rg>2) this.shoot(u,q,{tauben:'taube',schmelzer:'glut',oma:'kelle',steiger:'brikett',kalle:'note',doktor:'pille',siggi:'karte',karl:'kanari'}[u.id],()=>this.hurt(q,v,u)); else this.hurt(q,v,u); };
          hitIt(e); if(u.twin){ const q=F.filter(x=>x!==e).sort((a,b)=>this.dist(u,a)-this.dist(u,b))[0]; if(q) hitIt(q,.58); } }
      } else { const v=(u.boss?1.2:1.7)*dt; u.x+=(e.x-u.x)/D*v; u.y+=(e.y-u.y)/D*v; u.move=true; }
    }
    const L=this.u.filter(u=>u.alive);
    for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){ const a=L[i],b=L[j]; let dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy)||.01; if(D<.72){ if(D<.02){dx=.01;dy=.005;D=.011;} const k=(.72-D)/2*.35; dx/=D;dy/=D; a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k; } }
    for(const u of L){ u.x=Math.max(-.2,Math.min(COLS-.8,u.x)); u.y=Math.max(0,Math.min(7,u.y)); }
    const a=this.mates(0).length,b=this.mates(1).length;
    if(!a||!b||this.t>=26){ this.over=true;
      const h=t=>this.mates(t).reduce((s,u)=>s+u.hp/u.max,0); this.marge=h(0)/Math.max(1,this.u.filter(u=>!u.team).length)-h(1)/Math.max(1,this.u.filter(u=>u.team).length); this.win = this.boss?(this.boss.alive?1:0) : !a&&!b?-1 : !b?0 : !a?1 : h(0)>=h(1)?0:1; this.left=this.win<0?0:this.mates(this.win).length; }
  }
  run(){ while(!this.over){ this.step(1/20); this.ev.length=0; } return this; }
}
function lossDamage(g,left){ return Math.round((5+g.round*1.6+left*2)*(g.round>13?1.6:1)); }
function applyResult(g,ai,bi,ghost,bt){
  const A=g.players[ai],B=g.players[bi], fin=(p,won,dm)=>{ p.won=won; p.lastDmg=won?0:dm;
    if(won){ p.wins++; p.streak=p.streak>0?p.streak+1:1; p.kohle+=1+(g.mod==='akkord'?2:0); } else { p.streak=p.streak<0?p.streak-1:-1; p.hp-=dm; if(p.leader==='lotte') p.kohle+=3; } };
  const dm=lossDamage(g,bt.left); fin(A,bt.win===0,dm); if(!ghost) fin(B,bt.win===1,dm);
}
/* Bossrunde: Ergebnis und Beute */
function bossErgebnis(g,p,bt){ const won=bt.win===0; p.won=won; p.lastDmg=0; if(won){ p.wins++; p.kohle+=1+(g.mod==='akkord'?2:0); } else { p.lastDmg=6+g.round; p.hp-=p.lastDmg; if(p.leader==='lotte') p.kohle+=3; }
  if(won&&p.bot) nimmBeute(g,p,rnd(beute(g,p))); return won; }
function beute(g,p){ const z=g.round>=10, L=[{k:'kohle',n:z?14:9}], us=g.units.filter(u=>UNITS[u].cost>=4&&g.pool[u]>1), id=us.length?rnd(us):null, best=[...p.units].filter(u=>u.star<MAXSTAR&&u.star<(z?4:3)).sort((a,b)=>power(b)-power(a))[0];
  if(id&&(freeBench(p)>=0||onBoard(p).length<teamSize(g.round)||p.units.some(u=>u.id===id&&u.star===(z?2:1)))) L.push({k:'kumpel',id,star:z?2:1});
  if(p.hp<=75) L.push({k:'leben',n:25}); if(best) L.push({k:'stern',uid:best.uid,id:best.id,star:best.star+1});
  while(L.length>3) L.splice(1+Math.random()*(L.length-1)|0,1); if(L.length<3&&p.hp<100&&!L.some(x=>x.k==='leben')) L.push({k:'leben',n:25}); if(L.length<3) L.push({k:'taler',n:z?120:80}); return L; }
function nimmBeute(g,p,b){ let m=[]; if(b.k==='kohle') p.kohle+=b.n; if(b.k==='leben') p.hp=Math.min(100,p.hp+b.n);
  if(b.k==='stern'){ const u=p.units.find(u=>u.uid===b.uid); if(u){ g.pool[u.id]=Math.max(0,g.pool[u.id]-copies(u.star)); u.star++; m=[u,...tryMerge(g,p)]; } }
  if(b.k==='kumpel'){ g.pool[b.id]=Math.max(0,g.pool[b.id]-copies(b.star)); const bench=freeBench(p), u={uid:UID++,id:b.id,star:b.star,b:bench<0?99:bench,c:0,r:0}; if(onBoard(p).length<teamSize(g.round)){ const f=freeCell(p,b.id,g.combos); u.b=-1;u.c=f[0];u.r=f[1]; } p.units.push(u); m=tryMerge(g,p); }
  return m; }
function closeRound(g){ // liefert neu ausgeschiedene Spieler
  const dead=g.players.filter(p=>p.hp<=0&&!g.out.includes(p.i)).sort((a,b)=>a.hp-b.hp);
  let alive=g.players.filter(p=>p.hp>0).length;
  if(alive===0){ const s=dead.pop(); s.hp=1; alive=1; }
  dead.forEach((p,k)=>{ p.place=alive+dead.length-k; p.hp=0; g.out.push(p.i); for(const u of p.units) g.pool[u.id]+=copies(u.star); });
  if(alive===1) g.players.find(p=>p.hp>0).place=1;
  return dead;
}
if(typeof module!=='undefined') module.exports={BOSS_HP,BOSS_DMG,BOSSE,bossErgebnis,bossRunde,machBoss,UNITS,COMBOS,ORIGIN,preview,botTurn,buy,reroll,teamSize,LEADERS,MODS,newMatch,startRound,Battle,applyResult,closeRound,onBoard,countTraits,tier,teamSize,LVL};
