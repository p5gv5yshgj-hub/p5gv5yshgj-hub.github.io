if(process.argv[2])globalThis.PAR=JSON.parse(process.argv[2]);
require('../engine.js');const E=globalThis.E;
function run(play,pause,hrs){const s=E.fresh();s.opt.auto=true;let T=0,act=0,n=0,los=0;const log={},el={},dur=[];let nx=play*60;
 while(T<hrs*3600&&n<4000){const k=s.max+1;const b=E.Battle(s,k);while(!b.over){E.tick(s,b,.1);b.ev.length=0}
  T+=b.t+6;act+=b.t+6;n++;if(b.over>0){log[k]=[T,act,los,s.ep+'.'+s.un];los=0;dur.push(b.t)}else los++;
  E.claim(s);while(s.gem>=10)E.pack(s);
  for(let q=0;q<200;q++){if(E.unlock(s)||0)continue;if(E.evolve(s)){el[s.ep]=[T,act,s.max];continue}
   const cap=s.un<3?E.unlockCost(s.ep,s.un)*.5:s.ep<4?E.evoCost(s.ep)*.12:1e99;let best,bc=1e99;for(const u in E.UP){if(!E.open(s,u))continue;const c=E.cost(u,E.lv(s,u))*({stulle:.5,basis:1.6,beute:.8}[u]||1);if(c<bc){bc=c;best=u}}
   if(E.cost(best,E.lv(s,best))>cap&&los<6)break;if(!E.buy(s,best,1))break}
  if(pause&&act>nx){nx+=play*60;E.offline(s,pause*60);T+=pause*60}}
 return{log,el,s,dur}}
const h=x=>x>3600?(x/3600).toFixed(1)+'h':(x/60).toFixed(0)+'m';
for(const [nm,p,q,H] of [['dauer',1e9,0,14],['5x10',10,280,24*12]]){const r=[1,2].map(()=>run(p,q,H));console.log(nm);
 for(const k of [1,2,3,4,5,6,7,9,12,15,18,21,24,27,30,33])console.log(k,r.map(x=>x.log[k]?`${h(x.log[k][0])}/${h(x.log[k][1])} L${x.log[k][2]} E${x.log[k][3]}`:'-').join(' | '));
 console.log('Aufstieg',r.map(x=>Object.entries(x.el).map(([e,v])=>e+':'+h(v[0])+'/'+h(v[1])+'@'+v[2]).join(' ')).join(' | '));console.log(JSON.stringify([r[0].s.max,Math.round(r[0].s.gold),r[0].s.up,r[0].dur.slice(-8).map(Math.round)]))}
