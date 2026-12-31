'use strict';
// v0.43 · La etiqueta de versión va pequeña abajo a la izquierda y no tapa
// la pantalla ni los toques (arreglo del text-autosize de Android WebView).
// El render 3D usa el devicePixelRatio real (tope 2) para verse nítido en
// el Redmi A2, y el logo del título deja de ser la caja roja borrosa 265×156.
(()=>{
const VER='v0.46';

const css=`#ver{position:fixed!important;left:12px!important;bottom:58px!important;top:auto!important;right:auto!important;width:auto!important;height:auto!important;max-width:40vw!important;max-height:20px!important;margin:0!important;padding:0!important;display:inline-block!important;color:#fff!important;font:600 12px/1 N,Arial,sans-serif!important;font-size:12px!important;line-height:1!important;letter-spacing:0!important;white-space:nowrap!important;overflow:hidden!important;background:transparent!important;border:0!important;transform:none!important;zoom:1!important;-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important;pointer-events:none!important;z-index:31!important;text-shadow:0 1px 2px #000a}
#ver.hidden{display:inline-block!important;visibility:visible!important;opacity:.9!important}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function hardenVer(e){
  if(!e)return;
  e.textContent=VER;
  e.setAttribute('aria-hidden','true');
  // inline too, so Android WebView cannot boost a block-level full-width div
  e.style.cssText='position:fixed!important;left:12px;bottom:58px;top:auto;right:auto;width:auto;height:auto;max-width:40vw;max-height:20px;margin:0;padding:0;display:inline-block;color:#fff;font:600 12px/1 N,Arial,sans-serif;font-size:12px;line-height:1;white-space:nowrap;overflow:hidden;background:transparent;border:0;transform:none;zoom:1;-webkit-text-size-adjust:100%;text-size-adjust:100%;pointer-events:none;z-index:31;text-shadow:0 1px 2px #000a';
}


function sweepLm11(){
  try{
    const e=document.getElementById('lm11');
    if(!e)return;
    // Overlay created by the leaked el() that only holds the version string: never a real «Lo mejor» panel.
    if(!e.querySelector('.bx')){
      const txt=(e.textContent||'').trim();
      if(!txt || /^v?\d+\.\d+/.test(txt)) e.remove();
    }
  }catch(err){}
}

function stampVer43(){
  try{
    const e=document.getElementById('ver');
    if(!e)return;
    hardenVer(e);
    e.classList.remove('hidden');
    sweepLm11();
  }catch(err){}
}


function applySharpPR(){
  try{
    if(typeof R==='undefined'||!R||!R.setPixelRatio)return;
    const dpr=window.devicePixelRatio||1;
    const pr=Math.min(Math.max(dpr,1),2);
    if(Math.abs((R.getPixelRatio?R.getPixelRatio():0)-pr)>0.01){
      R.setPixelRatio(pr);
      if(typeof W==='number'&&typeof H==='number')R.setSize(W,H,false);
      else R.setSize(innerWidth,innerHeight,false);
    }
  }catch(err){}
}

stampVer43();
applySharpPR();
setInterval(()=>{stampVer43();applySharpPR();sweepLm11();},500);

const _sm=typeof showMenu==='function'?showMenu:null;
if(_sm){
  showMenu=function(s='main'){
    const r=_sm.apply(this,arguments);
    stampVer43();
    applySharpPR();
    
    return r;
  };
  try{window.DBG&& (window.DBG.showMenu=showMenu);}catch(e){}
}

// Si startGame ocultaba #ver, la dejamos visible: es pequeña y no recibe toques.
const _sg=typeof startGame==='function'?startGame:null;
if(_sg){
  startGame=function(){
    const r=_sg.apply(this,arguments);
    stampVer43();
    return r;
  };
  try{window.DBG&& (window.DBG.startGame=startGame);}catch(e){}
}

window.PP043={VER,stamp:stampVer43,applySharpPR};

function finishIntro43(){
  try{
    document.documentElement.classList.remove('boot42');
    document.body.classList.remove('intro42on');
    const i=document.getElementById('intro42'); if(i)i.remove();
    if(window.PP042){PP042.done=true;PP042.busy=false;}
    try{if(typeof stopMusic==='function')stopMusic();}catch(e){}
  }catch(e){}
}
if(location.hash.startsWith('#dbg')) finishIntro43();
setTimeout(()=>{
  if(document.documentElement.classList.contains('boot42') && !(window.PP042&&PP042.done)){
    finishIntro43();
    try{showMenu('title');}catch(e){}
  }
}, 10000);
window.PP043.finishIntro=finishIntro43;

})();
