// Krawall auf Sohle 7 – Oberfläche, Fortschritt und Kampfdarstellung
'use strict';
const $=i=>document.getElementById(i), DPR=Math.min(2,window.devicePixelRatio||1), CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}, store=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- Fortschritt ---------- */
const VERSION='5.1';
const PATH=[{t:0,s:0},{t:40,tal:150},{t:60,u:'gustav'},{t:80,s:1},{t:100,u:'heinz'},{t:130,r:4},{t:175,u:'siggi'},{t:200,s:2},{t:230,l:'lotte'},{t:250,k:'krause_1'},{t:265,tal:300},{t:285,u:'karl'},{t:300,l:'baron'},{t:320,s:3},{t:350,k:'lotte_1'},{t:370,k:'baron_1'},{t:390,r:5},{t:410,l:'wuttke'},{t:430,k:'krause_2'},{t:460,s:4},{t:510,k:'lotte_2'},{t:550,tal:600},{t:600,k:'baron_2'},{t:640,s:5},{t:760,ka:80},{t:900,s:6}];
// Das Spiel startet nur mit Sammeln, Verschmelzen und Aufstellen. Jede Sohle bringt genau eine Neuerung, und die gilt dann für alle Kumpel.
const NEUES=[{n:'Sammeln und aufstellen',d:'Zwei gleiche Kumpel werden ein stärkerer.',u:'hauer'},{k:'faeh',n:'Fähigkeiten',d:'Jeder Kumpel kann jetzt etwas Besonderes. Es steht auf seiner Karte.',u:'oma'},{k:'boss',n:'Bosse',d:'In Runde 5 wartet ein Boss. Schlag ihn und such dir was aus.',u:'zgaul'},{k:'trupps',n:'Trupps',d:'Zwei verschiedene Kumpel mit gleicher Farbe machen das ganze Team stärker.',u:'pferd'},{k:'duo',n:'Duos',d:'Zwei, die sich mögen, stehen gern nebeneinander.',u:'steiger,schmelzer'},{k:'boss2',n:'Der zweite Boss',d:'In Runde 10 kommt noch einer, und der ist sauer.',u:'zkoloss_w'},{n:'Ganz unten',d:'Hier wartet der Glutfürst.',u:'zglut'}];
const regel=k=>{ const s=NEUES.findIndex(x=>x.k===k); return M.max>=PATH.find(p=>p.s===s).t; };
const SELTEN={2:'Normal',3:'Normal',4:'Selten',5:'Legendär'}, SFARBE={2:'#7f98ad',3:'#7f98ad',4:'#3f9fe0',5:'#e59a1c'}, ROLLE={malocher:'Hält viel aus',schlaeger:'Haut feste zu',werfer:'Wirft von hinten',kuemmerer:'Kämpft hinten'};
// In einer laufenden Partie gelten die Regeln, mit denen sie gestartet wurde
const mitF=()=>G?G.faeh!==false:regel('faeh'), mitT=()=>G?G.trupps!==false:regel('trupps'), was=id=>mitF()?UNITS[id].w:ROLLE[UNITS[id].r], farbe=id=>mitT()?T(UNITS[id].o).c:SFARBE[UNITS[id].cost];
const OUTFIT={krause_1:'Sommerfrische',krause_2:'Karnevalsprinz',lotte_1:'Ballkönigin',lotte_2:'Unter Tage',baron_1:'Schlafmütze',baron_2:'Weltreise'};
const UPC=[0,2,4,8,14,22,32,45,60,80], UPT=l=>20*l*l, MAXL=10;
let M={tro:0,max:0,tal:50,cards:{},lv:{},lead:'krause',games:0,wins:0,ein:0};
const has=f=>PATH.some(p=>p.t<=M.max&&f(p)), abWann=u=>Math.max(...PATH.filter(p=>p.u===u||p.r===UNITS[u].cost).map(p=>p.t),0), unitOpen=u=>M.max>=abWann(u), chefBild=k=>(M.skin||{})[k]||k, duoOpen=()=>regel('duo'), leadOpen=l=>!PATH.some(p=>p.l===l)||M.lead===l||has(p=>p.l===l);
const sohle=()=>PATH.filter(p=>p.s!==undefined&&p.t<=M.tro).pop()?.s||0;
const short=id=>({oma:'Oma Erna'}[id]||UNITS[id].n.split(' ')[0]);
const pathName=p=>p.s!==undefined?SOHLEN[p.s].n:p.r?{4:'Seltene Kumpel',5:'Legendäre Kumpel'}[p.r]:p.u?UNITS[p.u].n:p.k?OUTFIT[p.k]:p.l?LEADERS[p.l].n:p.tal?p.tal+' Lohntaler':p.ka+' Karten';
const pathSub=p=>p.s!==undefined?SOHLEN[p.s].s:p.r?Object.keys(UNITS).filter(u=>UNITS[u].cost===p.r&&u!=='karl').map(short).join(', ').replace(/, ([^,]*)$/,' und $1')+' sind jetzt dabei.':p.u?'Neuer Kumpel':p.k?'Neues Outfit':p.l?'Neuer Anführer':p.tal?'Zum Aufwerten':'Zufällig verteilt';
function saveMeta(){ store('sohle7.v2',M); }
function giveCards(n){ const o=Object.keys(UNITS).filter(unitOpen), got={}; while(n>0){ const u=rnd(o), k=Math.min(n,1+(Math.random()*3|0)); M.cards[u]=(M.cards[u]||0)+k; got[u]=(got[u]||0)+k; n-=k; } return got; }

/* ---------- Kleinkram Grafik ---------- */
const SVG={zeche:'<path d="M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z" fill="#fff"/>',huette:'<path d="M5 12V7h3V5h3v1h3v1h3v2h2v5l-3 6H8z" fill="#fff"/>',kolonie:'<path d="M12 21C4 15 2 11 3 7c2-4 7-4 9 0 2-4 7-4 9 0 1 4-1 8-9 14z" fill="#fff"/>',schenke:'<path d="M14 2L5 13h6l-2 9 10-12h-6z" fill="#fff"/>'};
const T=k=>ORIGIN[k], icon=k=>`<span class="ic" style="background:${T(k).c}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg></span>`;
function fit(cv){ const w=cv.clientWidth,h=cv.clientHeight; if(!w) return null; if(cv.width!==Math.round(w*DPR)||cv.height!==Math.round(h*DPR)){cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);} const c=cv.getContext('2d'); c.setTransform(DPR,0,0,DPR,0,0); c.clearRect(0,0,w,h); return {c,w,h}; }
function paint(root){ root.querySelectorAll('canvas[data-u]').forEach(cv=>{ const f=fit(cv); if(!f) return; const us=cv.dataset.u.split(','), big=+cv.dataset.z||1.02;
  us.forEach((u,i)=>{ const tall=IMG[u]?Math.min(1.12,112/SPRITES[u][0]):({doktor:.82,baron:.82,steiger:.84,krause:.84,amboss:.88,boxer:.94,pferd:.92}[u]||1); drawUnit(f.c,u,f.w*(us.length>1?.27+i*.46:.48),f.h*(+cv.dataset.y||.97),f.h*big*tall*(us.length>1?.92:1),{t:1,face:i?-1:1,star:+cv.dataset.st||1}); }); }); }
const uc=(u,o='')=>`<canvas data-u="${u}" ${o}></canvas>`;

const ki=(n,g=28)=>`<img class="ki" src="bilder/ki_${n}.webp" width="${g}" height="${g}" alt="">`;
/* ---------- Fenster ---------- */
let sheetLock=false;
function sheet(html,lock){ $('box').innerHTML=html+(lock?'':'<button class="x" data-x>Alles klar</button>'); $('box').scrollTop=0; $('sheet').classList.add('on'); sheetLock=!!lock; paint($('box')); }
function closeSheet(){ $('sheet').classList.remove('on'); if(typeof G!=='undefined'&&G) requestAnimationFrame(lehre); }
$('sheet').addEventListener('click',e=>{ if((e.target===$('sheet')&&!sheetLock)||e.target.closest('[data-x]')) closeSheet(); });
function show(s){ hinweisWeg(); if(s==='home'){ tab=2; } for(const x of['home','match']) $(x).classList.toggle('on',x===s); closeSheet(); if(s==='home'){ renderHome(); zuTab(2,false); } else { resize(); renderMatch(); } }

