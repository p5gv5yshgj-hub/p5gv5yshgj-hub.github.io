// Krawall auf Sohle 7 – alle Zeichnungen. Gemalte Figuren und Sohlen liegen in bilder/ (Liste in bilder.js);
// fehlt ein Bild oder lädt es noch, wird die gezeichnete Fassung genommen.
'use strict';
const IMG = {}, BG = [];
let bildNeu = () => {}, bildT = 0;
const holBild = (src, f) => { const i=new Image(); i.onload=()=>{ f(i); clearTimeout(bildT); bildT=setTimeout(()=>bildNeu(),60); }; i.src=src; };
for(const k in SPRITES) holBild('bilder/'+k+'.webp', i=>IMG[k]=i);
if(typeof SOHLENBILDER!=='undefined') for(const n of SOHLENBILDER) holBild('bilder/sohle'+n+'.webp', i=>BG[n-1]=i);
if(typeof TITELBILD!=='undefined'&&TITELBILD) holBild('bilder/titel.webp', i=>IMG.titel=i);
if(typeof FXBILDER!=='undefined') for(const n of FXBILDER) holBild('bilder/fx_'+n+'.webp', i=>IMG['fx_'+n]=i);
// Gemalter Effekt: Mitte (oder Fuß) bei x,y, g = größte Kante. Liefert false, wenn das Bild fehlt.
function fxBild(c,n,x,y,g,o={}){ const im=IMG['fx_'+n]; if(!im) return false; const k=g/Math.max(im.width,im.height), w=im.width*k*(o.sx||1), h=im.height*k*(o.sy||1); c.save(); c.translate(x,y); if(o.rot) c.rotate(o.rot); if(o.flip) c.scale(-1,1); if(o.a!==undefined) c.globalAlpha=Math.max(0,o.a); c.drawImage(im,-w/2,o.fuss?-h:-h/2,w,h); c.restore(); return true; }
const OUT='#2b1512', SKIN='#f3b98c';
function sh(c,f){ const n=parseInt(c.slice(1),16), g=v=>Math.max(0,Math.min(255,f>0?v+(255-v)*f:v*(1+f)))|0; return `rgb(${g(n>>16)},${g(n>>8&255)},${g(n&255)})`; }
function pen(c){
  const P={c, lw:3.4,
    f(col,fn,x0=-20,x1=22,flat){ c.beginPath(); fn(c); if(flat) c.fillStyle=col; else { const g=c.createLinearGradient(x0,0,x1,0); g.addColorStop(0,sh(col,-.22)); g.addColorStop(.45,col); g.addColorStop(1,sh(col,.18)); c.fillStyle=g; } c.fill(); c.lineWidth=P.lw; c.strokeStyle=OUT; c.stroke(); },
    rr(col,x,y,w,h,r){ P.f(col,q=>q.roundRect(x,y,w,h,r),x,x+w); },
    ci(col,x,y,r,ry){ P.f(col,q=>q.ellipse(x,y,r,ry||r,0,0,7),x-r,x+r); },
    dot(col,x,y,r,ry){ c.beginPath(); c.ellipse(x,y,r,ry||r,0,0,7); c.fillStyle=col; c.fill(); },
    li(col,w,...p){ c.beginPath(); c.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) c.lineTo(p[i],p[i+1]); c.lineCap=c.lineJoin='round'; c.strokeStyle=col; c.lineWidth=w; c.stroke(); },
    cu(col,w,x,y,a,b,x2,y2){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(a,b,x2,y2); c.lineCap='round'; c.strokeStyle=col; c.lineWidth=w; c.stroke(); },
    stick(col,w,...p){ P.li(OUT,w+5,...p); P.li(col,w,...p); }
  }; return P;
}
function star5(c,x,y,r,fill){ c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r; c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } c.closePath(); c.fillStyle=fill; c.strokeStyle=OUT; c.lineWidth=r*.35; c.lineJoin='round'; c.stroke(); c.fill(); }

