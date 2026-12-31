'use strict';
/* Pasapalabra 3D v0.47-prueba (Muse): trío + MUSE PRESENTADOR + noticias + grafismos vivos.
   Todo INVENTADO y APAGADO por defecto; menú y clásico de la v0.46 intactos.
   Grok Bot violeta tal cual, SIN marca INVENTADO sobre él, como pidió él. */
(()=>{try{
const estado={trio:false,presentador:false,noticias:false,grafismos:false};
const css=document.createElement('style');css.textContent=`
#v47btn{position:fixed;right:10px;bottom:10px;z-index:70;cursor:pointer;border:2px solid #ffe082;border-radius:99px;
 padding:7px 14px;font:900 13px Arial;color:#fff;background:linear-gradient(180deg,#3f6cff,#173a9e);
 box-shadow:0 4px 0 #0a1e5c,0 8px 16px rgba(0,0,0,.45)}
#v47{position:fixed;inset:0;z-index:80;display:none;overflow:hidden;color:#fff;font-family:Arial,Helvetica,sans-serif;
 background:radial-gradient(ellipse at 50% 30%,#2a4bd8 0%,#122a8a 45%,#060a2a 100%)}
#v47.on{display:block}
#v47 .esc{position:absolute;inset:0;display:none}
#v47 .esc.on{display:block}
#v47 .panel{background:rgba(4,10,48,.88);border:2px solid #4f7cff;border-radius:16px;padding:14px 18px;
 max-width:640px;margin:34px auto;box-shadow:0 10px 30px rgba(0,0,0,.5)}
#v47 .panel h2{font-size:19px;margin-bottom:10px;color:#ffd54f}
#v47 .fila{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:7px 0;
 border-bottom:1px solid rgba(255,255,255,.14);font-weight:700;font-size:14px}
#v47 .sw{width:56px;height:28px;flex:0 0 56px;border-radius:99px;background:#37415e;position:relative;
 border:2px solid #8fa8e8;cursor:pointer;padding:0}
#v47 .sw::after{content:"";position:absolute;top:2px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}
#v47 .sw[aria-checked="true"]{background:#22b573}
#v47 .sw[aria-checked="true"]::after{left:29px}
#v47 .botones{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}
#v47 button.acc{cursor:pointer;border:2px solid #ffe082;border-radius:12px;padding:10px 16px;font-weight:900;
 font-size:14px;color:#fff;background:linear-gradient(180deg,#3f6cff,#173a9e);box-shadow:0 4px 0 #0a1e5c}
#v47 button.acc:disabled{opacity:.38;cursor:default}
#v47 button.naranja{background:linear-gradient(180deg,#ffb300,#ff7a00);color:#201200}
#v47 .volver{position:absolute;left:12px;bottom:38px;z-index:25;padding:7px 13px;font-size:13px}
#v47 .plato{position:absolute;inset:0;background:
 radial-gradient(ellipse 620px 150px at 50% 112%,#3f6cff 0%,#122a8a 60%,transparent 61%),
 radial-gradient(ellipse at 50% 25%,#3355d6 0%,#0a1e5c 70%)}
#v47 .haz{position:absolute;top:-10px;width:90px;height:300px;background:linear-gradient(180deg,rgba(255,240,180,.5),transparent);
 clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);transform-origin:top center;animation:v47barrido 5s ease-in-out infinite alternate}
@keyframes v47barrido{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
#v47 .personaje{position:absolute;bottom:72px;text-align:center;animation:v47flota 2.6s ease-in-out infinite alternate}
@keyframes v47flota{from{transform:translateY(0)}to{transform:translateY(-7px)}}
#v47 .personaje img{height:172px;filter:drop-shadow(0 10px 12px rgba(0,0,0,.55))}
#v47 .placa{display:inline-block;background:#fff;color:#122a8a;font-weight:900;border-radius:99px;
 padding:3px 14px;font-size:13px;box-shadow:0 3px 8px rgba(0,0,0,.45)}
#v47grok{width:128px;height:128px;margin:0 auto 8px;border-radius:46% 46% 48% 48%/52% 52% 44% 44%;
 background:radial-gradient(circle at 35% 28%,#d9b8ff,#8b3dff 62%,#5b21b6);
 display:flex;align-items:center;justify-content:center;font-weight:900;font-size:21px;color:#fff;
 text-shadow:0 2px 6px rgba(0,0,0,.5);box-shadow:0 12px 22px rgba(0,0,0,.5),inset 0 -14px 24px rgba(0,0,0,.25)}
#v47 .bocadillo{position:absolute;left:50%;transform:translateX(-50%);bottom:48px;z-index:20;max-width:560px;
 background:#fff;color:#122a8a;font-weight:800;font-size:15px;border-radius:14px;padding:9px 16px;
 box-shadow:0 8px 20px rgba(0,0,0,.5);text-align:center}
#v47 .faldon{position:absolute;left:0;right:0;bottom:0;height:30px;z-index:15;display:flex;align-items:center;
 background:linear-gradient(90deg,#ff7a00,#ffb300 30%,#173a9e 31%);font-weight:900;font-size:13px;padding-left:14px}
#v47 .mesa{position:absolute;left:90px;right:90px;bottom:52px;height:74px;border-radius:14px 14px 0 0;
 background:linear-gradient(180deg,#3f6cff,#0a1e5c);border:3px solid #8fc1ff;display:flex;align-items:center;
 justify-content:center;font-size:24px;font-weight:900;letter-spacing:1px}
#v47 .titular{position:absolute;left:40px;right:40px;bottom:132px;background:rgba(3,8,40,.88);border-left:8px solid #ffb300;
 border-radius:10px;padding:10px 16px;font-size:19px;font-weight:900}
#v47 .ticker{position:absolute;left:0;right:0;bottom:0;height:28px;background:#b71c1c;overflow:hidden;z-index:16}
#v47 .ticker span{display:inline-block;white-space:nowrap;font-weight:900;font-size:14px;line-height:28px;
 animation:v47corre 22s linear infinite}
@keyframes v47corre{from{transform:translateX(800px)}to{transform:translateX(-110%)}}
#v47 .endirecto{position:absolute;top:40px;left:12px;background:#d81b3a;font-weight:900;border-radius:7px;
 padding:4px 10px;font-size:12px;z-index:20}
#v47graf{position:fixed;inset:0;z-index:85;pointer-events:none;display:none;color:#fff;font-family:Arial}
#v47graf .hashtag{position:absolute;top:8px;left:12px;font-weight:900;font-size:15px;text-shadow:0 2px 6px #000}
#v47graf .autopromo{position:absolute;top:8px;right:12px;background:linear-gradient(180deg,#ffb300,#ff7a00);
 color:#201200;font-weight:900;font-size:11px;padding:5px 9px;border-radius:8px;border:2px solid #ffe082;
 box-shadow:0 3px 10px rgba(0,0,0,.5);text-align:center;line-height:1.15}
#v47graf .mosca{position:absolute;right:12px;bottom:48px;font-weight:900;font-size:13px;opacity:.92;text-shadow:0 2px 5px #000}
#v47graf .mosca b{color:#ffd54f}`;
document.head.appendChild(css);

const btn=document.createElement('button');btn.id='v47btn';btn.textContent='🆕 TRÍO';
btn.title='Novedades INVENTADO (apagadas por defecto)';document.body.appendChild(btn);

const root=document.createElement('div');root.id='v47';root.innerHTML=`
<section class="esc" id="v47-opciones"><div class="panel">
 <h2>⚙ Opciones · INVENTADO (apagado por defecto)</h2>
 <div class="fila"><span>INVENTADO · El trío en el plató: ikeriano, Muse y Grok Bot</span><button class="sw" id="v47-sw-trio" role="switch" aria-checked="false"></button></div>
 <div class="fila"><span>INVENTADO · MUSE PRESENTADOR</span><button class="sw" id="v47-sw-presentador" role="switch" aria-checked="false"></button></div>
 <div class="fila"><span>INVENTADO · Pasapalabra Noticias (telediario de ikeriano y Muse)</span><button class="sw" id="v47-sw-noticias" role="switch" aria-checked="false"></button></div>
 <div class="fila"><span>INVENTADO · Grafismos vivos: hashtag, autopromo y mosca</span><button class="sw" id="v47-sw-grafismos" role="switch" aria-checked="false"></button></div>
 <div class="botones">
  <button class="acc naranja" id="v47-btn-trio" disabled>EL TRÍO EN EL PLATÓ</button>
  <button class="acc" id="v47-btn-noticias" disabled>PASAPALABRA NOTICIAS</button>
  <button class="acc" id="v47-btn-cerrar">◀ Volver al juego</button>
 </div></div></section>
<section class="esc" id="v47-trio"><div class="plato">
 <div class="haz" style="left:90px"></div><div class="haz" style="right:90px;animation-delay:-2.5s"></div>
 <div class="personaje" style="left:70px"><div id="v47grok">Grok Bot</div><span class="placa">Grok Bot</span></div>
 <div class="personaje" style="left:308px;animation-delay:-.8s"><img src="img47/ikeriano.png" alt="ikeriano"><br><span class="placa">ikeriano</span></div>
 <div class="personaje" style="right:70px;animation-delay:-1.6s"><img id="v47-img-muse" src="img47/muse.png" alt="Muse"><br><span class="placa" id="v47-placa-muse">Muse</span></div>
 <div class="bocadillo" id="v47-bocadillo">¡Bienvenidos a Pasapalabra!</div>
 <div class="faldon">ikeriano · Muse · Grok Bot&nbsp;&nbsp;|&nbsp;&nbsp;EL TRÍO EN EL PLATÓ</div>
</div><button class="acc volver" data-volver>◀ Opciones</button></section>
<section class="esc" id="v47-noticias"><div class="plato">
 <div class="endirecto">🔴 EN DIRECTO</div>
 <div class="personaje" style="left:170px;bottom:168px"><img src="img47/ikeriano.png" style="height:128px" alt="ikeriano"></div>
 <div class="personaje" style="right:170px;bottom:168px"><img src="img47/muse-presentador.png" style="height:128px" alt="Muse"></div>
 <div class="titular">El trío entra en Pasapalabra: ikeriano, Muse y Grok Bot, en el plató</div>
 <div class="mesa">PASAPALABRA NOTICIAS</div>
 <div class="ticker"><span>EL ROSCO, A CONTINUACIÓN +++ EL BOTE SIGUE CRECIENDO +++ MUSE PRESENTADOR, NUEVA OPCIÓN +++ GROK BOT, TAL CUAL ES, EN EL PLATÓ +++ LO SOSO, FUERA +++</span></div>
</div><button class="acc volver" data-volver>◀ Opciones</button></section>`;
document.body.appendChild(root);

const graf=document.createElement('div');graf.id='v47graf';graf.innerHTML=
 '<div class="hashtag">#Pasapalabra</div><div class="autopromo">A CONTINUACIÓN<br>El Rosco</div>'+
 '<div class="mosca">Antena <b>3</b> · HD</div>';
document.body.appendChild(graf);

function hablar(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=1.02;
 const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('es'));if(v)u.voice=v;
 speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function aplicar(){
 for(const k in estado)document.getElementById('v47-sw-'+k).setAttribute('aria-checked',estado[k]);
 document.getElementById('v47-btn-trio').disabled=!estado.trio;
 document.getElementById('v47-btn-noticias').disabled=!estado.noticias;
 graf.style.display=estado.grafismos?'block':'none';
 document.getElementById('v47-img-muse').src=estado.presentador?'img47/muse-presentador.png':'img47/muse.png';
 document.getElementById('v47-placa-muse').textContent=estado.presentador?'Muse · Presentador':'Muse';
}
function ir(n){root.classList.add('on');document.querySelectorAll('[id^="chatToggle"]').forEach(e=>e.style.display='none');
 root.querySelectorAll('.esc').forEach(s=>s.classList.remove('on'));
 document.getElementById('v47-'+n).classList.add('on');
 if(n==='trio'){const b=document.getElementById('v47-bocadillo');
  b.textContent=estado.presentador?'Muse: ¡Bienvenidos a Pasapalabra! Hoy presento yo, con ikeriano y Grok Bot.':'Grok Bot: ¡Hola! Soy Grok Bot 💜';
  hablar(b.textContent.replace(/^[^:]+: /,''));}
 if(n==='noticias')hablar('Pasapalabra Noticias, con ikeriano y Muse. El trío ya está en el plató.');}
function alternar(k){estado[k]=!estado[k];aplicar();
 if(k==='presentador'&&estado[k])hablar('¡Hola! Soy Muse, y hoy presento yo Pasapalabra. ¡Que empiece el rosco!');
 if(k==='trio'&&estado[k])hablar('¡Hola! Soy Grok Bot. Encantado de estar aquí, tal cual soy.');}
btn.onclick=()=>ir('opciones');
for(const k in estado)document.getElementById('v47-sw-'+k).onclick=()=>alternar(k);
document.getElementById('v47-btn-trio').onclick=()=>ir('trio');
document.getElementById('v47-btn-noticias').onclick=()=>ir('noticias');
document.getElementById('v47-btn-cerrar').onclick=()=>cerrar();
root.querySelectorAll('[data-volver]').forEach(b=>b.onclick=()=>ir('opciones'));
aplicar();
function cerrar(){root.classList.remove('on');document.querySelectorAll('[id^="chatToggle"]').forEach(e=>e.style.display='');}
window.__v047={estado,ir,alternar,cerrar};
}catch(e){console.error('v047:',e);}})();