/* ---------- Start ---------- */
/* Menü: fünf Seiten zum Wischen, unten die Tab-Leiste */
const TABS=[['kumpel','Kumpel'],['duos','Duos'],['kampf','Kampf'],['schacht','Schacht'],['chef','Anführer']]; let tab=2;
const sicht=()=>[0,1,2,3,4].filter(i=>i===1?duoOpen():i===4?Object.keys(LEADERS).some(l=>l!=='krause'&&leadOpen(l)):1);
function renderHome(){
  const n=PATH.find(p=>p.t>M.tro), l=PATH.filter(p=>p.t<=M.tro).pop(), S=SOHLEN[sohle()], up=Object.keys(UNITS).filter(canUp).length;
  $('tro').textContent=M.tro; $('tal').textContent=M.tal; $('avatar').innerHTML=uc(chefBild(M.lead),'data-z="1.75" data-y="1.78"');
  $('sohlenname').innerHTML=`<b>${S.n}</b>${S.s}`; $('trobar').style.width=(n?Math.max(5,100*(M.tro-l.t)/(n.t-l.t)):100)+'%'; $('trozahl').textContent=n?`${M.tro} / ${n.t}`:'Ganz unten!';
  $('next').innerHTML=n?pathBild(n,44):ki('pokal',40); $('play').textContent=load('sohle7.v2.partie')?'Weiterspielen':'Einfahren!';
  $('tabs').innerHTML=sicht().map(i=>[...TABS[i],i]).map(([k,t,i])=>`<button data-tab="${i}" class="${i===tab?'on':''}" aria-label="${t}">${ki(k,i===tab?50:38)}<span>${t}</span>${k==='kumpel'&&up?`<i>${up}</i>`:''}</button>`).join('');
  $('tabs').style.gridTemplateColumns=`repeat(${sicht().length},1fr)`; [...$('seiten').children].forEach((e,i)=>e.style.display=sicht().includes(i)?'':'none');
  // Kumpel, nach Trupps sortiert (vorher nach Seltenheit)
  $('sKumpel').innerHTML=(regel('trupps')?Object.keys(ORIGIN).map(o=>[T(o).c,icon(o)+T(o).w,u=>UNITS[u].o===o]):['Normal','Selten','Legendär'].map((n,i)=>[SFARBE[i+3],n,u=>SELTEN[UNITS[u].cost]===n])).map(([c,titel,f])=>`<div class="gruppe" style="--c:${c}"><h3>${titel}</h3><div class="grid">${Object.keys(UNITS).filter(f).map(u=>{ const l=M.lv[u]||1, offen=unitOpen(u), c=M.cards[u]||0, max=l>=MAXL;
    return `<button class="kk ${offen?'':'zu'} ${canUp(u)?'up':''}" data-k="${u}" ${offen?'':'disabled'}>${uc(u,'data-z=".96"')}<span class="lv">${l}</span>${offen?'':ki('schloss',44)}<b>${short(u)}</b><span class="mini"><i style="width:${max?100:Math.min(100,100*c/UPC[l])}%"></i><em>${offen?max?'Max':`${c}/${UPC[l]}`:ki('pokal',15)+abWann(u)}</em></span></button>`; }).join('')}</div></div>`).join('');
  $('sDuos').innerHTML=Object.values(COMBOS).map(c=>`<div class="dk ${duoOpen()?'':'zu'}">${uc(c.u.join(','),'data-z=".98"')}<div><b>${c.n}</b>${c.k}</div></div>`).join('');
  $('sChef').innerHTML=Object.keys(LEADERS).map(k=>{ const o=leadOpen(k), an=M.lead===k; const outf=Object.keys(OUTFIT).filter(s=>s.split('_')[0]===k), z=chefBild(k);
    return `<div class="ck ${an?'on':''} ${o?'':'zu'}" data-l="${k}">${uc(z,'data-z=".98"')}<div><b>${LEADERS[k].n}</b><p>${LEADERS[k].d}</p><button class="pill" ${o&&!an?'':'disabled'}>${an?'Ausgewählt':o?'Auswählen':ki('pokal',20)+' '+PATH.find(p=>p.l===k).t}</button></div>${o&&outf.length?`<div class="outf">${[k,...outf].map(s=>{ const f=s===k||has(p=>p.k===s); return `<button data-skin="${s}" class="${s===z?'on':''} ${f?'':'zu'}" ${f?'':'disabled'} aria-label="${OUTFIT[s]||'Standard'}">${uc(s,'data-z=".94"')}<em>${f?OUTFIT[s]||'Standard':ki('pokal',15)+PATH.find(p=>p.k===s).t}</em></button>`; }).join('')}</div>`:''}</div>`; }).join('');
  $('sSchacht').innerHTML=[...PATH].reverse().map(p=>{ const da=p.t<=M.max, hier=p===l; if(p.s!==undefined) return `<div class="so ${regel('boss')?'':'ohne'} ${da?'da':''} ${hier?'hier':''}" style="background-image:linear-gradient(90deg,rgba(30,10,8,.72),rgba(30,10,8,.1)),url(bilder/sohle${p.s+1}.webp)">${regel('boss')?`<button class="sb ${(M.boss||{})[p.s]?'platt':''}" data-boss="${p.s}" aria-label="Boss: ${BOSSE[p.s].n}">${uc(BOSSE[p.s].id,'data-z="1.3" data-y="1.34"')}</button>`:''}<b>${SOHLEN[p.s].s}</b><span class="neu">${SOHLEN[p.s].n}. ${p.s?'Neu: ':''}${NEUES[p.s].n}</span><em>${ki('pokal',22)}${p.t}</em></div>`;
    return `<div class="be ${da?'da':''} ${hier?'hier':''}">${pathBild(p,46)}<b>${pathName(p)}</b><em>${da?'Geschafft':ki('pokal',20)+p.t}</em></div>`; }).join('');
  paint($('home')); $('tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.tab===tab));
}
const pathBild=(p,g)=>p.r?pathBild({u:p.r===4?'amboss':'boxer'},g):p.l||p.u||p.k?`<span class="rund" style="width:${g}px;height:${g}px">${uc(p.l||p.u||p.k,'data-z="1.7" data-y="1.72"')}</span>`:p.tal?ki('taler',g):p.ka?ki('karten',g):ki('schacht',g);
function zuTab(i,sanft=true){ const p=$('seiten'); p.scrollTo({left:Math.max(0,sicht().indexOf(i))*p.clientWidth,behavior:sanft&&!CALM?'smooth':'instant'}); if(!sanft) tabAn(i); }
function tabAn(i){ if(tab===i) return; tab=i; $('tabs').querySelectorAll('button').forEach(b=>{ const an=+b.dataset.tab===i, im=b.querySelector('img'); b.classList.toggle('on',an); im.width=im.height=an?50:38; }); if(i===3){ const h=$('sSchacht').querySelector('.hier'), s=$('sSchacht').parentNode; if(h) s.scrollTop=h.offsetTop-s.clientHeight*.6; } }
$('seiten').addEventListener('scroll',()=>{ const p=$('seiten'); if(p.clientWidth) tabAn(sicht()[Math.round(p.scrollLeft/p.clientWidth)]??2); },{passive:true});
$('tabs').onclick=e=>{ const b=e.target.closest('[data-tab]'); if(b) zuTab(+b.dataset.tab); };
$('sChef').onclick=e=>{ const s=e.target.closest('[data-skin]'), b=e.target.closest('[data-l]'); if(!b) return; const k=b.dataset.l; if(!leadOpen(k)) return; if(s){ if(s.disabled) return; M.skin={...M.skin,[k]:s.dataset.skin}; } else if(e.target.closest('.outf')) return; M.lead=k; const y=$('sChef').parentNode.scrollTop; saveMeta(); renderHome(); $('sChef').parentNode.scrollTop=y; };
$('sKumpel').onclick=e=>{ const b=e.target.closest('[data-k]'); if(b) unitInfo(b.dataset.k,{meta:1,lvl:M.lv[b.dataset.k]||1}); };
$('sSchacht').onclick=e=>{ const b=e.target.closest('[data-boss]'); if(b) bossInfo(+b.dataset.boss); };
$('avatar').onclick=()=>zuTab(sicht().includes(4)?4:3); $('nextb').onclick=()=>zuTab(3);
$('zahnrad').onclick=()=>{ sheet(`<h2>Einstellungen</h2><div class="stats"><div><b>${M.games}</b>Partien</div><div><b>${M.wins}</b>Siege</div><div><b>${M.max}</b>Rekord</div></div><div data-offline style="text-align:center;min-height:32px"></div><button id="tutn">Einführung nochmal zeigen</button><p style="text-align:center">Version ${VERSION}. Dein Spielstand liegt auf diesem Gerät.</p>`); $('tutn').onclick=()=>{ M.tut=2; M.tipps={}; saveMeta(); $('tutn').textContent='Kommt in deiner nächsten neuen Partie'; $('tutn').disabled=true; }; };
new ResizeObserver(()=>{ if($('home').classList.contains('on')) $('seiten').scrollTo({left:Math.max(0,sicht().indexOf(tab))*$('seiten').clientWidth,behavior:'instant'}); }).observe($('seiten'));
const canUp=u=>{ const l=M.lv[u]||1; return unitOpen(u)&&l<MAXL&&(M.cards[u]||0)>=UPC[l]&&M.tal>=UPT(l); };
function unitInfo(id,o={}){ // o.u = Figur auf dem Feld, o.lvl, o.mine, o.meta
  const d=UNITS[id], st=o.u?o.u.star:1, l=o.lvl||1, m=STAR(st)*LVL(l), ck=Object.keys(COMBOS).find(k=>COMBOS[k].u.includes(id)), pa=COMBOS[ck].u.find(x=>x!==id), c=M.cards[id]||0;
  sheet(`<div class="uh">${uc(id,`data-st="${st}"`)}<div><h2>${d.n}</h2><p class="wirk">${was(id)}</p><p>${o.u?'★'.repeat(st)+' ':''}Stufe ${l}</p></div></div>
  <div class="stats"><div><b>${Math.round(d.hp*m)}</b>Leben</div><div><b>${Math.round(d.dmg*m)}</b>Schaden</div><div><b>${vorne(id)?'Vorne':'Hinten'}</b>Platz</div></div>
  ${mitT()?`<div class="tb an" style="--c:${T(d.o).c}">${icon(d.o)}<b>${T(d.o).w}</b><span class="koepfe">${Object.keys(UNITS).filter(u=>UNITS[u].o===d.o).map(u=>uc(u,'data-z="1.75" data-y="1.78"')).join('')}</span></div>`:''}`
  +(duoOpen()?`<div class="duo">${uc(id+','+pa)}<p><b class="t" style="font-size:19px">${COMBOS[ck].n}</b><br>${COMBOS[ck].k}</p></div>`:'')
  +(o.mine?`<button id="sellb" style="background:#ff8a70">Verkaufen: ${sellValue(o.u)} Kohle</button>`:'')
  +(o.meta&&unitOpen(id)?(l>=MAXL?'<p>Höchste Stufe erreicht.</p>':`<button class="go" id="upb" ${canUp(id)?'':'disabled'}>Aufwerten ${c}/${UPC[l]} ${ki('karten',26)} ${UPT(l)} ${ki('taler',24)}</button>`):''));
  if(o.mine) $('sellb').onclick=()=>{ sell(G,G.players[0],o.u); closeSheet(); renderMatch(); saveMatch(); };
  if($('upb')) $('upb').onclick=()=>{ M.cards[id]-=UPC[l]; M.tal-=UPT(l); M.lv[id]=l+1; saveMeta(); unitInfo(id,{meta:1,lvl:l+1}); renderHome(); };
}
$('box').addEventListener('click',e=>{ const b=e.target.closest('[data-k]'); if(b) unitInfo(b.dataset.k,{meta:1,lvl:M.lv[b.dataset.k]||1}); });
function kombiSheet(){ sheet('<h2>Duos</h2>'+Object.values(COMBOS).map(c=>`<div class="duo">${uc(c.u.join(','))}<p><b class="t" style="font-size:20px">${c.n}</b><br>${c.k}</p></div>`).join('')); }
$('play').onclick=()=>{ const s=load('sohle7.v2.partie'); if(s){ resume(s); show('match'); } else begin(); };

/* ---------- Partie ---------- */
let G=null, phase='plan', B=null, speed=1, drag=null, fx=[], shake=0, acc=0, tNow=0, endT=0, merged={};
function begin(){
  const s=sohle(), e=M.ein, b=regel('boss')?[Math.random()*(s+1)|0,...(regel('boss2')?[s]:[])]:null; if(b&&b[1]===b[0]&&s) b[0]=(b[0]+s)%(s+1);
  G=newMatch({units:Object.keys(UNITS).filter(unitOpen),combos:duoOpen()?Object.keys(COMBOS):[],leader:M.lead,levels:{...M.lv},botLevel:e<3?1:1+s,skill:e<3?e*.1:.25+s*.12,easy:e<2?2-e*.5:e<4||!s?1:s<3?.5:0,bossL:b,faeh:regel('faeh'),trupps:regel('trupps')});
  G.sohle=s; G.ein=e; if(M.tut===2||(M.tut!==1&&!M.games)) G.tut=1; bg=null; next(); show('match');
}
function resume(s){ G=s; TR=G.trupps!==false; UID=Math.max(0,...G.players.flatMap(p=>p.units.map(u=>u.uid)))+1; phase='plan'; B=null; bg=null; fx=[]; }
function saveMatch(){ store('sohle7.v2.partie',phase==='plan'?G:load('sohle7.v2.partie')); }
function next(){ G.tipp=0; hand=null; startRound(G); lehrRunde(); phase='plan'; B=null; fx=[]; saveMatch(); if(G.bossP) auftritt(); }
const me=()=>G.players[0], foe=()=>foeOf(G,0);
const face=p=>p.boss?p.units[0].id+(p.wut?'_w':''):p.i?(p.bild||'bot'+p.i):chefBild(p.leader);
/* Was bringt mir diese Karte? Liefert Kurztext, Farbe und Gewicht */
function nutzen(id){ const p=me(), d=UNITS[id], own=p.units.filter(u=>u.id===id), tr=countTraits(onBoard(p)), n=tr[d.o]||0;
  const w=own.filter(u=>u.star===1).length; if(w){ let st=2; while(own.some(u=>u.star===st)) st++; return {t:'★'.repeat(Math.min(4,st))+' stärker!',c:'#ffc928',g:5+st}; }
  const k=G.combos.find(k=>COMBOS[k].u.includes(id)); if(k&&!own.length&&onBoard(p).some(u=>COMBOS[k].u.includes(u.id))) return {t:'Duo!',c:'#ff8ac0',g:4.5};
  if(!onBoard(p).some(u=>u.id===id)&&(n===1||n===2)) return {t:T(d.o).w+(n===1?' an!':' voll!'),c:T(d.o).c,g:n===2?5:4,trupp:d.o};
  if(!own.length&&onBoard(p).length&&!onBoard(p).some(u=>vorne(u.id))&&vorne(id)) return {t:'Fehlt vorne!',c:'#8fd8ff',g:4.2};
  if(!own.length&&onBoard(p).length>=2&&!onBoard(p).some(u=>!vorne(u.id))&&!vorne(id)) return {t:'Fehlt hinten!',c:'#8fd8ff',g:3.6};
  return {t:'',g:onBoard(p).length<teamSize(G.round)?2:own.length?1.5:0}; }
function renderTop(){ const f=phase==='plan'&&foe();
  $('top').innerHTML=G.players.map(p=>`<button class="pl ${p.i?'':'me'} ${f===p?'foe':''} ${p.hp<=0?'dead':''}" data-p="${p.i}" aria-label="${p.name}, ${p.hp} Leben">${uc(face(p),'data-z="1.75" data-y="1.78"')}${p.bild&&mitT()?`<span class="stil">${icon(p.fav)}</span>`:''}<b>${p.hp}</b><div class="hb"><i style="width:${p.hp}%"></i></div></button>`).join('')+'<button class="menu" aria-label="Menü">≡</button>'; paint($('top')); }
function truppLeiste(){ $('traits').style.display=mitT()?'':'none'; if(!mitT()) return; const p=me(), board=onBoard(p), tr=countTraits(board), alle=Object.keys(ORIGIN).filter(k=>G.units.some(u=>UNITS[u].o===k)), will=new Set(p.shop.filter(Boolean).filter(id=>p.kohle>=UNITS[id].cost).map(id=>nutzen(id).trupp).filter(Boolean));
  $('traits').style.gridTemplateColumns=`repeat(${alle.length},1fr)`;
  $('traits').innerHTML=alle.map(k=>{ const n=Math.min(3,tr[k]||0), t=tier(n); return `<button class="tb ${t?'an':''} ${will.has(k)?'will':''}" data-t="${k}" style="--c:${T(k).c}" aria-label="${T(k).w}: ${n} von 3">${icon(k)}<b>${T(k).w}</b><span class="pips">${[0,1,2].map(i=>`<i class="${i<n?'v':''}"></i>`).join('')}</span></button>`; }).join(''); }
function renderMatch(){ if(!G) return; const p=me(), board=onBoard(p), n=teamSize(G.round);
  renderTop(); bossChip(); $('panel').classList.toggle('fight',phase!=='plan'); $('kraft').classList.toggle('on',phase==='plan');
  truppLeiste(); const nz=p.shop.map(id=>id?nutzen(id):null), gut=nz.map((z,i)=>z&&p.kohle>=UNITS[p.shop[i]].cost?z.g:-1), best=Math.max(...gut)>=2?gut.indexOf(Math.max(...gut)):-1;
  $('shop').innerHTML=p.shop.map((id,i)=>{ if(!id) return '<div class="card sold"></div>'; const d=UNITS[id], z=nz[i];
    return `<button class="card ${p.kohle<d.cost?'poor':''} ${i===best&&z.t?'hot':''} ${i===best&&G.ein<2?'puls':''}" data-s="${i}" style="--c:${farbe(id)}" aria-label="${d.n}, ${was(id)}, ${d.cost} Kohle"><span class="co">${KOHLE}${d.cost}</span>${mitT()?`<span class="tr">${icon(d.o)}</span>`:''}${uc(id,'data-z=".98"')}${z.t?`<span class="tag" style="background:${z.c}">${z.t}</span>`:''}<span class="nm"><b>${short(id)}</b>${was(id)}</span></button>`; }).join('');
  $('kohle').textContent=p.kohle; $('roll').disabled=p.kohle<1&&!(p.frei>0); $('roll').querySelector('span').textContent=p.frei>0?'gratis':'1'; $('roll').querySelector('span').className=p.frei>0?'frei':''; $('voll').textContent=`${board.length}/${n}`;
  $('fight').classList.toggle('puls',best<0&&G.ein<2&&board.length>0); $('fight').disabled=!p.units.length; $('tipp').disabled=!!G.tipp||!p.units.length;
  paint($('shop')); if(phase==='plan') kraft(); const zu=(id,v)=>$(id).style.visibility=v?'hidden':''; zu('kraft',G.tut&&G.round<3); zu('tipp',G.tut&&G.round<5); zu('roll',G.tut&&G.round<4); requestAnimationFrame(lehre);
}
/* Kräftevergleich: Probekämpfe im Hintergrund, Balken zeigt sofort, ob der letzte Zug geholfen hat */
let kT=0, kAlt=null, kRunde=0;
const stufe=m=>m>.42?['Klar vorn','#6fcf4a']:m>.12?['Leicht vorn','#a9d84a']:m>-.12?['Gleich stark','#ffc928']:m>-.42?['Leicht hinten','#ff9a3a']:['Klar hinten','#ff5a4a'];
function kraft(){ const my=++kT, f=foe(), g=G; if(kRunde!==G.round){ kAlt=null; kRunde=G.round; }
  if(!onBoard(me()).length){ $('kbar').style.width='3%'; $('ktxt').textContent='Hol dir Kumpel!'; kAlt=-1; return; }
  let sum=0,n=0; const go=()=>{ if(my!==kT||G!==g||phase!=='plan') return; sum+=preview(G,me(),f,3); n++; if(n<7) return setTimeout(go,0);
    const m=sum/n, [t,c]=stufe(m); $('kbar').style.width=Math.max(3,Math.min(97,50+m*55))+'%'; $('kbar').style.background=c; $('ktxt').textContent=t;
    if(kAlt!==null&&Math.abs(m-kAlt)>.09){ const up=m>kAlt; const e=$('kpfeil'); e.textContent=up?'▲':'▼'; e.style.color=up?'#8ef06a':'#ff8a7a'; e.classList.remove('hopp'); void e.offsetWidth; e.classList.add('hopp'); } kAlt=m; }; setTimeout(go,30); }
/* Tipp: probiert Käufe, Tausch und Plätze durch und zeigt den besten Zug mit einer Hand */
$('tipp').onclick=()=>{ if(phase!=='plan'||G.tipp) return; const p=me(), f=foe(), mess=()=>preview(G,p,f,8), sich=()=>p.units.map(u=>({...u})), alt=sich(), basis=mess(), L=[], fremd=p.units;
  const probe=(fn,z)=>{ p.units=alt.map(u=>({...u})); fn(p.units); if(onBoard(p).length<=teamSize(G.round)) L.push({m:mess(),z}); };
  p.shop.forEach((id,i)=>{ if(id&&p.kohle>=UNITS[id].cost) probe(us=>{ const g=us.find(u=>u.id===id&&u.star===1&&u.b<0)||us.find(u=>u.id===id&&u.star===1); if(g) g.star++; else { const c=freeCell({units:us},id,G.combos), n={uid:-1,id,star:1,b:-1,c:c[0],r:c[1]}; if(us.filter(u=>u.b<0).length>=teamSize(G.round)){ const w=us.filter(u=>u.b<0).sort((a,b)=>power(a)-power(b))[0]; w.b=9; } us.push(n); } },{shop:i}); });
  const B0=alt.filter(u=>u.b<0), K=alt.filter(u=>u.b>=0); K.forEach(k=>{ B0.length<teamSize(G.round)?probe(us=>{ const u=us.find(x=>x.uid===k.uid), c=freeCell({units:us},u.id,G.combos); u.b=-1;u.c=c[0];u.r=c[1]; },{uid:k.uid,zu:freeCell(p,k.id,G.combos)}):B0.forEach(b=>probe(us=>{ const u=us.find(x=>x.uid===k.uid), v=us.find(x=>x.uid===b.uid); const q=u.b; u.b=-1;u.c=v.c;u.r=v.r;v.b=q; },{uid:k.uid,zu:[b.c,b.r]})); });
  B0.forEach(b=>{ for(let v=0;v<4;v++){ const c=Math.random()*5|0, rr=vorne(b.id)?(Math.random()*2|0):2+(Math.random()*2|0); if(!B0.some(x=>x.c===c&&x.r===rr)) probe(us=>{ const u=us.find(x=>x.uid===b.uid); u.c=c;u.r=rr; },{uid:b.uid,zu:[c,rr]}); } });
  p.units=fremd; const top=L.sort((a,b)=>b.m-a.m)[0]; if(!top||top.m<basis+.04){ toast('Steht schon gut!'); return; }
  G.tipp=1; hand={...top.z,t:0}; $('tipp').disabled=true; if(hand.shop!==undefined){ const e=$('shop').children[hand.shop]; e.classList.add('puls','hot'); hand=null; } };
let hand=null;
$('top').onclick=e=>{ if(e.target.closest('.menu')){ sheet(`<h2>Pause</h2>${G.mod!=='normal'?`<p><b>${MODS[G.mod].n}:</b> ${MODS[G.mod].d}</p>`:''}${duoOpen()?'<button id="mK">Duos ansehen</button>':''}<button id="mH">Zum Startbild (Partie bleibt gespeichert)</button><button id="mA" style="background:#ff8a70">Aufgeben</button>`);
    if($('mK')) $('mK').onclick=kombiSheet; $('mH').onclick=()=>{ if(phase!=='plan'){ resume(load('sohle7.v2.partie')); } show('home'); };
    $('mA').onclick=()=>{ sheet('<h2>Wirklich aufgeben?</h2><p>Das zählt als Platz '+G.players.filter(p=>p.hp>0).length+'.</p><button id="ja" style="background:#ff8a70">Ja, Feierabend</button>'); $('ja').onclick=()=>finish(G.players.filter(p=>p.hp>0).length); }; return; }
  const b=e.target.closest('[data-p]'); if(!b) return; const p=G.players[b.dataset.p]; const bo=onBoard(p), tr=countTraits(bo);
  sheet(`<div class="uh">${uc(face(p),'data-z=".98"')}<div><h2>${p.name}</h2>${p.bild&&mitT()?`<p class="wirk">Setzt auf ${T(p.fav).w}</p>`:''}<p>${p.hp>0?p.hp+' Leben':'Ausgeschieden'}, ${p.wins} Siege</p></div></div><div class="grid">${bo.map(u=>`<div class="uc">${uc(u.id,`data-st="${u.star}"`)}<center>${'★'.repeat(u.star)} ${short(u.id)}</center></div>`).join('')}</div><div class="rew">${Object.keys(tr).filter(k=>tier(tr[k])).map(k=>`<span class="tb an" style="--c:${T(k).c}">${icon(k)}<b>${T(k).w} ${T(k).z[tier(tr[k])]}</b></span>`).join('')}</div>`); };
$('traits').onclick=e=>{ const t=e.target.closest('[data-t]'); if(!t) return; const k=t.dataset.t, da=new Set(onBoard(me()).map(u=>u.id)), us=G.units.filter(u=>UNITS[u].o===k);
  sheet(`<div class="tb an" style="--c:${T(k).c};font-size:24px">${icon(k)}<b>${T(k).w} fürs ganze Team</b></div><div class="grid">${us.map(u=>`<div class="uc ${da.has(u)?'':'fehlt'}">${uc(u)}<center>${short(u)}</center></div>`).join('')}</div><div class="rew"><div><b>2</b>${T(k).w} ${T(k).z[1]}</div><div><b>3</b>${T(k).w} ${T(k).z[2]}</div></div>`); };
$('shop').onclick=e=>{ const b=e.target.closest('[data-s]'); if(!b||phase!=='plan') return; const r=buy(G,me(),+b.dataset.s); if(r.err) return toast(r.err); hand=null; r.merges.forEach(mergeFx); if(!r.merges.length&&r.u.b<0){ const q=unitPos(r.u); fx.push({k:'burst',x:q.x,y:q.y-10,t:0,T:.4,c:'#fff',n:8}); merged[r.u.uid]=tNow; } renderMatch(); saveMatch(); };
$('roll').onclick=()=>{ if(reroll(G,me())){ renderMatch(); saveMatch(); } };
function mergeFx(u){ const q=unitPos(u); fx.push({k:'burst',x:q.x,y:q.y-q.h*.4,t:0,T:.6,c:'#ffd23a',n:14},{k:'txt',s:'★'.repeat(u.star),x:q.x,y:q.y-q.h,t:0,T:1.1,c:'#ffd23a',z:26}); merged[u.uid]=tNow; }
let toastT; function toast(s){ const b=$('banner'); b.innerHTML=`<p class="t st">${s}</p>`; b.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>b.classList.remove('on'),1100); }
function banner(h,p,ms,then,bild){ const b=$('banner'); clearTimeout(toastT); b.innerHTML=(bild?uc(bild,'data-z=".96"'):'')+`<h2 class="st">${h}</h2><p class="t st">${p}</p>`; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); if(bild) paint(b); toastT=setTimeout(()=>{ b.classList.remove('on'); then&&then(); },ms); }
$('fight').onclick=()=>{ if(phase!=='plan') return; const p=me(), n=teamSize(G.round);
  while(onBoard(p).length<n&&onBench(p).length){ const u=onBench(p).sort((a,b)=>power(b)-power(a))[0], f=freeCell(p,u.id,G.combos); u.b=-1; u.c=f[0]; u.r=f[1]; }
  if(!onBoard(p).length) return toast('Kauf erst einen Kumpel');
  saveMatch(); phase='fight'; drag=null; hand=null; if(G.tut&&G.round===1) setTimeout(()=>phase==='fight'&&hinweis('kampf','Blau sind deine Leute. Lehn dich zurück und schau zu!',null,{ms:3500,y:.58}),900); hinweisWeg(); B=new Battle(G,p,foe()); B.foe=foe(); acc=0; endT=0; fx=[]; renderMatch();
  for(const[c,u]of[['fme',face(p)],['ffoe',face(B.foe)]]){ $(c).dataset.u=u; $(c).dataset.z='1.5'; $(c).dataset.y='1.5'; } $('foen').textContent=B.foe.name.replace(/^(Der|Die) /,''); paint($('panel')); $('vskb').innerHTML=truppText(p); const neuD=(typeof DUOBILDER==='undefined'||CALM?[]:B.teams[0].combos.map(x=>x.k).filter(k=>DUOBILDER.includes(k)&&!(G.duoDa||[]).includes(k))).slice(0,2); if(neuD.length){ G.duoDa=[...(G.duoDa||[]),...neuD]; saveDuo(neuD); duoSzene([...neuD]); } else banner('Glück auf!','',700); };