const PROP={
  hacke(P){ P.stick('#a8713d',5,0,8,0,-34); P.f('#aab4bd',q=>{q.moveTo(-24,-26);q.quadraticCurveTo(0,-46,24,-26);q.quadraticCurveTo(0,-34,-24,-26);}); },
  hammer(P){ P.stick('#8a5a30',6,0,10,0,-34); P.rr('#7f8a94',-17,-50,34,20,4); },
  krug(P){ P.f('#0000',q=>q.ellipse(10,-10,7,8,0,0,7),0,1,1); P.rr('#e9b53c',-9,-20,18,22,3); P.ci('#fff8e6',-5,-21,6); P.ci('#fff8e6',4,-22,7); },
  kelle(P){ P.stick('#c9ccd0',4,0,6,0,-24); P.ci('#d8dbe0',0,-28,9,7); P.dot('#a8c25a',0,-29,6,4); },
  gluht(P){ P.stick('#6f5648',5,0,10,0,-26); P.f('#5b6068',q=>{q.moveTo(-13,-38);q.lineTo(13,-38);q.lineTo(9,-22);q.lineTo(-9,-22);q.closePath();}); P.dot('#ffb02e',0,-38,11,4.5); P.dot('#fff1a8',0,-38,6,2.4); },
  lappen(P,k){ P.f('#eaf4fb',q=>{q.moveTo(-6,-4);q.quadraticCurveTo(-16,-24,-4+k*20,-40);q.lineTo(14+k*22,-34);q.quadraticCurveTo(4,-18,7,0);q.closePath();}); P.li('#9cc8e6',2.5,0,-8,2+k*12,-30); },
  lampe(P){ P.li(OUT,3,0,0,0,6); P.rr('#c9952f',-8,6,16,6,2); P.rr('#ffe98a',-7,12,14,14,3); P.rr('#c9952f',-9,25,18,6,2); P.dot('#ff9a2e',0,20,3,5); },
  tasche(P){ P.rr('#7a3c28',-13,2,26,18,4); P.li('#f4efe6',4,0,7,0,15); P.li('#f4efe6',4,-4,11,4,11); },
  faust(P){ P.ci('#d8332c',3,-3,12,11); P.li('#fff',3,-5,6,6,8); },
  taube(P){ drawPigeon(P,0,-12,1,0); },
  stock(P){ P.stick('#3a2620',4,0,-6,0,36); P.ci('#f2c33c',0,-9,6); },
  tablett(P){ P.ci('#c9ccd0',4,-8,20,5); P.rr('#e9b53c',-7,-28,12,18,3); P.rr('#e9b53c',9,-28,12,18,3); P.dot('#fff',-1,-28,6,3.5); P.dot('#fff',15,-28,6,3.5); }
};
function drawPigeon(P,x,y,f,fl){ const c=P.c; c.save(); c.translate(x,y); c.scale(f,1); const lw=P.lw; P.lw=2.4; P.f('#8fa0b5',q=>{q.moveTo(-15,2);q.quadraticCurveTo(-4,-9,6,-6);q.quadraticCurveTo(12,3,2,8);q.quadraticCurveTo(-6,9,-15,2);}); P.ci('#5f8f86',8,-8,5.5); P.f('#c3ccd8',q=>{q.moveTo(-3,-3);q.lineTo(-11,-6-fl*13);q.lineTo(-7,5);q.closePath();}); P.li('#f0a030',3,13,-8,16,-7); P.dot('#111',9.5,-9,1.4); P.lw=lw; c.restore(); }

