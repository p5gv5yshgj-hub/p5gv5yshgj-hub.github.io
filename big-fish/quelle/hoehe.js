// Volle Bildschirmhöhe auf dem iPhone (nur als App vom Home-Bildschirm).
// iOS meldet dort eine Höhe, der oben die Statusleiste fehlt; unten blieb ein leerer Streifen.
(function(){
  if(navigator.standalone!==true) return;
  const h=document.documentElement;
  function messen(){
    const p=document.createElement('div');
    p.style.cssText='position:fixed;visibility:hidden;width:0;height:env(safe-area-inset-top)';
    h.appendChild(p); const oben=p.offsetHeight; p.remove();
    const hoch=innerHeight>innerWidth||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName));
    // nur wenn die Seite wirklich unter der Statusleiste anfängt
    if(oben>0&&hoch){ h.classList.add('voll'); h.style.setProperty('--hoehe',Math.max(screen.height,screen.width)+'px'); }
    else { h.classList.remove('voll'); h.style.removeProperty('--hoehe'); }
  }
  messen();
  addEventListener('resize',messen); addEventListener('pageshow',messen); addEventListener('load',messen);
  addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);messen();},120));
})();