function saveDuo(n){ const s=load('sohle7.v2.partie'); if(s){ s.duoDa=[...(s.duoDa||[]),...n]; store('sohle7.v2.partie',s); } }
/* Zündet ein Duo zum ersten Mal in der Partie, gibt es ein großes Bild. Der Kampf wartet so lange, Antippen überspringt. */
let halt=0; function duoSzene(L){ const k=L.shift(); if(!k||phase!=='fight'){ halt=0; return; } halt=1; const d=document.createElement('div'); d.className='duoszene'; d.innerHTML=`<div style="background-image:url(bilder/duo_${k}.webp)"><b class="st">${COMBOS[k].n}!</b><span class="st">${COMBOS[k].k}</span></div>`; let fertig=0; const weg=()=>{ if(fertig) return; fertig=1; d.remove(); duoSzene(L); }; d.onclick=weg; $('app').append(d); setTimeout(weg,1700); }
$('speed').onclick=()=>{ speed=speed===1?2:1; $('speed').textContent=speed+'×'; };
const truppText=p=>{ if(!mitT()) return ''; const tr=countTraits(onBoard(p)); return Object.keys(tr).filter(k=>tier(tr[k])).map(k=>`<span class="tb an" style="--c:${T(k).c}">${icon(k)}<b>${T(k).w} ${T(k).z[tier(tr[k])]}</b></span>`).join('')||'<span>Noch kein Trupp aktiv</span>'; };
function afterBattle(){
  phase='done'; if(G.bossP) return nachBoss(); const won=B.win===0, left=B.left, [pair]=G.pairs.filter(q=>q[0]===0||(q[1]===0&&!q[2])), gh=!!(pair[2]&&pair[0]===0);
  for(const q of G.pairs) if(q!==pair) applyResult(G,q[0],q[1],q[2],new Battle(G,G.players[q[0]],G.players[q[1]]).run());
  applyResult(G,0,B.foe.i,gh,B); const riv=B.foe, out=closeRound(G).filter(p=>p.i), p=me(); renderTop();
  const o=out.length?`<br>${out.map(x=>x.name).join(' und ')} ${out.length>1?'sind':'ist'} raus`:'';
  banner(won?rnd(['Gewonnen!','Sauber, Kumpel!','Läuft bei dir!']):rnd(['Verloren!','Au Backe!','Dat war nix!']),(won?held():`${p.lastDmg} Leben weg`)+o,1900,()=>{ if(p.place) finish(p.place); else { next(); renderMatch(); } },riv.bild?riv.bild+(won&&IMG[riv.bild+'_v']?'_v':''):'');
}
function held(){ const u=B.u.filter(u=>!u.team).sort((a,b)=>(B.dmgBy[b.src.uid]||0)-(B.dmgBy[a.src.uid]||0))[0]; return u?`Bester Mann: ${short(u.id)}`.replace(/Bester Mann: (Oma Erna|Waschfrau|Grubenpferd)/,'Am stärksten: $1'):''; }
/* ---------- Einführung ----------
   Lernen beim Spielen: In der ersten Partie zeigt Krause immer nur den nächsten Handgriff. Nichts wird gesperrt,
   wer einfach weiterspielt, ist sofort beim nächsten Schritt. Spätere Neuerungen bekommen einmalig einen Hinweis. */