// Aussehen: w Breite, hs Kopfgröße, h Höhe
const LOOK={
  hauer:{w:36,shirt:'#d9d2c3',pants:'#4c4a57',susp:'#8a3a2a',hat:'leder',mus:'#5b3520',prop:'hacke',dirt:1},
  tauben:{w:31,shirt:'#8f5e3a',vest:'#5d6b3f',pants:'#6d5a48',hat:'schieber',mus:'#c9c4bb',prop:'taube',bird:1},
  wirt:{w:50,shirt:'#f4efe6',pants:'#3f3a4a',apron:'#fffaf0',hat:'glatze',mus:'#7a3f1c',must:2,prop:'krug',bow:1},
  schmelzer:{w:40,shirt:'#b5502f',pants:'#4a3a36',apron:'#7c5233',hat:'krempe',beard:'#3b2a22',prop:'gluht'},
  oma:{w:38,h:.86,shirt:'#8a5aa8',skirt:'#7a4a98',apron:'#f5e9d6',hat:'dutt',glas:1,prop:'kelle',fem:1},
  wasch:{w:42,shirt:'#3f8fc4',skirt:'#2f78ab',apron:'#f3f6f8',hat:'kopftuch',prop:'lappen',fem:1},
  steiger:{w:36,shirt:'#2c2c38',coat:1,pants:'#2c2c38',hat:'schacht',mus:'#6b4a2e',prop:'lampe'},
  kalle:{w:40,shirt:'#c8402f',pants:'#3f4a63',hat:'melone',mus:'#2b1a14',must:2,akk:1},
  amboss:{w:56,h:1.12,shirt:'#5d6470',bare:1,pants:'#3f3a3c',apron:'#6b452c',hat:'glatze',beard:'#c2542a',prop:'hammer'},
  doktor:{w:33,shirt:'#f3f3ee',coat:1,pants:'#5b5f73',hat:'zylinder',mon:1,mus:'#d8d3c8',beard2:'#d8d3c8',prop:'tasche'},
  boxer:{w:48,h:1.06,shirt:SKIN,bare:1,chest:1,pants:'#d8332c',hat:'scheitel',mus:'#2b1a14',must:2,prop:'faust',both:1},
  krause:{w:46,shirt:'#23232e',coat:1,pants:'#23232e',hat:'schacht',beard:'#cfcac0',prop:'stock'},
  lotte:{w:42,shirt:'#b03a56',skirt:'#8d2b44',apron:'#fff4e4',hat:'locken',prop:'tablett',fem:1},
  baron:{w:52,shirt:'#4a3560',coat:1,pants:'#5b5f73',hat:'zylinder',mon:1,mus:'#8a5a34',must:2,prop:'stock',cig:1},
  gustav:{w:46,shirt:'#c8553f',pants:'#6d4a30',apron:'#7a5638',hat:'krempe',beard:'#a8a29a'}, heinz:{w:44,shirt:'#4a4a55',bare:1,pants:'#5a4030',hat:'scheitel',prop:'hammer',dirt:1},
  siggi:{w:36,shirt:'#7a4a9a',pants:'#33303a',hat:'schieber',mus:'#1d1512'}, karl:{w:33,shirt:'#7a5638',pants:'#3f3a44',hat:'leder',beard:'#e8e4dc',prop:'lampe'}, wuttke:{w:48,shirt:'#2a3f7a',coat:1,pants:'#22305a',hat:'schacht',mus:'#d8b45a',must:2,prop:'stock'},
  bot1:{w:38,shirt:'#7c8791',pants:'#444',hat:'schieber',beard:'#8a4a26'}, bot2:{w:38,shirt:'#c98a3a',pants:'#444',hat:'melone',mus:'#3a2418',must:2}, bot3:{w:38,shirt:'#5a8f7b',pants:'#444',hat:'leder',beard:'#2f2622'}
};
function drawHat(P,h,L){ const c=P.c;
  switch(h){
    case'leder': P.f('#6b4a30',q=>{q.moveTo(-22,-10);q.quadraticCurveTo(-20,-34,1,-34);q.quadraticCurveTo(21,-34,23,-10);q.closePath();}); P.rr('#54371f',-25,-14,52,7,3); P.rr('#c9952f',3,-27,13,13,3); P.dot('#fff3a6',10,-20,4.5); break;
    case'schieber': P.f('#7a6a58',q=>{q.moveTo(-23,-10);q.quadraticCurveTo(-26,-32,0,-31);q.quadraticCurveTo(24,-30,24,-12);q.closePath();}); P.f('#5f5142',q=>{q.moveTo(4,-14);q.quadraticCurveTo(24,-18,31,-7);q.quadraticCurveTo(18,-9,4,-8);q.closePath();}); break;
    case'glatze': P.dot('rgba(255,255,255,.6)',8,-15,6,3.5); P.f('#7a3f1c',q=>{q.moveTo(-22,-2);q.quadraticCurveTo(-26,-14,-17,-14);q.lineTo(-15,-2);q.closePath();}); break;
    case'krempe': P.ci('#4a352a',0,-14,31,7); P.f('#5c4335',q=>{q.moveTo(-18,-15);q.quadraticCurveTo(-17,-35,0,-35);q.quadraticCurveTo(17,-35,18,-15);q.closePath();}); P.ci('#ffb43a',2,-17,6.5); P.ci('#ffb43a',15,-17,6); break;
    case'dutt': P.ci('#dcd9d6',-6,-31,10); P.f('#e8e5e2',q=>{q.moveTo(-23,0);q.quadraticCurveTo(-27,-28,0,-27);q.quadraticCurveTo(25,-27,22,-6);q.quadraticCurveTo(8,-18,-12,-12);q.closePath();}); break;
    case'kopftuch': P.f('#e04a3a',q=>{q.moveTo(-24,4);q.quadraticCurveTo(-28,-30,1,-29);q.quadraticCurveTo(25,-28,23,-8);q.quadraticCurveTo(4,-16,-15,2);q.closePath();}); P.f('#e04a3a',q=>{q.moveTo(-21,2);q.lineTo(-34,-4);q.lineTo(-32,10);q.closePath();}); for(const[a,b]of[[-14,-14],[-3,-22],[10,-20],[-19,-4]]) P.dot('#fff',a,b,2.6); break;
    case'schacht': P.f('#1d1d27',q=>{q.moveTo(-19,-11);q.lineTo(-16,-34);q.lineTo(17,-34);q.lineTo(20,-11);q.closePath();}); P.rr('#c9952f',-20,-16,41,6,2); P.f('#f7f3ea',q=>{q.moveTo(0,-32);q.quadraticCurveTo(-7,-48,1,-52);q.quadraticCurveTo(10,-46,3,-32);q.closePath();}); P.ci('#f2c33c',1,-24,5); break;
    case'melone': P.f('#2f2a30',q=>{q.moveTo(-19,-13);q.quadraticCurveTo(-18,-36,1,-36);q.quadraticCurveTo(20,-36,20,-13);q.closePath();}); P.ci('#2f2a30',1,-12,27,5.5); P.li('#c8402f',4,-17,-18,19,-18); break;
    case'zylinder': P.rr('#2a2730',-16,-48,34,36,4); P.ci('#2a2730',1,-12,26,5.5); P.li(L.cig?'#8a5ac0':'#3f9a6a',5,-14,-19,16,-19); break;
    case'scheitel': P.f('#2b1a14',q=>{q.moveTo(-23,-2);q.quadraticCurveTo(-26,-28,2,-27);q.quadraticCurveTo(24,-26,22,-9);q.quadraticCurveTo(12,-18,3,-20);q.quadraticCurveTo(-12,-16,-17,-2);q.closePath();}); break;
    case'locken': for(const[a,b,r]of[[-21,2,8],[-21,-10,9],[-12,-22,11],[3,-26,12],[17,-19,9]]) P.ci('#b5482a',a,b,r); break;
  } }
