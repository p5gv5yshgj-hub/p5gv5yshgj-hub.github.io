// Bossstärke: Anteil der Computer-Teams (ohne Ausweichen / mit Ausweichen), die gewinnen
const S=require('/home/claude/sohle7/sim.js'); const N=+process.argv[2]||120;
if(process.argv[3]) JSON.parse(process.argv[3]).forEach((v,i)=>S.BOSS_HP[i]=v); if(process.argv[4]) JSON.parse(process.argv[4]).forEach((v,i)=>S.BOSS_DMG[i]=v);
for(let boss=0;boss<7;boss++){ const W={5:[0,0,0,0],10:[0,0,0,0]};
 for(let n=0;n<N;n++){ const g=S.newMatch({units:Object.keys(S.UNITS).filter(u=>!['boxer','doktor'].includes(u)),trupps:false,combos:[],leader:'krause',allBots:true,skill:.6,mod:'normal',boss});
  while(g.players.filter(p=>p.hp>0).length>1&&g.round<12){ S.startRound(g);
   if(S.bossRunde(g)){ for(const p of g.players) if(p.hp>0){ const w=W[g.round], B=new S.Battle(g,p,g.bossP).run(); w[0]++; w[1]+=B.win===0; w[3]+=B.t;
      // Ausweichen: 60 zufällige Tausche, möglichst wenige Markierte
      const us=S.onBoard(p), alt=us.map(u=>[u.c,u.r]), G=S.BOSSE[boss].g; let best=G(us).length; for(let k=0;k<200&&best;k++){ const u=us[Math.random()*us.length|0], c=Math.random()*5|0, v='malocher schlaeger'.includes(S.UNITS[u.id].r)?0:2, r=v+(Math.random()*2|0); if(us.some(x=>x.c===c&&x.r===r)) continue; const o=[u.c,u.r]; u.c=c;u.r=r; const m=G(us).length; if(m<=best) best=m; else [u.c,u.r]=o; }
      w[2]+=new S.Battle(g,p,g.bossP).run().win===0; us.forEach((u,i)=>[u.c,u.r]=alt[i]); S.bossErgebnis(g,p,B); } }
   else for(const[a,b,gh]of g.pairs) S.applyResult(g,a,b,gh,new S.Battle(g,g.players[a],g.players[b]).run());
   S.closeRound(g); } }
 console.log(S.BOSSE[boss].id.padEnd(10),[5,10].map(r=>{const w=W[r];return `R${r}: ${(100*w[1]/w[0]).toFixed(0)}% / ausgewichen ${(100*w[2]/w[0]).toFixed(0)}% ${(w[3]/w[0]).toFixed(1)}s n${w[0]}`}).join('   ')); }