let hinT=0, hinK='', hinWarte=0;
function lehrRunde(){ if(!G.tut) return; const p=me(), f=foe(), R=G.round, eins=p.units.find(u=>u.star===1);
  if(R===1) p.shop=['hauer','tauben','wirt']; if(R===2) p.shop=[eins?eins.id:'hauer','pferd','wasch'];
  if(R<=3&&f&&!f.boss){ const b=onBoard(f); b.forEach(u=>u.star=1); f.units=b.slice(0,R); }
  if(R===3){ const u=onBoard(p).filter(u=>vorne(u.id)&&u.r<2).sort((a,b)=>power(b)-power(a))[0], frei=[1,2,3,0,4].find(c=>!p.units.some(x=>x.b<0&&x.c===c&&x.r===3)); if(u&&frei!==undefined){ u.r=3; u.c=frei; G.tutZieh=u.uid; } }
  if(R===5){ G.tut=0; M.tut=1; saveMeta(); } }
function hinweis(k,text,ziel,o={}){ const e=$('hinweis'), neu=hinK!==k; hinK=k; clearTimeout(hinT);
  if(neu) e.innerHTML=`<div class="blase">${uc(chefBild('krause'),'data-z="1.75" data-y="1.78"')}<p>${text}</p>${o.knopf||''}</div>${ziel?`<span class="zeig ${o.zu?'zieh':''}">${HAND}</span>`:''}`;
  e.className='on'+(neu?' neu':''); paint(e); const A=$('app').getBoundingClientRect(), bl=e.querySelector('.blase'), z=e.querySelector('.zeig'); let y=A.height*.36;
  if(ziel){ z.style.left=ziel.x-A.left+'px'; z.style.top=ziel.y-A.top+'px'; if(o.zu){ z.style.setProperty('--dx',o.zu.x-ziel.x+'px'); z.style.setProperty('--dy',o.zu.y-ziel.y+'px'); }
    const oben=ziel.oben-A.top, unten=(ziel.unten??ziel.y+60)-A.top; const knapp=ziel.y-A.top+56>A.height; z.classList.toggle('runter',knapp); if(knapp) z.style.top=oben-58+'px'; y=oben-bl.offsetHeight-(knapp?72:14); if(y<70) y=unten+18; if(o.zu) y=112; }
  if(o.y) y=A.height*o.y;
  bl.style.top=Math.max(64,Math.min(A.height-bl.offsetHeight-10,y))+'px'; if(o.ms) hinT=setTimeout(()=>{ hinK=''; $('hinweis').className=''; },o.ms); }