function drawHead(P,L,o){ const c=P.c;
  if(L.hat==='locken') P.ci('#b5482a',-14,8,11);
  P.ci(SKIN,-19,4,6,7); P.ci(SKIN,0,0,22,21);
  if(L.dirt){ P.dot('rgba(60,45,40,.35)',-9,8,6,4); P.dot('rgba(60,45,40,.3)',15,9,5,3); }
  P.dot('rgba(235,90,70,.35)',-4,8,5,3.5); P.dot('rgba(235,90,70,.35)',17,7,4,3.5);
  if(L.beard) P.f(L.beard,q=>{q.moveTo(-19,2);q.quadraticCurveTo(-18,28,4,29);q.quadraticCurveTo(24,26,21,3);q.quadraticCurveTo(12,11,4,9);q.quadraticCurveTo(-10,11,-19,2);});
  if(o.stun){ for(const x of[1,14]){ P.li(OUT,3,x-3,-6,x+3,0); P.li(OUT,3,x+3,-6,x-3,0);} }
  else { for(const x of[1,14]){ c.beginPath(); c.ellipse(x,-3,5.2,6.2,0,0,7); c.fillStyle='#fff'; c.fill(); c.lineWidth=2; c.strokeStyle=OUT; c.stroke(); P.dot('#1d1010',x+1.6,-2.4,2.5,3.2); P.dot('#fff',x+2.4,-3.8,1); } }
  const br=L.beard||L.mus||(L.hat==='locken'?'#8a3520':'#8a8580'); P.li(br,3.6,-4,-11-(L.fem?1:0),5,-9); P.li(br,3.6,11,-9,19,-11-(L.fem?1:0));
  P.f('#ee9f74',q=>q.ellipse(9,5,L.fem?4:6.5,L.fem?3.6:5.5,0,0,7),3,16);
  if(L.mus){ const m=L.must?1:0; P.f(L.mus,q=>{q.moveTo(8,8);q.quadraticCurveTo(0,8,-6-m*5,14-m*7);q.quadraticCurveTo(-2,19,8,14);q.quadraticCurveTo(18,19,23+m*4,13-m*7);q.quadraticCurveTo(16,8,8,8);}); }
  else if(!L.beard){ if(o.atk>.3) P.f('#6d1f1b',q=>q.ellipse(9,14,5,4,0,0,7),0,1,1); else P.cu(L.fem?'#c23a3a':OUT,3,3,13,9,18,16,12); }
  else if(o.atk>.3) P.dot('#6d1f1b',9,15,5,4);
  if(L.beard2) P.f(L.beard2,q=>{q.moveTo(3,18);q.lineTo(9,31);q.lineTo(15,18);q.closePath();});
  if(L.glas){ for(const x of[1,15]){ c.beginPath(); c.arc(x,-2,7.5,0,7); c.lineWidth=2.4; c.strokeStyle='#7a5a2a'; c.stroke(); } }
  if(L.mon){ c.beginPath(); c.arc(14,-3,8,0,7); c.lineWidth=2.8; c.strokeStyle='#e0b03a'; c.stroke(); P.li('#e0b03a',1.6,18,4,20,16); }
  if(L.cig){ P.stick('#7a4a2a',4,15,16,28,13); P.dot('#ff7a2e',29,13,2.6); }
  drawHat(P,L.hat,L);
}
function drawHorse(P,o){ const c=P.c, w=Math.sin(o.t*11)*(o.walk?7:0), a=o.atk||0;
  P.cu(OUT,9,-32,-44,-46,-36,-42,-14); P.cu('#3a2418',5,-32,-44,-46,-36,-42,-16);
  for(const[x,s]of[[-24,1],[14,-1]]) P.rr('#6f452c',x+w*s-5,-24,11,24,3);
  P.f('#93603c',q=>q.ellipse(-4,-40,35,20,0,0,7),-38,30);
  for(const[x,s]of[[-15,-1],[24,1]]){ const l=x>0?a*16:0; P.rr('#93603c',x-w*s-6+l*.6,-26-l,12,26,3); P.rr('#3a2a24',x-w*s-7+l*.6,-6-l,14,6,2); }
  P.rr('#b23a2c',-20,-60,24,16,4); P.li('#f2c33c',3,-18,-47,2,-47);
  c.save(); c.translate(26,-52); c.rotate(-.1-a*.35+Math.sin(o.t*3)*.04);
  P.f('#93603c',q=>{q.moveTo(-15,12);q.quadraticCurveTo(-10,-28,6,-34);q.lineTo(14,-30);q.quadraticCurveTo(12,-4,9,14);q.closePath();}); P.f('#a06a44',q=>{q.moveTo(-2,-38);q.quadraticCurveTo(18,-42,34,-18);q.quadraticCurveTo(34,-6,22,-8);q.quadraticCurveTo(8,-10,-1,-18);q.closePath();},-4,34);
  P.f('#93603c',q=>{q.moveTo(-2,-36);q.lineTo(-3,-50);q.lineTo(8,-39);q.closePath();}); P.f('#3a2418',q=>{q.moveTo(-2,-40);q.quadraticCurveTo(-22,-24,-17,6);q.quadraticCurveTo(-8,-14,-3,-22);q.closePath();});
  if(o.stun){P.li(OUT,3,7,-30,13,-24);P.li(OUT,3,13,-30,7,-24);} else {P.dot('#fff',11,-28,4.6,5.2);P.dot('#1d1010',12.4,-27.4,2.6,3.2);} P.dot(OUT,28,-16,2,2.4); P.cu(OUT,2.4,20,-11,25,-9,30,-11); P.li('#b23a2c',4,3,-12,14,-34);
  P.rr('#c9952f',-1,-52,11,10,3); P.dot('#fff3a6',6,-47,3.4); c.restore();
}
// x,y = Füße; h = Höhe in Pixeln; o: t,face,walk,atk(1→0),stun
function drawUnit(c,id,x,y,h,o={}){
  o={t:0,face:1,atk:0,...o}; const L=LOOK[id]||LOOK[id.split('_')[0]]||LOOK.bot1, s=h/112*(L.h||1), bob=o.walk?Math.abs(Math.sin(o.t*11))*3:Math.sin(o.t*3+x*.05)*1.1;
  c.save(); c.translate(x,y); c.scale(o.face*s,s);
  const gold=o.star>=3&&IMG[id+'_g'], pose=o.atk>.12?(gold&&IMG[id+'_ga']?id+'_ga':!gold&&IMG[id+'_a']?id+'_a':''):'', bild=pose||(gold?id+'_g':id);
  if(IMG[bild]){ const im=IMG[bild], [hh,ax]=SPRITES[bild], w=hh*im.width/im.height, a=o.atk, stoss=pose?Math.sin(Math.min(1,(1-a)/.5)*Math.PI)*.8+.2:(a>0?a:0);
    c.translate(stoss*11,-bob*1.2-(pose?stoss*5:0)); c.rotate((o.walk?Math.sin(o.t*11)*.075:Math.sin(o.t*2.2+x*.03)*.012)+stoss*(pose?.07:.16)+(o.stun?Math.sin(o.t*16)*.04:0));
    const q=o.walk?Math.sin(o.t*22)*.035:Math.sin(o.t*3+x*.05)*.014; c.scale(1-q+stoss*.05,1+q-stoss*.035); c.drawImage(im,-w*ax,-hh,w,hh); c.restore(); return; }
  const P=pen(c); if(id==='pferd'){ c.translate(0,-bob*.5); drawHorse(P,o); c.restore(); return; }
  const w=L.w, lg=o.walk?Math.sin(o.t*11)*7:0, a=o.atk, lean=a*.14;
  if(!L.skirt) for(const[k,q]of[[-1,lg],[1,-lg]]){ const X=k*w*.22+q; P.rr(L.pants,X-7,-24,14,20,4); P.rr('#4a2c1c',X-7,-8,19,9,4); }
  else for(const k of[-1,1]) P.rr('#4a2c1c',k*9-6+lg*k*.6,-8,17,9,4);
  c.translate(0,-bob); c.rotate(lean);
  // hinterer Arm
  const arm=(sx,ang,prop,back)=>{ c.save(); c.translate(sx,-52); c.rotate(ang); const sl=L.bare?SKIN:L.shirt; P.stick(sl,L.w>47?13:10,0,0,0,18); c.translate(0,22); if(prop&&prop!=='faust'){ c.save(); c.rotate(prop==='lampe'||prop==='tasche'?-ang*.9:prop==='stock'?-ang-.1:(o.atk>.55?-.5:.4+o.atk*2)-ang); PROP[prop](P,a); c.restore(); } if(prop==='faust') PROP.faust(P); else P.ci(SKIN,0,0,7); c.restore(); };
  if(L.akk){ arm(-w/2+4,-.75-Math.sin(o.t*6)*.12,null); } else arm(-w/2+2,.25+lg*.03,L.both?'faust':null);
  if(L.skirt) P.f(L.skirt,q=>{q.moveTo(-w*.36,-40);q.lineTo(w*.36,-40);q.quadraticCurveTo(w*.6,-14,w*.62,-6);q.quadraticCurveTo(0,0,-w*.62,-6);q.quadraticCurveTo(-w*.6,-14,-w*.36,-40);});
  P.f(L.shirt,q=>{q.moveTo(-w*.42,-60);q.quadraticCurveTo(0,-68,w*.42,-60);q.quadraticCurveTo(w*.6,-38,w*.44,-21);q.quadraticCurveTo(0,-15,-w*.44,-21);q.quadraticCurveTo(-w*.6,-38,-w*.42,-60);},-w*.6,w*.6);
  if(L.chest){ P.cu('#c98458',2.6,-9,-43,0,-37,2,-43); P.cu('#c98458',2.6,5,-43,9,-37,17,-43); P.rr('#f2c33c',-w*.46,-27,w*.92,8,3); }
  if(L.vest) P.f(L.vest,q=>{q.moveTo(-w*.42,-59);q.lineTo(-2,-40);q.lineTo(-1,-20);q.lineTo(-w*.44,-21);q.closePath();});
  if(L.vest) P.f(L.vest,q=>{q.moveTo(w*.42,-59);q.lineTo(8,-40);q.lineTo(7,-20);q.lineTo(w*.44,-21);q.closePath();});
  if(L.susp){ P.li(L.susp,5,-9,-60,-9,-22); P.li(L.susp,5,13,-60,13,-22); }
  if(L.coat){ P.li(sh(L.shirt==='#f3f3ee'?'#c9c9c0':'#c9952f',0),2.4,5,-58,5,-20); for(const yy of[-50,-40,-30]) for(const xx of[-1,11]) P.dot(L.shirt==='#f3f3ee'?'#5b5f73':'#f2c33c',xx,yy,2.4); P.f('#fff',q=>{q.moveTo(-3,-64);q.lineTo(5,-54);q.lineTo(13,-64);q.closePath();}); }
  if(L.apron){ const hh=L.skirt?-9:-14; P.f(L.apron,q=>{q.moveTo(-w*.22,-52);q.lineTo(w*.34,-52);q.lineTo(w*.46,-34);q.lineTo(w*.42,hh);q.quadraticCurveTo(4,hh+5,-w*.3,hh);q.lineTo(-w*.34,-34);q.closePath();}); }
  if(L.bow) P.f('#c8402f',q=>{q.moveTo(5,-60);q.lineTo(-6,-66);q.lineTo(-6,-54);q.closePath();q.moveTo(5,-60);q.lineTo(16,-66);q.lineTo(16,-54);q.closePath();});
  if(L.akk){ const e=8+Math.sin(o.t*6)*5; P.rr('#efe3cf',-e/2-2,-50,e+18,26,2); for(let i=0;i<4;i++) P.li('#a33',1.8,i*((e+14)/4)-e/2+2,-49,i*((e+14)/4)-e/2+2,-25); P.rr('#2a5f9a',-e/2-12,-53,11,32,3); P.rr('#2a5f9a',e/2+15,-53,11,32,3); arm(w/2+2,.05+Math.sin(o.t*6)*.12,null); }
  c.save(); c.translate(0,-80); c.rotate(-lean*.5+Math.sin(o.t*2.4)*.02); drawHead(P,L,o); c.restore();
  if(L.bird){ drawPigeon(P,-w/2-1,-66,1,0); }
  if(!L.akk){ const hang=L.prop==='lampe'||L.prop==='tasche'||L.prop==='stock'; let ang=L.prop==='faust'?-1.1-a*.6:hang?-.55-a*1.2:-.75; if(!hang&&L.prop!=='faust') ang=a>.55?-2.5:-.75-a*1.1; c.save(); if(L.prop==='faust') c.translate(a*20,0); arm(w/2-1,L.prop?ang:-.2,L.prop); c.restore(); }
  c.restore();
}
/* ---- Hintergründe ---- */
const SOHLEN=[
  {n:'Sohle 1',s:'Schachteingang', w:'#8a5a3c',f:['#c79a63','#b98a54'],l:'#ffd35a'},
  {n:'Sohle 2',s:'Pferdestall',    w:'#7a5a34',f:['#cda74f','#bd963f'],l:'#ffdf6e'},
  {n:'Sohle 3',s:'Kohlenstreb',    w:'#4a4552',f:['#8b8594','#7b7586'],l:'#ffb84a'},
  {n:'Sohle 4',s:'Grubenbahnhof',  w:'#8a3f30',f:['#b9826a','#aa735c'],l:'#ffe08a'},
  {n:'Sohle 5',s:'Wasserhaltung',  w:'#2f6470',f:['#6fa9a6','#5f9996'],l:'#b6f5e0'},
  {n:'Sohle 6',s:'Kristallkluft',  w:'#5a3a78',f:['#9a7ab8','#8a6aa8'],l:'#ff9ae0'},
  {n:'Sohle 7',s:'Glutkessel',     w:'#5a1f1a',f:['#a85a3c','#984c30'],l:'#ff7a2e'}
];
function drawArena(c,W,H,geo,S,bild){ const r=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v);};
  let g; if(bild) return drawArenaBild(c,W,H,geo,S,bild);
  g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,sh(S.w,-.55)); g.addColorStop(1,sh(S.w,-.35)); c.fillStyle=g; c.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){ const x=r(i)*W,y=r(i+90)*H,s=14+r(i+40)*30; c.beginPath(); for(let k=0;k<6;k++) c.lineTo(x+Math.cos(k*1.05+r(i))*s*(.8+r(i+k)*.4),y+Math.sin(k*1.05+r(i))*s*.7*(.8+r(i+k*3)*.4)); c.closePath(); c.fillStyle=sh(S.w,-.5+r(i+7)*.4); c.fill(); }
  const q=(a,b)=>geo.p(a,b), poly=(pts,f)=>{c.beginPath();pts.forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();};
  const e=.62, A=[q(-e,-e),q(4+e,-e),q(4+e,7+e),q(-e,7+e)];
  poly(A.map(([x,y])=>[x,y+9]),'rgba(0,0,0,.45)'); c.lineJoin='round'; c.lineWidth=12; c.strokeStyle='#4a2c1a'; c.stroke(); poly(A,S.f[1]); c.lineWidth=7; c.strokeStyle='#9a6636'; c.stroke();
  for(let y=0;y<8;y++) for(let x=0;x<5;x++){ poly([q(x-.5,y-.5),q(x+.5,y-.5),q(x+.5,y+.5),q(x-.5,y+.5)],(x+y)%2?S.f[0]:S.f[1]); if(r(x*9+y)>.55){ const p=q(x+r(x+y*3)*.6-.3,y+r(x*4+y)*.6-.3); c.beginPath(); c.ellipse(p[0],p[1],4,2.4,0,0,7); c.fillStyle='rgba(50,30,25,.28)'; c.fill(); } }
  const a=q(-.5,3.5),b=q(4.5,3.5); for(let i=0;i<13;i++){ const x=a[0]+(b[0]-a[0])*(i+.5)/13; c.fillStyle='#6b4426'; c.fillRect(x-4,a[1]-8,8,16); } c.strokeStyle='#59616b'; c.lineWidth=3.5; for(const d of[-4.5,4.5]){ c.beginPath(); c.moveTo(a[0],a[1]+d); c.lineTo(b[0],b[1]+d); c.stroke(); c.strokeStyle='#8d97a3'; }
  const beam=(x,y,w,h)=>{c.fillStyle='#3a2114';c.fillRect(x-2,y-2,w+4,h+4);c.fillStyle='#8a5a30';c.fillRect(x,y,w,h);c.fillStyle='#a8733f';c.fillRect(x,y,w,Math.min(4,h/3));};
  beam(0,0,W,11); for(const x of[-2,W-9]) beam(x,8,11,geo.bench-20);
  for(const[x,y]of[[W*.12,24],[W*.88,24]]){ g=c.createRadialGradient(x,y,2,x,y,95); g.addColorStop(0,S.l+'aa'); g.addColorStop(1,S.l+'00'); c.fillStyle=g; c.fillRect(x-95,y-95,190,190); c.fillStyle='#2b1512'; c.fillRect(x-1,8,2,8); c.fillRect(x-7,15,14,4); c.fillStyle='#fff6c0'; c.fillRect(x-5,19,10,11); c.fillStyle='#2b1512'; c.fillRect(x-7,30,14,4); }
  g=c.createRadialGradient(W/2,H*.42,W*.3,W/2,H*.45,H*.75); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,.42)'); c.fillStyle=g; c.fillRect(0,0,W,H);
  bank(c,geo);
}
function bank(c,geo){
  for(let i=0;i<5;i++){ const[x,y,w,h]=geo.slot(i); c.fillStyle='#2b1512'; c.beginPath(); c.roundRect(x-w/2-2,y-h/2-2,w+4,h+4,10); c.fill(); c.fillStyle='#74492a'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x-w/2+4,y-h/2+4,w-8,h-10,6); c.fill(); }
}
function drawArenaBild(c,W,H,geo,S,im){ // gemalte Sohle, darüber ein leichtes Spielfeld
  const k=Math.max(W/im.width,H/im.height), w=im.width*k, h=im.height*k; c.drawImage(im,(W-w)/2,(H-h)/2,w,h);
  const q=(a,b)=>geo.p(a,b), poly=(p,f)=>{ c.beginPath(); p.forEach(z=>c.lineTo(z[0],z[1])); c.closePath(); if(f){ c.fillStyle=f; c.fill(); } }, e=.56, A=[q(-e,-e),q(4+e,-e),q(4+e,7+e),q(-e,7+e)];
  c.lineJoin='round'; poly(A,'rgba(30,14,8,.16)'); c.lineWidth=7; c.strokeStyle='rgba(43,21,18,.55)'; c.stroke(); c.lineWidth=2.5; c.strokeStyle='rgba(255,236,190,.7)'; c.stroke();
  for(let y=0;y<8;y++) for(let x=0;x<5;x++) if((x+y)%2) poly([q(x-.5,y-.5),q(x+.5,y-.5),q(x+.5,y+.5),q(x-.5,y+.5)],'rgba(255,240,205,.13)');
  const a=q(-.55,3.5), b=q(4.55,3.5); for(let i=0;i<13;i++){ const x=a[0]+(b[0]-a[0])*(i+.5)/13; c.fillStyle='rgba(40,20,12,.5)'; c.fillRect(x-5,a[1]-7,10,18); c.fillStyle='#8a5a34'; c.fillRect(x-5,a[1]-9,10,17); c.fillStyle='#a87444'; c.fillRect(x-5,a[1]-9,10,4); }
  for(const d of[-5,5]){ c.lineWidth=5; c.strokeStyle='#3b3f46'; c.beginPath(); c.moveTo(a[0],a[1]+d+1); c.lineTo(b[0],b[1]+d+1); c.stroke(); c.lineWidth=2.4; c.strokeStyle='#c3ccd6'; c.beginPath(); c.moveTo(a[0],a[1]+d-.5); c.lineTo(b[0],b[1]+d-.5); c.stroke(); }
  let g=c.createLinearGradient(0,0,0,70); g.addColorStop(0,'rgba(30,10,8,.65)'); g.addColorStop(1,'rgba(30,10,8,0)'); c.fillStyle=g; c.fillRect(0,0,W,70);
  g=c.createLinearGradient(0,H-geo.bh-50,0,H); g.addColorStop(0,'rgba(30,10,8,0)'); g.addColorStop(.5,'rgba(30,10,8,.7)'); c.fillStyle=g; c.fillRect(0,H-geo.bh-50,W,geo.bh+50); bank(c,geo); }
