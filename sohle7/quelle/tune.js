const S=require('/home/claude/sohle7/sim.js'), U=S.UNITS, ids=Object.keys(U), O=S.ORIGIN;
const G=()=>({combos:[],mod:'normal',botLevel:1}), P=us=>({units:us,i:1,leader:'x'}), rnd=a=>a[Math.random()*a.length|0], vorne=id=>['malocher','schlaeger'].includes(U[id].r);
const team=a=>{const used=new Set(),o=[];for(const[id,s]of a){for(const r of vorne(id)?[0,1,2,3]:[3,2,1,0]){let ok=0;for(const c of [2,1,3,0,4])if(!used.has(c+','+r)){used.add(c+','+r);o.push({uid:Math.random(),id,star:s,b:-1,c,r});ok=1;break}if(ok)break}}return P(o)};
const Z={2:37,3:46,4:55,5:64};
function mess(N){const w={},n={};for(const i of ids){w[i]=n[i]=0}for(let i=0;i<N;i++){const k=3+(Math.random()*3|0),st=1+(Math.random()*3|0),b=()=>[...Array(k)].map(()=>[rnd(ids),st]),x=ids[i%12],y=rnd(ids);if(x===y)continue;const r=new S.Battle(G(),team([...b(),[x,st]]),team([...b(),[y,st]])).run().win===0;w[x]+=r;n[x]++;w[y]+=!r;n[y]++}return Object.fromEntries(ids.map(i=>[i,100*w[i]/n[i]]))}
function mono(id,m){let v=0;for(let i=0;i<m;i++)v+=new S.Battle(G(),team([...Array(6)].map(()=>[id,2])),team([...Array(6)].map(()=>[rnd(ids),2]))).run().win===0;return 100*v/m}
// Trupp-Bonus: gleiches Team mit gegen ohne Bonus
const tr={zeche:['hauer','pferd','steiger'],huette:['schmelzer','amboss','doktor'],kolonie:['tauben','oma','wasch'],schenke:['wirt','kalle','boxer']};
function bonus(k,t,m){let v=0;const save=O[k].v;for(let i=0;i<m;i++){const T=team([...tr[k].slice(0,t+1),...[...Array(5-t)].map(()=>rnd(ids))].map(x=>[x,2]));O[k].v=save;const a=new S.Battle(G(),T,P(T.units.map(u=>({...u}))));const f=1+save[t];/* Gegner ohne Bonus */for(const u of a.u)if(u.team){if(k==='zeche')u.sh-=u.max*save[t];if(k==='huette')u.dmg/=f;if(k==='schenke')u.as/=f;if(k==='kolonie')u.reg=0}v+=a.run().win===0}O[k].v=save;return 100*v/m}
for(let r=0;r<9;r++){const v=mess(r<6?6000:12000);for(const i of ids){const f=Math.exp((Z[U[i].cost]-v[i])*(r<4?.007:.004));U[i].hp*=f;U[i].dmg*=f}if(r%4===0||r===8)console.log('Runde',r,ids.map(i=>i+' '+v[i].toFixed(0)).join(' '))}
for(const i of ids){U[i].hp=Math.round(U[i].hp/10)*10;U[i].dmg=Math.round(U[i].dmg)}
console.log(JSON.stringify(Object.fromEntries(ids.map(i=>[i,[U[i].hp,U[i].dmg]]))));
const v=mess(24000);console.log('Endwerte',ids.map(i=>`${U[i].cost}:${i} ${v[i].toFixed(0)}`).join(' | '));
console.log('6x gleiche',ids.map(i=>i+' '+mono(i,200).toFixed(0)).join(' | '));
for(const k in tr)console.log('Bonus',k,[1,2].map(t=>bonus(k,t,600).toFixed(0)).join(' / '));