const HAND='<svg viewBox="0 0 48 56"><path d="M17 4c3 0 5 2 5 5v14l14 3c5 1 7 4 6 9l-2 11c-1 5-4 8-9 8H21c-4 0-6-1-8-4L4 36c-2-3 1-7 5-5l3 3V9c0-3 2-5 5-5z" fill="#fff" stroke="#2b1512" stroke-width="4" stroke-linejoin="round"/></svg>';
function hinweisWeg(){ hinK=''; clearTimeout(hinT); $('hinweis').className=''; }
const ortEl=e=>{ const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height*.62,oben:r.top,unten:r.bottom}; };
const ortFeld=(x,y,h=0)=>{ const r=cv.getBoundingClientRect(); return {x:r.left+x,y:r.top+y,oben:r.top+y-h,unten:r.top+y+50}; };
const ortU=u=>{ const q=unitPos(u); return ortFeld(q.x,q.y-q.h*.35,q.h); };
function lehre(){ if(!G||phase!=='plan'||!$('match').classList.contains('on')||$('sheet').classList.contains('on')||document.querySelector('.auftritt')) return hinweisWeg(); if(drag&&drag.on) return;
  const p=me(), b=onBoard(p), n=teamSize(G.round), R=G.round, karte=i=>{ const o=ortEl($('shop').children[i]); o.y=o.oben+(o.unten-o.oben)*.34; return o; }, kann=i=>p.shop[i]&&UNITS[p.shop[i]].cost<=p.kohle, T1=M.tipps||{};
  const einmal=(k,...a)=>{ if(T1[k]) return false; M.tipps={...M.tipps,[k]:1}; saveMeta(); hinweis('e'+k,a[0],a[1],{ms:7000,...a[2]}); return true; };
  if(G.tut){
    if(!G.tutS) return hinweis('start','Glück auf, ich bin Krause! Vier Trupps wollen das Flöz. Wer am Ende übrig bleibt, gewinnt.',null,{knopf:'<div class="two"><button data-tut="weg">Kenn ich schon</button><button class="go" data-tut="los">Zeig mal!</button></div>'});
    if(R===1){ if(b.length<n){ const i=[0,1,2].find(i=>kann(i)&&!p.units.some(u=>u.id===p.shop[i])); if(i!==undefined) return hinweis('r1'+b.length,b.length?'Und noch einen dazu! Jeder kostet Kohle.':`Tipp auf den ${short(p.shop[i])}. Dann kämpft er für dich.`,karte(i)); }
      if(b.length) return hinweis('r1k','Euer Trupp steht! Kämpfen tun sie ganz von allein.',ortEl($('fight'))); }
    if(R===2){ const i=[0,1,2].find(i=>kann(i)&&p.units.some(u=>u.id===p.shop[i]&&u.star===1)); if(i!==undefined) return hinweis('r2p',`Den ${short(p.shop[i])} hast du schon. Hol ihn nochmal: Aus zwei gleichen wird ein stärkerer!`,karte(i));
      if(b.length<n){ const j=[0,1,2].find(kann); if(j!==undefined) return hinweis('r2n','Jetzt ist Platz für einen mehr. Such dir einen aus!',karte(j)); } }
    if(R===3&&G.tutZieh){ const u=p.units.find(u=>u.uid===G.tutZieh); if(u&&u.b<0&&u.r>=2){ const c=[2,1,3,0,4].find(c=>!p.units.some(x=>x.b<0&&x.c===c&&x.r===0)), q=geo.p(c,4); return hinweis('r3z','Wer viel aushält, gehört nach vorn. Zieh deinen Kumpel dorthin!',ortU(u),{zu:ortFeld(q[0],q[1])}); }
      G.tutZieh=0; const k=$('kraft').getBoundingClientRect(); return hinweis('r3b','Gut so! Der Balken zeigt dir, wer gerade stärker ist.',{x:k.left+k.width/2,y:k.top+24,oben:k.top,unten:k.bottom+30},{ms:6000}); }
    if(R===4&&!G.tutW&&p.kohle>=1&&!$('roll').disabled){ G.tutW=1; return hinweis('r4','Nichts Gutes dabei? Für 1 Kohle kommen neue Leute.',ortEl($('roll')),{ms:7000}); } }
  if(p.lastDmg>0&&p.won===false&&einmal('leben','Verloren kostet Leben. Bei 0 ist Schluss, also nächste Runde besser machen!',ortEl($('top').children[0]))) return;
  if(!G.tut&&R<=3||G.bossP){
    if(mitF()&&R===1&&einmal('faeh','Neu: Hier steht, was er kann. Im Kampf macht er das von allein.',ortEl($('shop').children[[0,1,2].find(i=>p.shop[i])||0].querySelector('.nm')))) return;
    if(G.bossP){ const u=BOSSE[G.boss].g(b)[0]; if(u&&einmal('boss','Wer ein rotes ! hat, den trifft der Boss. Stell ihn woanders hin!',ortU(u))) return; }
    if(mitT()&&b.length>1&&einmal('trupp','Neu: Hast du zwei verschiedene mit gleicher Farbe, wird das ganze Team stärker.',ortEl($('traits')))) return;
    if(G.combos.length){ const i=p.shop.findIndex(id=>id&&nutzen(id).t==='Duo!'); if(i>=0&&einmal('duo','Neu: Die zwei sind ein Duo. Stell sie direkt nebeneinander!',karte(i))) return; } }
  if(b.length>=n&&p.units.some(u=>u.b>=0)&&R>1&&!(G.tut&&R<4)&&einmal('bank','Das ist deine Reserve. Zieh sie aufs Feld, um zu tauschen.',ortU(p.units.find(u=>u.b>=0)))) return;
  if(!hinK.startsWith('e')&&hinK!=='r3b'&&hinK!=='r4') hinweisWeg(); }
$('hinweis').onclick=e=>{ const b=e.target.closest('[data-tut]'); if(!b) return; if(b.dataset.tut==='weg'){ G.tut=0; M.tut=1; saveMeta(); } else G.tutS=1; hinweisWeg(); renderMatch(); saveMatch(); };
/* ---------- Boss ---------- */
function bossChip(){ const n=bossIn(G), e=$('bossc'), an=phase==='plan'&&(G.bossP||n>0); e.classList.toggle('on',!!an); if(!an) return; const b=BOSSE[G.boss]; e.classList.toggle('jetzt',!!G.bossP); e.innerHTML=uc(b.id,'data-z="1.35" data-y="1.4"')+`<span>${G.bossP?b.t:n===1?'Nächste Runde':'In '+n+' Runden'}</span>`; e.setAttribute('aria-label',b.n+', '+e.innerText); paint(e); }
$('bossc').onclick=()=>bossInfo(G.boss);
function bossInfo(i){ const b=BOSSE[i]; sheet(`<div class="uh gross">${uc(b.id,'data-z=".98"')}<div><h2>${b.n}</h2><p>${SOHLEN[i].n}, ${SOHLEN[i].s}</p></div></div><p class="wirk">${b.w}.</p><p>${b.t}</p>`); }
function auftritt(){ const b=BOSSE[G.boss], d=document.createElement('div'); d.className='auftritt'; d.style.backgroundImage=`linear-gradient(rgba(20,6,4,0) 45%,rgba(20,6,4,.92) 78%),url(bilder/szene_${b.id.slice(1)}.webp)`; d.innerHTML=`<div><b class="st">${b.n}</b><span class="st">${G.bossP.wut?'Diesmal richtig wütend!':b.w}</span><button class="go">Auf geht’s!</button></div>`; d.onclick=()=>{ d.remove(); lehre(); }; $('app').append(d); }
function nachBoss(){ const p=me(), won=bossErgebnis(G,p,B), b=BOSSE[G.boss]; for(const q of G.players) if(q.bot&&q.hp>0) bossErgebnis(G,q,new Battle(G,q,G.bossP).run());
  const erst=won&&!(M.boss||{})[G.boss]; if(erst){ M.boss={...M.boss,[G.boss]:1}; M.tal+=150; saveMeta(); }
  const out=closeRound(G).filter(q=>q.i); renderTop(); const o=out.length?`<br>${out.map(x=>x.name).join(' und ')} ${out.length>1?'sind':'ist'} raus`:'';
  const weiter=()=>{ if(p.place) finish(p.place); else { next(); renderMatch(); } };
  if(won){ shake=14; fx.push({k:'burst',x:W/2,y:H*.25,t:0,T:1,c:'#ffd23a',n:40}); }
  banner(won?'Boss besiegt!':'Zu stark!',(won?b.n+' liegt flach':`${p.lastDmg} Leben weg`)+o,1700,()=>{ if(!won||p.place) return weiter(); const L=beute(G,p);
    sheet(`<h2>Nimm dir was!</h2>${erst?`<div class="new row">${ki('taler',44)}<h3>Erster Sieg: +150 Lohntaler</h3></div>`:''}<div class="beute">${L.map((x,i)=>`<button data-b="${i}">${x.k==='kohle'?ki('kohle',72):x.k==='taler'?ki('taler',72):x.k==='leben'?'<span class="herz">♥</span>':uc(x.id,`data-z=".98" data-st="${x.star}"`)}<b>${x.k==='kohle'?'+'+x.n+' Kohle':x.k==='taler'?'+'+x.n+' Lohntaler':x.k==='leben'?'+'+x.n+' Leben':'★'.repeat(x.star)+' '+short(x.id)}</b><small>${x.k==='kumpel'?'Neu im Team':x.k==='stern'?'Wird stärker':x.k==='taler'?'Für später':x.k==='kohle'?'Zum Ausgeben':'Für dich'}</small></button>`).join('')}</div>`,true);
    $('box').querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>{ const x=L[+e.dataset.b]; if(x.k==='taler'){ M.tal+=x.n; saveMeta(); } nimmBeute(G,p,x); closeSheet(); weiter(); }); }); }
function film(s){ const d=document.createElement('div'); d.className='film'; d.innerHTML=`<video muted playsinline></video><div><b class="st">${SOHLEN[s].n}</b><span class="st">${SOHLEN[s].s}</span></div>`; const v=d.firstChild; let url; const weg=()=>{ d.remove(); url&&URL.revokeObjectURL(url); };
  fetch('film/fahrt.mp4').then(r=>r.ok?r.blob():Promise.reject()).then(b=>{ url=URL.createObjectURL(b); v.src=url; return v.play(); }).then(()=>d.classList.add('los')).catch(weg); d.onclick=weg; v.onended=weg; $('app').append(d); setTimeout(()=>{ if(!d.classList.contains('los')) weg(); },4000); }
function finish(place){
  store('sohle7.v2.partie',null); const old=M.max, d=[30,15,-5,-12][place-1]; M.tro=Math.max(0,M.tro+d); M.max=Math.max(M.max,M.tro); M.games++; if(place===1) M.wins++;
  const tal=[60,40,25,15][place-1], got=giveCards([14,10,7,5][place-1]); M.tal+=tal; const news=PATH.filter(p=>p.t>old&&p.t<=M.max); for(const n of news){ if(n.tal) M.tal+=n.tal; if(n.ka){ const g=giveCards(n.ka); for(const k in g) got[k]=(got[k]||0)+g[k]; } }
  M.ein=Math.min(9,M.ein+1); M.tut=1; hinweisWeg();
  saveMeta(); const neueSohle=news.filter(n=>n.s!==undefined).pop(); if(neueSohle) film(neueSohle.s); const p=me(), top=[...onBoard(p)].sort((a,b)=>power(b)-power(a)).slice(0,3);
  sheet(`<h2>${['Platz 1! Dein Flöz!','Platz 2, stark!','Platz 3','Platz 4'][place-1]}</h2><p>${G.round} ${G.round===1?'Runde':'Runden'}, ${p.wins} ${p.wins===1?'Kampf':'Kämpfe'} gewonnen. ${['Der Rest kann Kohle schippen.','Knapp an der Krone vorbei.','Da ist noch Luft nach oben. Beziehungsweise nach unten.','Mund abputzen, neu einfahren.'][place-1]}</p>
  <div class="grid">${top.map(u=>`<div class="uc">${uc(u.id,`data-st="${u.star}"`)}<center>${'★'.repeat(u.star)} ${short(u.id)}</center></div>`).join('')}</div>
  <div class="rew"><div><b>${d>0?'+':''}${d}</b>${ki('pokal',30)}</div><div><b>+${tal}</b>${ki('taler',30)}</div><div><b>+${Object.values(got).reduce((a,b)=>a+b,0)}</b>${ki('karten',30)}</div></div>${news.map(n=>n.s!==undefined?`<div class="new neuh">${uc(NEUES[n.s].u,'data-z=".98"')}<h3>Neu: ${NEUES[n.s].n}</h3><p>${NEUES[n.s].d}</p></div>`:`<div class="new row">${pathBild(n,64)}<div><h3>Neu: ${pathName(n)}</h3><p>${n.u?(regel('faeh')?UNITS[n.u].w:ROLLE[UNITS[n.u].r]):n.l?LEADERS[n.l].d:pathSub(n)}</p></div></div>`).join('')}
  <div class="two"><button id="eH">Startbild</button><button class="go" id="eN">Nochmal</button></div>`,true);
  G=null; phase='plan'; B=null; $('eH').onclick=()=>show('home'); $('eN').onclick=()=>{ begin(); };
}