function drawColliery(c,W,H,t,hof=H*.8){ // Startbild: Zeche am Tag
  if(IMG.titel){ const im=IMG.titel, k=Math.max(W/im.width,hof/(.8*im.height)), w=im.width*k, h=im.height*k; c.fillStyle='#2a1512'; c.fillRect(0,0,W,H); c.drawImage(im,(W-w)*.55,hof-.8*h,w,h); return; } // hof = Höhe, auf der der Zechenhof beginnt
  let g=c.createLinearGradient(0,0,0,H*.8); g.addColorStop(0,'#1fa3b8'); g.addColorStop(1,'#bdeadb'); c.fillStyle=g; c.fillRect(0,0,W,H);
  const cl=(x,y,s,f)=>{c.fillStyle=f;for(const[a,b,r]of[[0,0,22],[24,-9,27],[52,0,21],[26,8,25]]){c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill();}};
  cl((W*.1+t*5)%(W+130)-90,H*.2,.9,'#ffffffcc'); cl((W*.75+t*3.4)%(W+130)-90,H*.32,.65,'#ffffffaa');
  const B=H*.74, k=Math.min(W/390,H/330)*.84, R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h);c.lineWidth=3;c.strokeStyle=OUT;c.strokeRect(x,y,w,h);};
  c.fillStyle='#7fb9a4'; c.beginPath(); c.moveTo(0,B); c.lineTo(0,B-60*k); c.quadraticCurveTo(W*.25,B-120*k,W*.5,B-50*k); c.quadraticCurveTo(W*.8,B-110*k,W,B-40*k); c.lineTo(W,B); c.fill();
  for(const[x,h]of[[W*.07,150],[W*.17,118]]){ for(let i=0;i<5;i++){ const u=(t*.16+i/5)%1; c.fillStyle=`rgba(70,60,66,${.5*(1-u)})`; c.beginPath(); c.arc(x+9*k+u*46,B-h*k-u*66*k,(8+u*20)*k,0,7); c.fill(); } R(x,B-h*k,19*k,h*k,'#a8452f'); R(x-3*k,B-h*k,25*k,9*k,'#7c2f20'); c.fillStyle='#f2e6cc'; c.fillRect(x+2,B-h*k+22*k,19*k-4,7*k); }
  R(W*.02,B-66*k,W*.34,66*k,'#c2563a'); c.fillStyle='#8f3a28'; for(let i=0;i<7;i++) c.fillRect(W*.02+3,B-(10+i*9)*k,W*.34-6,1.4);
  for(let i=0;i<4;i++){ c.fillStyle='#ffe08a'; c.strokeStyle=OUT; c.beginPath(); c.roundRect(W*(.05+i*.078),B-46*k,15*k,28*k,[8,8,0,0]); c.fill(); c.stroke(); }
  R(W*.78,B-86*k,W*.26,86*k,'#b84d34'); c.fillStyle='#ffe08a'; for(let i=0;i<2;i++) for(let j=0;j<2;j++){ c.beginPath(); c.rect(W*(.82+i*.09),B-(74-j*34)*k,15*k,20*k); c.fill(); c.stroke(); }
  // Fördergerüst
  const X=W*.57,T=B-205*k, L=(a,b,d,e,w)=>{c.lineCap='round';c.strokeStyle=OUT;c.lineWidth=w+4;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();c.strokeStyle='#d8432f';c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();};
  L(X+18*k,T+20*k,X+88*k,B,7*k); L(X-26*k,B,X-14*k,T+20*k,6*k); L(X+26*k,B,X+14*k,T+20*k,6*k); for(let i=0;i<4;i++){ const y=T+(40+i*42)*k; L(X-(17+i*2.6)*k,y,X+(17+i*2.6)*k,y+32*k,3*k); L(X-(16+i*2.6)*k,y,X+(16+i*2.6)*k,y,3*k); }
  R(X-34*k,T+12*k,68*k,10*k,'#8f2c1f'); c.strokeStyle='#3a3036'; c.lineWidth=2; c.beginPath(); c.moveTo(X+24*k,T-14*k); c.lineTo(W*.86,B-86*k); c.stroke();
  for(const d of[-15,13]){ const x=X+d*k,y=T-8*k,r=20*k; c.beginPath(); c.arc(x,y,r,0,7); c.lineWidth=8*k; c.strokeStyle=OUT; c.stroke(); c.lineWidth=4.4*k; c.strokeStyle='#f2c33c'; c.stroke(); for(let i=0;i<4;i++){ const a=t*1.4+i*Math.PI/4; c.lineWidth=2.4*k; c.beginPath(); c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.stroke(); } }
  c.fillStyle='#4a3a34'; c.fillRect(0,B,W,H-B); c.fillStyle='#6a5548'; c.fillRect(0,B,W,8*k); c.fillStyle='#382a26'; for(let i=0;i<26;i++){ const v=Math.abs(Math.sin(i*77.7)); c.beginPath(); c.ellipse(v*W,B+20*k+(i%6)*13*k,9*k,4*k,0,0,7); c.fill(); }
}
