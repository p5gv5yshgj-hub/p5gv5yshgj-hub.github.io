const S=require('/home/claude/sohle7/sim.js');
const N=200,R=[],bt=[],inU={},winU={},inT={},winT={},inC={},winC={},ld={};let err=0;
for(let n=0;n<N;n++){const g=S.newMatch({units:Object.keys(S.UNITS),combos:Object.keys(S.COMBOS),leader:['krause','lotte','baron'][n%3],allBots:true,skill:.6,mod:Object.keys(S.MODS)[n%6]});
 while(g.players.filter(p=>p.hp>0).length>1){S.startRound(g);if(g.round>30){err++;break}
  for(const[a,b,gh]of g.pairs){const B=new S.Battle(g,g.players[a],g.players[b]).run();bt.push(B.t);
   if(g.round>5)[a,b].forEach((i,k)=>{const w=B.win===k,bo=S.onBoard(g.players[i]);new Set(bo.map(u=>u.id)).forEach(id=>{inU[id]=(inU[id]||0)+1;winU[id]=(winU[id]||0)+w});const t=B.teams[k];for(const x in t.tr)if(S.tier(t.tr[x])){const q=x+S.tier(t.tr[x]);inT[q]=(inT[q]||0)+1;winT[q]=(winT[q]||0)+w}for(const c of t.combos){inC[c.k]=(inC[c.k]||0)+1;winC[c.k]=(winC[c.k]||0)+w}});
   S.applyResult(g,a,b,gh,B)}S.closeRound(g)}
 R.push(g.round);const w=g.players.find(p=>p.place===1);ld[w.leader]=(ld[w.leader]||0)+1;}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;R.sort((a,b)=>a-b);
console.log('rounds avg',avg(R).toFixed(1),'p10/50/90',R[N*.1|0],R[N/2|0],R[N*.9|0],'battle s',avg(bt).toFixed(1),'err',err,ld);
for(const[i,w]of[[inU,winU],[inT,winT],[inC,winC]])console.log(Object.keys(i).map(k=>k+' '+(100*w[k]/i[k]).toFixed(0)+'% n'+i[k]).join(' | '));