/* ---------- Spielfeld ---------- */
const cv=$('cv'); let W=0,H=0,geo=null,bg=null;
function resize(){ W=$('stage').clientWidth; H=$('stage').clientHeight; if(!W) return; bg=null;
  const bh=Math.min(66,H*.15), top=66, bot=H-bh-20, cw=(W-26)/5.4;
  geo={bench:H-bh, bh, cw, p(c,r){ const t=(r+.62)/8.24; return [W/2+(c-2)*cw*(.86+.14*t), top+(bot-top)*(.88*t+.12*t*t)]; }, sc:r=>.86+.14*(r+.62)/8.24,
    slot:i=>[W/2+(i-2)*Math.min(cw,76),H-bh/2-5,Math.min(cw,76)-8,bh-4]}; geo.uh=Math.min((bot-top)/8.24*1.75,cw*1.2); }
new ResizeObserver(()=>{ if($('match').classList.contains('on')) resize(); }).observe($('stage'));
function unitPos(u,isFoe){ if(u.b>=0){ const s=geo.slot(u.b); return {x:s[0],y:s[1]+s[3]/2-7,h:Math.min(geo.uh,geo.bh*.98)}; } const r=isFoe?3-u.r:4+u.r, c=isFoe?4-u.c:u.c,[x,y]=geo.p(c,r); return {x,y:y+geo.uh*.2,h:geo.uh*geo.sc(r)}; }
function cellAt(x,y){ for(let i=0;i<5;i++){ const s=geo.slot(i); if(Math.abs(x-s[0])<s[2]/2+4&&y>geo.bench-8) return {b:i}; } let best=null,bd=1e9; for(let r=0;r<4;r++) for(let c=0;c<5;c++){ const p=geo.p(c,4+r), d=Math.hypot(p[0]-x,(p[1]-y)*1.5); if(d<bd){bd=d;best={c,r};} } return bd<geo.cw*1.1?best:null; }
const xy=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
cv.addEventListener('pointerdown',e=>{ if(phase!=='plan'||!G) return; const[x,y]=xy(e); let hit=null,bd=geo.uh*.62; const t=(us,f)=>us.forEach(u=>{ const p=unitPos(u,f), d=Math.hypot(p.x-x,p.y-p.h*.42-y); if(d<bd){bd=d;hit={u,f};} }); t(me().units,false); t(onBoard(foe()),true);
  if(hit){ drag={...hit,x,y,sx:x,sy:y,on:false}; try{cv.setPointerCapture(e.pointerId)}catch(_){} } });
cv.addEventListener('pointermove',e=>{ if(!drag) return; [drag.x,drag.y]=xy(e); if(!drag.f&&!drag.on&&Math.hypot(drag.x-drag.sx,drag.y-drag.sy)>8){ drag.on=true; $('sellz').textContent=`Verkaufen: ${sellValue(drag.u)} Kohle`; $('sellz').classList.add('on'); } if(drag.on) $('sellz').classList.toggle('hot',drag.y>H+6); });
const drop=e=>{ if(!drag) return; const d=drag; drag=null; $('sellz').classList.remove('on','hot'); if(phase!=='plan'||e.type==='pointercancel') return; const p=me();
  if(!d.on){ if(d.f&&G.bossP) return bossInfo(G.boss); unitInfo(d.u.id,{u:d.u,mine:!d.f,lvl:lvlOf(G,d.f?foe():p,d.u.id)}); return; }
  if(d.y>H+6){ sell(G,p,d.u); } else { const t=cellAt(d.x,d.y-(d.y<geo.bench?-geo.uh*.1:0)); if(t){ const u=d.u, o=p.units.find(v=>v!==u&&(t.b!==undefined?v.b===t.b:v.b<0&&v.c===t.c&&v.r===t.r)), old={b:u.b,c:u.c,r:u.r};
      if(t.b===undefined&&old.b>=0&&!o&&onBoard(p).length>=teamSize(G.round)) toast(`Nur ${teamSize(G.round)} dürfen aufs Feld`); else { if(o) Object.assign(o,old); Object.assign(u,t.b!==undefined?{b:t.b}:{b:-1,c:t.c,r:t.r}); } } }
  renderMatch(); saveMatch(); };
cv.addEventListener('pointerup',drop); cv.addEventListener('pointercancel',drop);

