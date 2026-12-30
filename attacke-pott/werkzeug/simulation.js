/* Spielt das Spiel automatisch durch: node werkzeug/simulation.js */
const fs=require('fs'),p=require('path');require(fs.existsSync(p.join(__dirname,'engine.js'))?'./engine.js':'../engine.js');const E=globalThis.E;
function run(play,pause,hrs,klug){const s=E.fresh();s.opt.auto=true;let T=0,act=0,los=0;const log={},el={};let nx=play*60;
 while(T<hrs*3600&&s.max<36){const k=s.max+1,b=E.Battle(s,k);while(!b.over){E.tick(s,b,.1);b.ev.length=0}
  T+=b.t+6;act+=b.t+6;if(b.over>0){log[k]=[T,act,los,s.ep+'.'+s.un,Math.round(b.t)];los=0}else los++;
  while(E.claim(s));while(s.gem>=10)E.pack(s);
  for(let q=0;q<300;q++){if(E.unlock(s))continue;if(E.evolve(s)){el[s.ep]=[T,act,s.max];continue}
   const cap=s.ep<4&&s.max>=s.ep*6+(klug?4:5)?E.evoCost(s.ep)*(klug?.1:.2):s.un<3?E.unlockCost(s.ep,s.un)*.6:1e99,O=Object.keys(E.UP).filter(u=>E.open(s,u));let best,bc=1e99;
   if(klug){for(const u of O){const c=E.cost(u,E.lv(s,u));if(c<bc){bc=c;best=u}}}else{const z=O.filter(u=>E.cost(u,E.lv(s,u))<=Math.min(cap,s.gold));if(!z.length)break;best=z[Math.random()*z.length|0]}
   if(E.cost(best,E.lv(s,best))>cap||!E.buy(s,best,1))break}
  if(pause&&act>nx){nx+=play*60;E.offline(s,pause*60);T+=pause*60}}
 return{log,el,s}}
module.exports=run;if(require.main===module){
const h=x=>x>3600?(x/3600).toFixed(1)+'h':(x/60).toFixed(0)+'m';
for(const [nm,a,b,H,kl] of [['am Stück, gut eingekauft',1e9,0,30,1],['am Stück, wahllos eingekauft',1e9,0,30,0],['5x10 Min am Tag',10,280,24*20,1]]){const r=Array.from({length:6},()=>run(a,b,H,kl)),av=f=>{const z=r.map(f).filter(x=>x!=null);return z.length?z.reduce((x,y)=>x+y)/z.length:NaN};console.log('\n'+nm);
 console.log('Niederlagen je Schlacht:',Array.from({length:36},(_,i)=>(i%6?'':'| ')+av(x=>x.log[i+1]?.[2]).toFixed(1)).join(' '));
 console.log('Spielzeit bis Schlacht:',[3,6,9,12,15,18,21,24,27,30,36].map(k=>k+': '+h(av(x=>x.log[k]?.[1]))+(b?' (Tag '+(av(x=>x.log[k]?.[0])/86400+1).toFixed(1)+')':'')).join(', '),' Dauer',[1,6,12,18,24,30].map(k=>Math.round(av(x=>x.log[k]?.[4]))).join('/'));
 console.log('Aufstieg nach Schlacht:',[1,2,3,4].map(e=>av(x=>x.el[e]?.[2]).toFixed(1)).join(' '))}
}
