'use strict';
// v0.44 · Pantalla de título como la referencia de Iker:
//  - el logo OFICIAL del juego (palabra blanca con extrusión naranja 3D sobre
//    la esfera de letras de colores) = fotograma final de la cabecera azul 2019,
//    renderizado en vivo en 3D, con la esfera girando;
//  - fondo azul de cuadros desenfocados;
//  - emisión de TV: atresplayer + #Pasapalabra87 (arriba izq.), autopromo de
//    Ahora Caigo (arriba dcha.), mosca de Antena 3 (abajo dcha.);
//  - botones sonido / pantalla completa / Menú abajo a la izquierda.
(()=>{
const css=document.createElement('style');css.textContent=`
#menu .title{background:transparent!important}
#menu .title .tlogo,#menu .title .tsub,#menu .title .ttap,#menu .title>*{display:none!important}
#t44{position:fixed;inset:0;pointer-events:none;z-index:24;font-family:Arial,Helvetica,sans-serif;color:#fff;display:none;-webkit-text-size-adjust:100%;text-size-adjust:100%}
body.title44 #t44{display:block}
#t44 .at{position:absolute;left:1vw;top:1.4vh;font:400 2.3vh/1 Arial,Helvetica,sans-serif;letter-spacing:.02em;color:#fff;opacity:.6;padding-right:2.9vh;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><path d='M3 2h7l8 8-8 8H3l8-8z' fill='none' stroke='white' stroke-width='1.6' stroke-linejoin='round'/></svg>") right center/2.5vh 2.5vh no-repeat}
#t44 .hs{position:absolute;left:1.5vw;top:6.2vh;font-weight:bold;font-size:4.2vh;line-height:1;opacity:.9;text-shadow:0 0 3px #000a;white-space:nowrap}
#t44 .pr{position:absolute;right:1.6vw;top:2.3vh;width:15vw;text-align:center;text-shadow:0 0 3px #000c}
#t44 .pr img{display:block;margin:0 auto;width:16.4vw;height:17vh;margin-left:-.7vw;object-fit:contain;filter:drop-shadow(0 0 3px #0008)}
#t44 .pr div{position:absolute;left:50%;transform:translateX(-50%);top:15.9vh;white-space:nowrap;font-size:3.1vh;line-height:3.75vh;font-weight:500;letter-spacing:.01em}
#t44 .m1{position:absolute;right:4vw;bottom:5.4vh;width:4vw;height:7.1vh;object-fit:contain;opacity:.75}
body.title44 #skip{top:auto!important;bottom:2.4vh!important;right:auto!important;left:calc(1.5vw + 100px)!important;z-index:41!important}
body.title44 #tr5{top:auto!important;bottom:2.4vh!important;right:auto!important;left:1.5vw!important;z-index:41!important}
body.title44 #chatToggle37{left:calc(1.5vw + 215px)!important;bottom:2.4vh!important;z-index:41!important}
body.title44 #ver{z-index:41!important}`;
document.head.appendChild(css);

const TV=document.createElement('div');TV.id='t44';
TV.innerHTML='<div class="at">atresplayer</div><div class="hs">#Pasapalabra87</div><div class="pr"><img alt="" src="aps/logos/ahora_caigo_hd.png"><div>Muy pronto estreno<br>Gran regreso<br>En Antena 3</div></div><img class="m1" alt="" src="aps/logos/antena3_blanco.png">';
document.body.appendChild(TV);

// fondo azul de cuadros desenfocados (generado, 🆕 INVENTADO el dibujo exacto de los cuadros)
function checkerTex(){
  const W=768,H=Math.max(200,Math.round(768*760/(GW+40))),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const gr=g.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,W*.62);
  gr.addColorStop(0,'#70b8ff');gr.addColorStop(.3,'#4b94f2');gr.addColorStop(.65,'#2865e2');gr.addColorStop(1,'#1a4ac0');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  const im=g.getImageData(0,0,W,H),d=im.data,n=Math.PI/(H/9.2);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const k=Math.cos((x+y)*n)*Math.cos((x-y)*n);
    const a=k*11,i=(y*W+x)*4;
    d[i]=Math.max(0,Math.min(255,d[i]+a*.7));d[i+1]=Math.max(0,Math.min(255,d[i+1]+a*.9));d[i+2]=Math.max(0,Math.min(255,d[i+2]+a*.5));
  }
  g.putImageData(im,0,0);
  const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.colorSpace=T.SRGBColorSpace;return t;
}

let cur=null;
function stop(){
  if(!cur)return;const c=cur;cur=null;
  document.body.classList.remove('title44');
  try{if(c.cab.g.parent)c.cab.g.parent.remove(c.cab.g);}catch(e){}
  try{c.cab.g.traverse(m=>{if(m.geometry)m.geometry.dispose();});}catch(e){}
  try{c.bg.geometry.dispose();c.bg.material.map.dispose();c.bg.material.dispose();}catch(e){}
}
function start(){
  stop();
  const cab=makeCab(true);
  try{cab.bgm.pl.visible=false;}catch(e){}
  const bg=new T.Mesh(new T.PlaneGeometry(GW+40,760),new T.MeshBasicMaterial({map:checkerTex(),depthTest:false,depthWrite:false}));
  bg.position.z=-950;bg.scale.set(1.75,1.75,1);bg.renderOrder=-10;cab.g.add(bg);
  cur={cab,bg,t0:performance.now()};
  document.body.classList.add('title44');
  const sk=document.getElementById('skip');if(sk){sk.textContent='Menú ☰';sk.classList.remove('hidden');sk.onpointerdown=e=>{e.preventDefault();showMenu('main');};}
  const me=cur;
  anim(()=>{
    if(cur!==me)return false;
    const m=document.getElementById('menu');
    if(!cab.g.parent||!m||m.classList.contains('hidden')||!m.querySelector('.title')){stop();return false;}
    const rt=14.2+(performance.now()-me.t0)/1000;
    cab.setT(14.2,rt);
    return true;
  });
}
window.PP044={start,stop,get active(){return !!cur;}};

const prev=window.showMenu;
window.showMenu=function(s='main'){
  const r=prev.apply(this,arguments);
  try{
    if(s==='title'&&(!window.PP042||window.PP042.done))start();
    else stop();
  }catch(e){console.error('v044',e);}
  return r;
};
})();