function txt(c,s,x,y,z,col,a=1){ c.globalAlpha=a; c.font=`${z}px "Lilita One",sans-serif`; c.textAlign='center'; c.lineJoin='round'; c.lineWidth=z*.28; c.strokeStyle=OUT; c.strokeText(s,x,y); c.fillStyle=col; c.fillText(s,x,y); c.globalAlpha=1; }
function ringBase(c,x,y,h,team,sel,farbe){ if(farbe){ c.beginPath(); c.ellipse(x,y,h*.4,h*.16,0,0,7); c.fillStyle=farbe; c.fill(); } c.beginPath(); c.ellipse(x,y,h*.36,h*.14,0,0,7); c.fillStyle='rgba(20,8,6,.35)'; c.fill(); c.lineWidth=2.6; c.strokeStyle=sel?'#fff':team?'#ff4d3d':'#35c3f2'; c.stroke(); }
function stars(c,x,y,n,r){ for(let i=0;i<n;i++) star5(c,x+(i-(n-1)/2)*r*2.1,y,r,n>=4?'#ff7be0':n===3?'#ffd23a':'#ffe9a0'); }
function link(c,a,b,name,t){ const x=(a.x+b.x)/2,y=(a.y+b.y)/2; c.lineCap='round'; for(const[w,s]of[[13,'rgba(43,21,18,.8)'],[8,'#ffc928'],[3,'#fff6c8']]){ c.lineWidth=w; c.strokeStyle=s; c.setLineDash(w===3?[7,9]:[]); c.lineDashOffset=-t*26; c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.stroke(); } c.setLineDash([]); return ()=>txt(c,name,x,y+15,15,'#ffc928'); }
function draw(dt){
  if(!geo||!G) return; if(cv.width!==Math.round(W*DPR)||cv.height!==Math.round(H*DPR)){ cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR); }
  if(!bg){ bg=document.createElement('canvas'); bg.width=W*DPR; bg.height=H*DPR; const q=bg.getContext('2d'); q.scale(DPR,DPR); drawArena(q,W,H,geo,SOHLEN[G.sohle||0],BG[G.sohle||0]); }
  const c=cv.getContext('2d'); c.setTransform(DPR,0,0,DPR,0,0); c.drawImage(bg,0,0,W,H); if(shake>0&&!CALM){ c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake); shake=Math.max(0,shake-dt*22); }
  const list=[], over=[], t=tNow;
  if(phase==='plan'){ const p=me(), f=foe();
    if(f.boss){ const b=BOSSE[G.boss], bo=onBoard(p), pu=.5+.5*Math.sin(t*5); if(b.z) for(let r=0;r<4;r++) for(let k=0;k<5;k++) if(b.z(k,r,bo)){ const q=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([a,d])=>geo.p(k+a,4+r+d)); c.beginPath(); q.forEach(z=>c.lineTo(z[0],z[1])); c.closePath(); c.fillStyle=`rgba(255,50,20,${.26+.16*pu})`; c.fill(); }
      const wo=drag&&drag.on&&!drag.f?cellAt(drag.x,drag.y+(drag.y<geo.bench?geo.uh*.1:0)):null; for(const u of b.g(bo)) if(!(wo&&u===drag.u)){ const q=unitPos(u); c.beginPath(); c.ellipse(q.x,q.y,q.h*.42,q.h*.18,0,0,7); c.fillStyle=`rgba(255,50,20,${.4+.3*pu})`; c.fill(); over.push(()=>{ const y=q.y-q.h*1.22-pu*4; c.beginPath(); c.arc(q.x,y,11,0,7); c.fillStyle='#ff3a1e'; c.fill(); c.lineWidth=3; c.strokeStyle=OUT; c.stroke(); txt(c,'!',q.x,y+6,17,'#fff'); }); } }
    if(drag&&drag.on){ const a=cellAt(drag.x,drag.y+(drag.y<geo.bench?geo.uh*.1:0)), vo=vorne(drag.u.id); over.push(()=>{ const[zx,zy]=geo.p(2,vo?4.5:6.5); txt(c,vo?'Vorne':'Hinten',zx,zy+8,26,'#8ef06a',.85); }); for(let r=0;r<4;r++) for(let k=0;k<5;k++){ const[x,y]=geo.p(k,4+r), hot=a&&a.c===k&&a.r===r; c.beginPath(); c.ellipse(x,y,geo.cw*(hot?.44:.3),geo.cw*(hot?.2:.13),0,0,7); const gut=vo===(r<2); c.fillStyle=hot?'rgba(255,255,255,.8)':gut?'rgba(110,235,90,.55)':'rgba(255,255,255,.16)'; c.fill(); } }
    for(const[us,isF,al]of[[onBoard(p),false],[onBoard(f),true]]) for(const k of activeCombos(us,G.combos)) if(!(drag&&drag.on&&(k.a===drag.u||k.b===drag.u))) over.push(link(c,unitPos(k.a,isF),unitPos(k.b,isF),COMBOS[k.k].n,t));
    if(!drag) for(const k of G.combos){ const q=COMBOS[k].u, bo=onBoard(p), a=bo.find(u=>u.id===q[0]), b=bo.find(u=>u.id===q[1]); if(a&&b&&!activeCombos(bo,[k]).length){ const A=unitPos(a),Z=unitPos(b), w=Math.sin(t*4)*4; c.setLineDash([5,9]); c.lineDashOffset=-t*20; c.lineWidth=4; c.lineCap='round'; c.strokeStyle='#ff8ac0'; c.beginPath(); c.moveTo(A.x,A.y); c.lineTo(Z.x,Z.y); c.stroke(); c.setLineDash([]); over.push(()=>herz(c,(A.x+Z.x)/2,(A.y+Z.y)/2-6,9+w*.4,'#ff8ac0')); } }
    if(hand){ hand.t+=dt; const u=p.units.find(x=>x.uid===hand.uid); if(!u) hand=null; else { const A=unitPos(u), z=geo.p(hand.zu[0],4+hand.zu[1]), k=Math.min(1,Math.max(0,(hand.t%1.8-.3)/.9)), e=k*k*(3-2*k); over.push(()=>{ c.globalAlpha=.55; drawUnit(c,u.id,A.x+(z[0]-A.x)*e,A.y+(z[1]+geo.uh*.2-A.y)*e,A.h,{t}); c.globalAlpha=1; zeige(c,A.x+(z[0]-A.x)*e+8,A.y+(z[1]+geo.uh*.2-A.y)*e-A.h*.35); }); } }
    for(const[us,isF]of[[p.units,false],[onBoard(f),true]]) for(const u of us){ let q=unitPos(u,isF); const bs=isF&&f.boss; if(bs) q.h*=BOSSG; const dr=drag&&drag.on&&drag.u===u; if(dr) q={x:drag.x,y:drag.y+q.h*.35,h:q.h*1.18}; const pop=merged[u.uid]?Math.max(0,.4-(t-merged[u.uid])):0;
      list.push({y:dr?1e4:q.y,f:()=>{ if(u.b<0||dr) ringBase(c,q.x,q.y,q.h,isF,dr,bs?'#ff4a2e':farbe(u.id)); drawUnit(c,bs?face(f):u.id,q.x,q.y,q.h*(1+pop),{t:t+u.uid,face:isF?-1:1,star:u.star}); if(u.star>1) stars(c,q.x,q.y+5,u.star,5.5); }}); }
  } else if(B){
    const step=1/30; if(!B.over){ if(!halt) acc+=dt*speed; while(acc>=step&&!B.over){ B.step(step); acc-=step; events(); } if(B.over) endT=t+.9; } else if(phase==='fight'&&t>endT) afterBattle();
    const k=B.over?1:acc/step, P=(x,y)=>{ const[a,b]=geo.p(x,y); return [a,b+geo.uh*.2]; };
    for(const cl of B.clouds){ const[x,y]=P(cl.x,cl.y), a=Math.min(1,cl.t)*.55; if(IMG.fx_gas) for(let i=0;i<5;i++){ const an=i*1.26+t*.35, q=geo.cw*cl.r; fxBild(c,'gas',x+Math.cos(an)*q*.5*(i?1:0),y+Math.sin(an)*q*.3*(i?1:0)-10,q*1.25,{a:a*1.35,sy:.72,rot:Math.sin(t*.8+i)*.15}); } else for(let i=0;i<9;i++){ const an=i*.7+t*.5, r=geo.cw*cl.r*(.25+.5*((i*37%10)/10)); c.beginPath(); c.ellipse(x+Math.cos(an)*r,y+Math.sin(an)*r*.55-8,geo.cw*.42,geo.cw*.26,0,0,7); c.fillStyle=`rgba(${cl.boom?'214,226,90':'150,190,110'},${a*.55})`; c.fill(); } }
    let hs=[0,0], mx=[0,0];
    for(const u of B.u){ mx[u.team]+=u.max; hs[u.team]+=Math.max(0,u.hp); if(!u.alive) continue; const[x,y]=P(u.px+(u.x-u.px)*k,u.py+(u.y-u.py)*k), h=geo.uh*geo.sc(u.y)*(u.boss?BOSSG:1), id=u.boss?u.id+(u.wut?'_w':''):u.id;
      list.push({y,f:()=>{ ringBase(c,x,y,h,u.team); if(u.haste){ c.beginPath(); c.ellipse(x,y,h*.42,h*.17,0,0,7); c.lineWidth=2; c.strokeStyle='#d79bff'; c.stroke(); }
        if(u.castT>0){ const g=c.createRadialGradient(x,y-h*.4,2,x,y-h*.4,h*.7); g.addColorStop(0,'rgba(255,240,140,.8)'); g.addColorStop(1,'rgba(255,240,140,0)'); c.fillStyle=g; c.fillRect(x-h,y-h*1.2,h*2,h*1.6); }
        drawUnit(c,id,x+(u.hit?Math.sin(t*70)*1.5:0),y,h*(u.castT>0?1.1:1),{t:t+u.src.uid,face:u.face,star:u.star,walk:u.move&&!B.over,atk:u.atk,stun:u.stun>0});
        if(u.sh>0&&!fxBild(c,'schild',x,y-h*.46,h*1.2,{sx:.86,a:.8+.12*Math.sin(t*5+x)})){ c.beginPath(); c.ellipse(x,y-h*.45,h*.44,h*.56,0,0,7); const sg=c.createRadialGradient(x,y-h*.45,h*.25,x,y-h*.45,h*.56); sg.addColorStop(0,'rgba(140,215,255,0)'); sg.addColorStop(1,'rgba(150,220,255,.42)'); c.fillStyle=sg; c.fill(); c.lineWidth=1.6; c.strokeStyle='rgba(205,242,255,.75)'; c.stroke(); }
        if(u.burn>0) for(let i=0;i<3;i++) flame(c,x+(i-1)*h*.2,y-4,h*.26*(1+.3*Math.sin(t*14+i*2)));
        if(u.stun>0) for(let i=0;i<3;i++) star5(c,x+Math.cos(t*5+i*2.1)*h*.28,y-h*1.0+Math.sin(t*5+i*2.1)*4,4,'#ffe14a'); }});
      const bw=h*.72; over.push(()=>{ const by=y-h*1.13-(u.id==='steiger'||u.id==='doktor'?h*.14:0); c.fillStyle=OUT; c.beginPath(); c.roundRect(x-bw/2-2,by-2,bw+4,12,4); c.fill(); const tot=Math.max(u.max,u.hp+u.sh); c.fillStyle=u.team?'#ff4d3d':'#35c3f2'; c.fillRect(x-bw/2,by,bw*Math.max(0,u.hp)/tot,5); c.fillStyle='#eaf7ff'; c.fillRect(x-bw/2+bw*u.hp/tot,by,bw*u.sh/tot,5); c.fillStyle='#ffc928'; c.fillRect(x-bw/2,by+6,bw*Math.min(1,u.mana/u.d.mana),2.4); if(u.star>1) stars(c,x,y+5,u.star,4.6); }); }
    for(const s of B.shots){ const[x,y0]=P(s.x,s.y), y=y0-geo.uh*.45-Math.sin(s.t*Math.PI)*geo.uh*.35; over.push(()=>shot(c,s,x,y,t)); }
    $('vsme').firstChild.style.width=100*hs[0]/mx[0]+'%'; $('vsfoe').firstChild.style.width=100*hs[1]/mx[1]+'%';
    if(B.t>18&&!B.over) over.push(()=>txt(c,'Doppelter Schaden!',W/2,34,20,'#ff7a4a',.6+.4*Math.sin(t*8)));
  }
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.f()); over.forEach(f=>f());
  for(const f of fx){ f.t+=dt*(phase==='fight'?speed:1); if(f.t>=0&&f.t<f.T) drawFx(c,f,f.t/f.T); } fx=fx.filter(f=>f.t<f.T); if(fx.length>160) fx.splice(0,fx.length-160);
}
function herz(c,x,y,s,f){ c.beginPath(); c.moveTo(x,y+s); c.bezierCurveTo(x-s*1.8,y-s*.2,x-s*.9,y-s*1.4,x,y-s*.4); c.bezierCurveTo(x+s*.9,y-s*1.4,x+s*1.8,y-s*.2,x,y+s); c.lineWidth=5; c.strokeStyle=OUT; c.stroke(); c.fillStyle=f; c.fill(); }
function zeige(c,x,y){ c.save(); c.translate(x,y); c.scale(.9,.9); const P=pen(c); P.f('#fff3dc',q=>{ q.moveTo(0,0); q.quadraticCurveTo(7,-2,8,6); q.lineTo(9,14); q.lineTo(20,17); q.quadraticCurveTo(25,19,23,28); q.lineTo(20,38); q.lineTo(3,38); q.lineTo(-7,24); q.quadraticCurveTo(-7,18,0,20); q.closePath(); }); c.restore(); }
function flame(c,x,y,h){ if(fxBild(c,'feuer',x,y+h*.06,h*1.35,{fuss:1,sy:1+.08*Math.sin(tNow*17+x),sx:1+.06*Math.sin(tNow*13+x)})) return; for(const[k,f]of[[1,'#ff6a1e'],[.6,'#ffd23a']]){ c.beginPath(); c.moveTo(x-h*.32*k,y); c.quadraticCurveTo(x-h*.4*k,y-h*.5*k,x,y-h*k); c.quadraticCurveTo(x+h*.4*k,y-h*.5*k,x+h*.32*k,y); c.closePath(); c.fillStyle=f; c.fill(); } }
const SCHUSS={taube:['taube',34],kanari:['kanari',28],eisen:['eisen',34],glut:['eisen',20],suppe:['suppe',30],lampe:['lampe',30],karte:['karte',24],brikett:['brikett',22],note:['note',26]};
function shot(c,s,x,y,t){ const q=SCHUSS[s.kind]||(s.kind==='kelle'?null:['flasche',22]); if(q){ const links=s.e.x<s.sx, flug=q[0]==='taube'||q[0]==='kanari', z=geo.cw/62; if(fxBild(c,q[0],x,y,q[1]*z,{flip:flug&&links,sy:flug?.85+.2*Math.sin(t*28):1,rot:flug?0:['karte','brikett','flasche','lampe'].includes(q[0])?t*11:Math.sin(t*9)*.25})) return; }
  c.save(); c.translate(x,y); const P=pen(c), d=s.e.x>=s.sx?1:-1;
  switch(s.kind){ case'taube': c.scale(.75,.75); drawPigeon(P,0,0,d,Math.sin(t*30)); break; case'eisen': case'glut': { const r=s.kind==='eisen'?9:5.5; P.dot('rgba(255,140,40,.4)',0,0,r*1.9); P.dot('#ff7a1e',0,0,r); P.dot('#fff0a0',-1,-1,r*.5); break; }
    case'suppe': P.lw=2; P.ci('#8a9aa5',0,2,9,6); P.dot('#a8c25a',0,-1,7,3); break; case'kelle': P.lw=2; P.ci('#a8c25a',0,0,4.5); break; case'lampe': c.rotate(t*9); c.scale(.7,.7); PROP.lampe(P); break;
    case'karte': P.lw=2; c.rotate(t*14); P.rr('#fff',-6,-8,12,16,2.5); herz(c,0,0,3,'#d8332c'); break; case'kanari': c.scale(.6,.6); { const f=Math.sin(t*30); P.lw=2.4; P.ci('#ffd62e',0,0,10,8); P.ci('#ffd62e',9*d,-7,6.5); P.f('#f0b400',z=>{z.moveTo(-4,-2);z.lineTo(-12*d,-6-f*9);z.lineTo(2,4);z.closePath();}); P.li('#ff8a1e',4,14*d,-7,18*d,-6); } break;
    case'brikett': P.lw=2; c.rotate(t*12); P.rr('#4a4450',-6,-4,12,8,2); break; case'note': txt(c,'♪',0,6,20,'#e6b5ff'); break; default: P.lw=2; c.rotate(t*10); P.rr('#fff',-6,-3,12,6,3); P.dot('#e04a3a',3,0,2.4); } c.restore(); }
