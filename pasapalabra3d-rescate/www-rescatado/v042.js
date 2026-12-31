'use strict';
// v0.42 · Al arrancar, la intro del logo va a pantalla completa (recreación 3D
// plano a plano con el audio original) y luego se funde al título, sin dejar
// la caja roja borrosa de la imagen 265×156. Si el autoplay está bloqueado,
// la intro empieza con el primer toque. Tocar durante la intro la salta.
(()=>{
document.documentElement.classList.add('boot42');

const css=`html.boot42 #menu{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
body.intro42on #emi30,body.intro42on #chatToggle37,body.intro42on #chat37,body.intro42on #bubble37,body.intro42on #ver,body.intro42on #skip,body.intro42on #mosca30tv{display:none!important;visibility:hidden!important}
#intro42{position:fixed;inset:0;z-index:80;background:transparent}
#intro42 .tap42{position:absolute;left:50%;bottom:8vh;transform:translateX(-50%);font:900 clamp(15px,3.6vh,28px) N,Arial;color:#fff;background:#0a2fa8bf;border:2px solid #8fc4ff;border-radius:40px;padding:8px 26px;animation:tBlink 1.4s ease-in-out infinite;white-space:nowrap}
#intro42 .skip42{position:absolute;right:2vw;bottom:2vh;color:#fff8;font:600 13px N,Arial,sans-serif;pointer-events:none}
#menu .title .tlogo{height:auto!important;width:auto!important;max-height:min(40vh,62vw);max-width:min(76vw,860px);object-fit:contain;background:transparent}
#menu .title .tsub{margin-top:1.4vh;position:relative;z-index:1}
#menu .title.fade42{animation:tFade42 .7s ease both}
@keyframes tFade42{from{opacity:0}to{opacity:1}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// Quita el fondo opaco del logo de Iker (la caja roja/azul) sin retocar el dibujo.
function keyLogo(img){
  const w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)return img.src;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.drawImage(img,0,0);
  const id=g.getImageData(0,0,w,h),d=id.data;
  const samp=(x,y)=>{const i=((y*w+x)<<2);return [d[i],d[i+1],d[i+2]];};
  const acc=[0,0,0];let n=0;
  const take=(x,y)=>{const p=samp(Math.max(0,Math.min(w-1,x)),Math.max(0,Math.min(h-1,y)));acc[0]+=p[0];acc[1]+=p[1];acc[2]+=p[2];n++;};
  for(let x=0;x<w;x++){take(x,0);take(x,1);take(x,h-1);take(x,h-2);}
  for(let y=0;y<h;y++){take(0,y);take(1,y);take(w-1,y);take(w-2,y);}
  const br=acc[0]/n,bg=acc[1]/n,bb=acc[2]/n;
  const cx=w/2,cy=h/2,rx=w*.42,ry=h*.48;
  let minX=w,minY=h,maxX=0,maxY=0;
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const i=(y*w+x)<<2,r=d[i],gv=d[i+1],b=d[i+2];
      const dist=Math.sqrt((r-br)*(r-br)+(gv-bg)*(gv-bg)+(b-bb)*(b-bb));
      const lum=0.2126*r+0.7152*gv+0.0722*b;
      const nx=(x-cx)/rx,ny=(y-cy)/ry,rad=nx*nx+ny*ny;
      let a=d[i+3];
      if(lum>200){a=255;}
      else if(rad<1){a=255;}
      else{
        const t=Math.max(0,Math.min(1,(dist-18)/22));
        a=Math.round(255*t);
      }
      d[i+3]=a;
      if(a>16){if(x<minX)minX=x;if(y<minY)minY=y;if(x>maxX)maxX=x;if(y>maxY)maxY=y;}
    }
  }
  g.putImageData(id,0,0);
  if(maxX<=minX||maxY<=minY)return c.toDataURL('image/png');
  const pad=2;minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);maxX=Math.min(w-1,maxX+pad);maxY=Math.min(h-1,maxY+pad);
  const c2=document.createElement('canvas');c2.width=maxX-minX+1;c2.height=maxY-minY+1;
  c2.getContext('2d').drawImage(c,-minX,-minY);
  return c2.toDataURL('image/png');
}

function transLogoPath(y){
  y=+(y===undefined?(typeof OPT!=='undefined'?OPT.plato:2007):y);
  if(y>=2007&&y<2020)return y<2014?'aps/logos/pasapalabra_t5_rojo_trans.png':'aps/logos/pasapalabra_t5_azul_trans.png';
  return null;
}
function applyKeyedLogo(){
  try{
    const src=transLogoPath();
    if(!src)return;
    LOGO=src;
    document.querySelectorAll('#menu .tlogo, #menu .mlogo').forEach(el=>{if(el.tagName==='IMG')el.src=src;});
  }catch(e){console.error('logo42',e);}
}

const _logo=typeof logoURL==='function'?logoURL:null;
if(_logo){
  window.logoURL=logoURL=function(w,h,y){
    const src=transLogoPath(y);
    if(src)return src;
    return _logo.apply(this,arguments);
  };
}

function audName(){
  const y=+(OPT&&OPT.etapa||2007);
  const k=y>=2019?2019:y>=2017?2017:y>=2014?2014:y>=2011?2011:2007;
  return 'cabv3_'+k;
}
function isBlueCab(){
  const y=+(OPT&&(OPT.etapa||OPT.plato)||2007);
  return y>=2019;
}

let introDone=false,introBusy=false,skip=false;

function playAud(name){
  return new Promise(res=>{
    try{if(typeof stopMusic==='function')stopMusic();}catch(e){}
    if(typeof OPT!=='undefined'&&OPT.mus<=0){res(true);return;}
    try{
      const a=snd(name);
      a.currentTime=0;a.loop=false;a.volume=typeof OPT!=='undefined'?OPT.mus:0.8;
      const p=a.play();
      try{musA=a;}catch(e){}
      if(p&&p.then)p.then(()=>res(true)).catch(()=>res(false));
      else res(true);
    }catch(e){res(false);}
  });
}

function waitTap(layer){
  return new Promise(r=>{
    let b=layer.querySelector('.tap42');
    if(!b){b=document.createElement('div');b.className='tap42';b.textContent='Toca para empezar';layer.appendChild(b);}
    const go=ev=>{ev&&ev.preventDefault();layer.removeEventListener('pointerdown',go);if(b&&b.parentNode)b.remove();r();};
    layer.addEventListener('pointerdown',go);
  });
}

async function playIntro(){
  if(introDone||introBusy)return;
  introBusy=true;skip=false;
  document.body.classList.add('intro42on');
  const layer=document.createElement('div');layer.id='intro42';
  document.body.appendChild(layer);
  try{if(menu)menu.classList.add('hidden');}catch(e){}
  try{MODE.menu=true;}catch(e){}

  let ok=await playAud(audName());
  if(!ok){ok=await playAud('cabecera');}
  if(!ok){
    await waitTap(layer);
    ok=await playAud(audName());
    if(!ok)await playAud('cabecera');
  }

  const hint=document.createElement('div');hint.className='skip42';hint.textContent='toca para saltar';layer.appendChild(hint);
  const onSkip=ev=>{ev&&ev.preventDefault();skip=true;};
  layer.addEventListener('pointerdown',onSkip);

  try{
    const c=makeCab(isBlueCab());
    await new Promise(r=>{
      let t=0;
      anim(dt=>{
        if(skip){try{c.setT(c.dur);}catch(e){}r();return false;}
        t+=dt;const k=Math.min(1,t/c.dur);try{c.setT(k*c.dur);}catch(e){}
        if(k>=1){r();return false;}
        return true;
      });
    });
    try{c.free();}catch(e){}
  }catch(e){console.error('intro42',e);}

  layer.removeEventListener('pointerdown',onSkip);
  try{if(typeof stopMusic==='function')stopMusic();}catch(e){}
  if(layer.parentNode)layer.remove();
  introDone=true;introBusy=false;
  document.documentElement.classList.remove('boot42');
      document.body.classList.remove('intro42on');
  try{applyKeyedLogo();}catch(e){}
  try{
    showMenu('title');
    const t=menu&&menu.querySelector('.title');
    if(t)t.classList.add('fade42');
    applyKeyedLogo();
  }catch(e){try{showMenu('title');}catch(e2){}}
}

const _sm=showMenu;
showMenu=function(s='main'){
  if(s==='title'&&!introDone){
    const r=_sm.apply(this,arguments);
    try{menu.classList.add('hidden');}catch(e){}
    playIntro().catch(e=>{
      console.error('intro42',e);
      introDone=true;introBusy=false;
      document.documentElement.classList.remove('boot42');
      document.body.classList.remove('intro42on');
      try{_sm.call(this,'title');}catch(e2){}
    });
    try{$('#ver').textContent='v0.44';}catch(e){}
    return r;
  }
  const r=_sm.apply(this,arguments);
  try{
    $('#ver').textContent='v0.44';
    if(s==='title'||s==='main')applyKeyedLogo();
  }catch(e){}
  return r;
};

function stampVer42(){try{const e=document.getElementById('ver');if(e)e.textContent='v0.44';}catch(e){}}
stampVer42();setInterval(stampVer42,1000);
window.PP042={playIntro,keyLogo,get done(){return introDone;},set done(v){introDone=!!v;},get busy(){return introBusy;},set busy(v){introBusy=!!v;}};
})();
