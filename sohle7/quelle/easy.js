const S=require('/home/claude/sohle7/sim.js');const all=Object.keys(S.UNITS);
// "Anfänger": kauft wie ein schwacher Computergegner (Können h)
for(const[name,easy,sk,h,units]of[['Partie1',2,0,.1,all.filter(u=>S.UNITS[u].o!=='schenke')],['Partie2',1.5,.1,.2,all],['Partie3',1,.2,.3,all],['Sohle1',1,.3,.4,all],['Sohle3',0,.5,.5,all]]){
 const pl=[0,0,0,0,0];let rd=0;const N=80;for(let n=0;n<N;n++){const g=S.newMatch({units,combos:name=='Partie1'?[]:Object.keys(S.COMBOS),leader:'krause',skill:sk,easy});
  while(!g.players[0].place){S.startRound(g);g.skill=h;S.botTurn(g,g.players[0]);g.skill=sk;for(const[a,b,gh]of g.pairs)S.applyResult(g,a,b,gh,new S.Battle(g,g.players[a],g.players[b]).run());S.closeRound(g)}
  pl[g.players[0].place]++;rd+=g.round}
 console.log(name,'Plätze %',pl.slice(1).map(x=>(100*x/N).toFixed(0)).join('/'),'Runden',(rd/N).toFixed(1))}
const g=S.newMatch({units:all,combos:Object.keys(S.COMBOS),leader:'krause',allBots:true});for(let i=0;i<9;i++)S.startRound(g);let t=performance.now();for(let i=0;i<20;i++)S.preview(g,g.players[0],g.players[1]);console.log('preview ms',((performance.now()-t)/20).toFixed(1));
