// Tiefere Balance: Figuren einzeln, nach Sternen, Mischungen, Spielweisen
const S=require('/home/claude/sohle7/sim.js'), U=S.UNITS, ids=Object.keys(U), all=ids, C=Object.keys(S.COMBOS);
const G=()=>({combos:[],mod:'normal',botLevel:1}); const P=(us)=>({units:us,i:1,leader:'x'});
const mk=(id,star,c,r)=>({uid:Math.random(),id,star,b:-1,c,r}); const vorne=id=>['malocher','schlaeger'].includes(U[id].r);
const team=a=>{const used=new Set(),o=[];for(const[id,s]of a){for(const r of vorne(id)?[0,1,2,3]:[3,2,1,0]){let ok=0;for(const c of [2,1,3,0,4])if(!used.has(c+','+r)){used.add(c+','+r);o.push(mk(id,s,c,r));ok=1;break}if(ok)break}}return P(o)};
const rnd=a=>a[Math.random()*a.length|0], N=+process.argv[2]||1500;
// 1) Grenznutzen: gleiche Zufallsteams, eine Figur X gegen Durchschnittsfigur GLEICHER Kosten bzw. gegen alle
const w={},n={}; for(let i=0;i<N*6;i++){const g=G(),k=4,base=[...Array(k)].map(()=>[rnd(ids),2]),b2=[...Array(k)].map(()=>[rnd(ids),2]);const x=rnd(ids),y=rnd(ids);if(x===y)continue;const r=new S.Battle(g,team([...base,[x,2]]),team([...base,[y,2]])).run().marge;for(const[a,s]of[[x,r],[y,-r]]){w[a]=(w[a]||0)+(s>0?1:0);n[a]=(n[a]||0)+1}}
console.log('Stärke im gleichen Team (2★):'); console.log(ids.map(i=>({i,c:U[i].cost,v:100*w[i]/n[i]})).sort((a,b)=>a.c-b.c||b.v-a.v).map(o=>`${o.c} ${o.i} ${o.v.toFixed(0)}%`).join(' | '));
// 2) sechsmal dieselbe Figur gegen Mischteam gleicher Kosten
const mix=(k)=>{let t=[];for(let i=0;i<6;i++)t.push([rnd(ids),2]);return t}; const o2=[];for(const id of ids){let v=0;for(let i=0;i<N/10;i++)v+=new S.Battle(G(),team([...Array(6)].map(()=>[id,2])),team(mix())).run().win===0;o2.push(id+' '+(100*v/(N/10)).toFixed(0)+'%')}
console.log('6x dieselbe gegen Zufallsteam:',o2.join(' | '));
// 3) Trupps und Duos: Mehrwert
for(const[nam,t]of[['Zeche',['hauer','pferd','steiger']],['Hütte',['schmelzer','amboss','doktor']],['Kolonie',['tauben','oma','wasch']],['Schenke',['wirt','kalle','boxer']]]){let v=0,m=N/5;for(let i=0;i<m;i++)v+=new S.Battle(G(),team([...t.map(x=>[x,2]),['x']].slice(0,3).concat([...Array(3)].map(()=>[rnd(ids),2]))),team(mix())).run().win===0;console.log(nam,'voll:',(100*v/m).toFixed(0)+'%')}
for(const k of C){const q=S.COMBOS[k].u;let v=0,m=N/5;for(let i=0;i<m;i++){const rest=[...Array(3)].map(()=>[rnd(ids),2]);const mkd=()=>{const t=team(rest);const frei=(c,r)=>!t.units.some(u=>u.c===c&&u.r===r);const r0=vorne(q[0])?0:3,r1=vorne(q[1])?0:3;let cs=[0,1,2,3];for(const c of cs){const rr=Math.abs(r0-r1)>1?(r0===0?[1,2]:[2,1]):[r0,r1];if(frei(c,rr[0])&&frei(c+1,rr[1])){t.units.push(mk(q[0],2,c,rr[0]),mk(q[1],2,c+1,rr[1]));return t}}return null};const A=mkd();if(!A){i--;continue}const g=G();g.combos=[k];const B=P(A.units.map(u=>({...u})));const bt=new S.Battle(g,A,B);/*B ohne Duo*/ const g2=G();const ba=new S.Battle(g,A,team(mix().slice(0,5))).run().marge, bb=new S.Battle(g2,A,team(mix().slice(0,5))).run().marge;v+=ba-bb}console.log('Duo',k,'+'+(v/m*100).toFixed(0),'Punkte')}