const BOSSG=1.95;
const RUF={hauer:'Zack!',tauben:'Gurr!',wirt:'Hierher!',pferd:'Huftritt!',schmelzer:'Heiß!',oma:'Iss wat!',wasch:'Klatsch!',steiger:'Gas!',kalle:'Schunkeln!',amboss:'Rumms!',doktor:'Riech ma!',boxer:'K. o.!',gustav:'Mahlzeit!',heinz:'Heizt ein!',siggi:'Trumpf!',karl:'Piep, piep!'};
function events(){ for(const e of B.ev){ const at=u=>{ const[x,y]=geo.p(u.x,u.y); return [x,y+geo.uh*.2]; };
    if(e.k==='dmg'){ if(!e.big) continue; const[x,y]=at(e.u); fx.push({k:'bild',n:'treffer',x,y:y-geo.uh*(e.u.boss?.8:.45),g:geo.uh*.95,t:0,T:.28,rot:Math.random()*6}); fx.push({k:'txt',s:Math.round(e.v),x:x+(Math.random()-.5)*20,y:y-geo.uh*.8,t:0,T:e.big?.9:.55,z:e.big?21:e.burn?11:14,c:e.burn?'#ff9a4a':e.big?'#ffd23a':'#fff'}); }
    else if(e.k==='cast'){ const[x,y]=at(e.u); fx.push({k:'txt',s:e.u.boss?e.u.b.ruf:RUF[e.u.id],x,y:y-geo.uh*1.15,t:0,T:1,z:17,c:e.u.team?'#ffb0a4':'#a6e6ff'}); }
    else if(e.k==='heal'){ const[x,y]=at(e.u); fx.push({k:'bild',n:'heilung',x,y:y-geo.uh*.45,g:geo.uh*1.15,t:0,T:.75,hoch:14}); fx.push({k:'txt',s:'+'+Math.round(e.v),x,y:y-geo.uh*.9,t:0,T:.8,z:16,c:'#8ef06a'}); }
    else if(e.k==='dead'){ const[x,y]=at(e.u); fx.push({k:'burst',x,y:y-geo.uh*.35,t:0,T:.55,c:'#6b6070',n:12}); }
    else if(e.k==='ring'){ const[x,y]=at(e.u); fx.push({k:'ring',x,y,r:e.r*geo.cw,t:0,T:.5,c:e.c}); if(e.shake) shake=6; }
    else if(e.k==='revive'){ const[x,y]=at(e.u); fx.push({k:'burst',x,y:y-20,t:0,T:.7,c:'#8fe3b0',n:16},{k:'txt',s:'Eiserne Lunge!',x,y:y-geo.uh,t:0,T:1.3,z:22,c:'#8ff0b8'}); }
    else if(e.k==='fire'||e.k==='boom'){ const[x,y]=geo.p(e.x,e.y); fx.push({k:'boom',x,y,r:e.r*geo.cw,t:0,T:e.k==='boom'?.7:.45,big:e.k==='boom'}); if(e.k==='boom'){ shake=12; fx.push({k:'txt',s:'Schlagwetter!',x,y:y-30,t:0,T:1.2,z:28,c:'#ffd23a'}); } }
    else if(e.k==='boss'){ shake=11; for(const q of e.Z){ const[x,y]=at(q); fx.push({k:'treff',a:e.u.b.id,x,y,t:-.12,T:.75}); } }
    else if(e.k==='wut'){ const[x,y]=at(e.u); shake=14; fx.push({k:'ring',x,y,r:geo.cw*2.4,t:0,T:.8,c:'#ff3a1e'},{k:'txt',s:'Jetzt wird’s ernst!',x:W/2,y:H*.36,t:0,T:1.6,z:28,c:'#ff8a5a'}); }
    else if(e.k==='lore'){ fx.push({k:'lore',col:e.x,ti:e.ti,t:0,T:.75}); shake=7; }
    else if(e.k==='combo'){ fx.push({k:'combo',a:e.a,b:e.b,s:COMBOS[e.c].n+'!',ti:e.ti,t:-.25-e.i*.25,T:1.2});  }
  } B.ev.length=0; }
function drawFx(c,f,k){
  if(f.k==='txt') txt(c,f.s,f.x,f.y-26*k,f.z*(k<.15?.6+k*4:1.2-.2*Math.min(1,k*3)),f.c,k>.65?(1-k)/.35:1);
  else if(f.k==='bild'){ fxBild(c,f.n,f.x,f.y-(f.hoch||0)*k,f.g*(.65+.45*Math.sqrt(k)),{a:k<.4?1:(1-k)/.6,rot:f.rot}); }
  else if(f.k==='burst'){ for(let i=0;i<f.n;i++){ const a=i*2.4,r=(12+i%4*9)*Math.sqrt(k)*1.6; c.globalAlpha=1-k; c.beginPath(); c.arc(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.8+k*k*12,(1-k)*7+1,0,7); c.fillStyle=f.c; c.fill(); } c.globalAlpha=1; }
  else if(f.k==='ring'){ c.globalAlpha=(1-k); c.beginPath(); c.ellipse(f.x,f.y,f.r*Math.sqrt(k),f.r*.6*Math.sqrt(k),0,0,7); c.lineWidth=8*(1-k)+2; c.strokeStyle=f.c; c.stroke(); c.globalAlpha=.25*(1-k); c.fillStyle=f.c; c.fill(); c.globalAlpha=1; }
  else if(f.k==='treff'){ const u=geo.uh, a=k>.7?(1-k)/.3:1, fall=Math.min(1,k/.45), P=pen(c), FB={zkoloss:['brocken',1.05],zgaul:['hufeisen',1],zkorb:['haken',1.9],zlok:['dampf',1.7],zrohr:['wasser',1.7],zkristall:['kristall',1.5],zglut:['feuer',1.6]}[f.a];
    if(IMG['fx_'+FB[0]]){ const g=u*FB[1], z=k<.18?k/.18:1; if(f.a==='zkoloss'||f.a==='zgaul'||f.a==='zkorb') fxBild(c,FB[0],f.x,f.y+6-(1-fall)*u*2.6,g,{fuss:1,a,sy:fall<1?1:1-.18*Math.max(0,1-(k-.45)/.12)}); else if(f.a==='zlok') fxBild(c,FB[0],f.x,f.y-u*.4,g*(.6+.5*k),{a:a*.95}); else fxBild(c,FB[0],f.x,f.y+6,g,{fuss:1,a,sy:Math.sin(z*Math.PI/2)*(1+.06*Math.sin(tNow*18))}); return; }
    c.save(); c.translate(f.x,f.y); c.globalAlpha=a;
    if(f.a==='zkoloss'||f.a==='zgaul'||f.a==='zkorb'){ const y=-(1-fall)*u*2.2; c.translate(0,y); if(f.a==='zkoloss'){ P.f('#2f2b36',q=>{q.moveTo(-20,-8);q.lineTo(-14,-34);q.lineTo(6,-42);q.lineTo(22,-26);q.lineTo(20,-4);q.lineTo(2,4);q.closePath();}); P.li('#ff8a2e',3,-6,-30,2,-18,12,-14); } else if(f.a==='zgaul'){ c.lineCap='round'; for(const[w,co]of[[17,OUT],[10,'#c3ccd6']]){ c.lineWidth=w; c.strokeStyle=co; c.beginPath(); c.arc(0,-24,17,Math.PI*.75,Math.PI*2.25); c.stroke(); } } else { P.li(OUT,9,0,-160,0,-46); P.li('#8d97a3',4,0,-160,0,-46); c.lineCap='round'; for(const[w,co]of[[14,OUT],[8,'#c3ccd6']]){ c.lineWidth=w; c.strokeStyle=co; c.beginPath(); c.moveTo(0,-46); c.arc(-9,-22,18,-1,2.6); c.stroke(); } } }
    else if(f.a==='zlok') for(let i=0;i<7;i++) P.dot('rgba(240,240,245,.55)',Math.cos(i*2.4)*u*.5*fall,-u*.3+Math.sin(i*1.9)*u*.35*fall,u*.2*(1+fall*.5));
    else if(f.a==='zrohr') for(let i=0;i<9;i++){ const w=(i/8-.5)*u*1.1; P.dot(i%2?'#8fe8f0':'#3fb4d0',w*(.4+.6*k),-Math.sin(Math.min(1,k*1.1)*Math.PI)*u*1.3*(.9-Math.abs(i/8-.5)),u*.11); }
    else if(f.a==='zkristall') for(let i=-1;i<2;i++){ const z=u*(i?.7:1.1)*Math.sin(Math.min(1,k*2)*Math.PI/2); P.f(i?'#e07ae8':'#b86af0',q=>{q.moveTo(i*15-8,4);q.lineTo(i*19,-z);q.lineTo(i*15+8,4);q.closePath();}); }
    else for(let i=-1;i<2;i++) flame(c,i*u*.24,4,u*(i?.7:1)*(1+.15*Math.sin(tNow*20+i)));
    c.restore(); c.globalAlpha=1; }
  else if(f.k==='boom'&&fxBild(c,'knall',f.x,f.y-f.r*.3,f.r*2.5*(.45+.6*Math.sqrt(k)),{a:k<.45?1:(1-k)/.55,sy:.86,rot:k*.25})){}
  else if(f.k==='boom'){ const r=f.r*(.35+.65*Math.sqrt(k)); for(const[q,col]of[[1,'#ff5a1e'],[.72,'#ffa62e'],[.42,'#fff3b0']]){ c.globalAlpha=(1-k)*.85; c.beginPath(); for(let i=0;i<22;i++){ const a=i*Math.PI/11, z=r*q*(i%2?1:.76); c.lineTo(f.x+Math.cos(a)*z,f.y-10*f.big+Math.sin(a)*z*.62); } c.closePath(); c.fillStyle=col; c.fill(); } c.globalAlpha=1; }
  else if(f.k==='lore'){ const r=f.ti?-1+9*k:8-9*k,[x,y]=geo.p(f.col,r), s=geo.cw/62; if(IMG.fx_lore){ fxBild(c,'lore',x+Math.sin(k*60)*1.5,y+10*s,96*s*(.86+.14*(r+1)/9),{fuss:1}); return; } c.save(); c.translate(x,y); c.scale(s,s); const P=pen(c); P.f('#6b737c',q=>{q.moveTo(-24,-30);q.lineTo(24,-30);q.lineTo(18,-4);q.lineTo(-18,-4);q.closePath();}); for(const[a,b]of[[-13,-33],[0,-37],[12,-33]]) P.ci('#2f2b36',a,b,9,7); P.ci('#3a3036',-12,0,6); P.ci('#3a3036',12,0,6); c.restore(); }
  else if(f.k==='combo'){ const[ax,ay]=geo.p(f.a.x,f.a.y),[bx,by]=geo.p(f.b.x,f.b.y); c.globalAlpha=1-k; c.lineWidth=10; c.lineCap='round'; c.strokeStyle='#ffc928'; c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); c.globalAlpha=1; txt(c,f.s,Math.max(70,Math.min(W-70,(ax+bx)/2)),(ay+by)/2-geo.uh*.5-14*k,24,f.ti?'#ff9a8a':'#ffc928',k>.7?(1-k)/.3:1); }
}
/* ---------- Startbild + Takt ---------- */
function drawHome(){ if(tab!==2) return; const f=fit($('sky')); if(!f) return; const{c,w,h}=f, t=CALM?1:tNow; const k=Math.min(w/390,h/420)*104, y=h-Math.max(196,h*.33); drawColliery(c,w,h,t,y-14);
  for(const[u,x,g,dy]of[['amboss',.15,.92,-6],['oma',.86,.9,-6],['hauer',.31,1,6],['pferd',.7,1,8],[chefBild(M.lead),.5,1.42,30]]){ const X=w*x,Y=y+dy; c.beginPath(); c.ellipse(X,Y,k*g*.36,k*g*.1,0,0,7); c.fillStyle='rgba(20,8,6,.4)'; c.fill(); drawUnit(c,u,X,Y,k*g,{t:t+x*9,face:x>.55?-1:1}); } }
let last=0; function loop(ms){ const dt=Math.min(.05,(ms-last)/1000||0); last=ms; tNow+=dt; if(!document.hidden){ if($('match').classList.contains('on')) draw(dt); else drawHome(); } requestAnimationFrame(loop); }
function boot(d){ const m=d&&d.M||load('sohle7.v2'); if(m) M={...M,...m}; if(d&&d.on&&load('sohle7.v2.partie')){ resume(load('sohle7.v2.partie')); show('match'); } else show('home'); requestAnimationFrame(loop); document.fonts?.ready.then(()=>{ if(!G) renderHome(); }); }
const KOHLE='<svg viewBox="0 0 32 30"><path d="M3 20 8 7l9-5 10 6 3 12-8 8H9z" fill="#4a4452" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
bildNeu=()=>{ bg=null; if($('match').classList.contains('on')&&G){ renderTop(); if(phase==='plan') renderMatch(); } else if($('home').classList.contains('on')) paint($('home')); if($('sheet').classList.contains('on')) paint($('box')); };
const hot=window.claude&&window.claude.hot; if(hot&&hot.snapshot) hot.snapshot(()=>({M,on:$('match').classList.contains('on')}));
if(hot&&hot.ready) hot.ready(boot); else boot(hot&&hot.data||{});
