'use strict';
// v0.45 · 🆕 MODO ILIMITADO (opción en Opciones, APAGADA por defecto).
// Juego propio: nada de esto toca ningún servidor ni la app clásica de Pasapalabra.
//  - Opciones → «♾ Modo ilimitado»: Desactivado (por defecto) / Activado.
//  - Activado: cartera ♾ con 🪙 monedas, 🎟 tickets y 💡 ayudas que nunca se gastan, y durante las preguntas
//    del Rosco aparecen tres ayudas: 💡 Pista (siguiente letra), 👁 Ver respuesta (🪙) y 🎟 Segunda oportunidad.
//  - Desactivado: el juego es idéntico a la v0.44 (no aparece cartera ni ayudas).
(()=>{
OPT.ilim=OPT.ilim?1:0;
OPT.il45=Object.assign({mon:0,tic:0,ayu:0},OPT.il45||{}); // veces que se han usado (no se descuentan: ♾)
const norm=s=>String(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-ZÑ0-9 ]/g,'').trim();
const st={key:'',q:null,hint:0,second:false};

const css=document.createElement('style');css.textContent=`
#il45w{position:fixed;left:1.2vw;top:1.2vh;z-index:42;display:none;gap:1.1vw;align-items:center;padding:.5vh 1.3vw;border-radius:3vh;background:linear-gradient(#0a2fa8e6,#061b6ae6);border:2px solid #ffd23a;color:#fff;font:900 clamp(12px,2.6vh,19px)/1 N,Arial,sans-serif;box-shadow:0 2px 8px #0008;pointer-events:none;white-space:nowrap}
#il45w b{color:#ffd23a;font-size:1.25em;margin-left:.2em}
body.il45on #il45w{display:flex}
body.il45on.askon #il45w{top:auto;bottom:1.2vh;left:auto;right:1.2vw}
#il45b{position:fixed;left:1.2vw;top:calc(2vh + 62px);z-index:43;display:none;flex-direction:column;gap:8px;max-width:30vw}
body.il45on.askon.il45q #il45b{display:flex}
#il45b .mbtn{font-size:clamp(12px,2.2vw,18px);padding:6px 14px;gap:8px}
#il45b .mbtn small{font-size:.62em;opacity:.95}
#il45b .mbtn.used{filter:saturate(.5)}
#il45msg{position:fixed;left:50%;top:38vh;transform:translateX(-50%);z-index:44;display:none;font:900 clamp(16px,3.4vh,26px)/1.1 N,Arial;color:#3a2200;background:linear-gradient(#ffe36a,#ffb400);border:3px solid #fff3b0;border-radius:3vh;padding:1vh 2vw;box-shadow:0 4px 14px #0009;pointer-events:none}
#il45hint{position:fixed;left:50%;transform:translateX(-50%);bottom:1.2vh;z-index:43;display:none;font:900 clamp(14px,3vh,24px)/1 N,Arial;letter-spacing:.3em;color:#fff;background:#061b6ae6;border:2px solid #ffd23a;border-radius:3vh;padding:.8vh 1.6vw}
body.il45on.askon.il45q #il45hint{display:block}
.orow .il45n{flex:1 0 100%;font:700 clamp(11px,1.8vw,14px) N,Arial;opacity:.9}`;
document.head.appendChild(css);

const wal=document.createElement('div');wal.id='il45w';
wal.innerHTML='<span>🪙<b>∞</b></span><span>🎟<b>∞</b></span><span>💡<b>∞</b></span>';
document.body.appendChild(wal);
const bar=document.createElement('div');bar.id='il45b';document.body.appendChild(bar);
const hintE=document.createElement('div');hintE.id='il45hint';document.body.appendChild(hintE);

// Busca la pregunta actual del Rosco (letra + definición) en los datos ORIG.ROS
function pool(){
  const out=[];
  try{(ORIG.ROS||[]).forEach(a=>(a||[]).forEach(x=>out.push(x)));}catch(e){}
  try{if(typeof Q6D!=='undefined')Object.values(Q6D).forEach(t=>(t&&t.ros||[]).forEach(x=>out.push(x)));}catch(e){}
  try{if(typeof D6!=='undefined'&&D6&&D6.ros)D6.ros.forEach(x=>out.push(x));}catch(e){}
  return out;
}
function findQ(){
  try{
    const t=(document.getElementById('sub')||{}).innerText||'';
    const m=t.match(/(?:Empieza por|Contiene la)\s+([A-ZÑÁÉÍÓÚ])\s*:/i);if(!m)return null;
    const L=m[1].toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace('N\u0303','Ñ');
    const defN=norm(t.slice(m.index+m[0].length));if(!defN)return null;
    for(const pair of pool()){
      if(!pair||!pair[1]||norm(pair[1])!==defN)continue;
      const answers=(Array.isArray(pair[0])?pair[0]:[pair[0]]).map(String);
      if(answers.some(a=>norm(a).indexOf(L==='Ñ'?'Ñ':L)>=0))return {key:L+'|'+defN,answers,L};
    }
  }catch(e){}
  return null;
}
const msgE=document.createElement('div');msgE.id='il45msg';document.body.appendChild(msgE);let msgT=0;
function flash(t){msgE.textContent=t;msgE.style.display='block';clearTimeout(msgT);msgT=setTimeout(()=>{msgE.style.display='none';},3000);}
function setKB(v){KB.value=v;KB.dispatchEvent(new Event('input',{bubbles:true}));}
function use(kind,n=1){OPT.il45[kind]+=n;saveOpt();}
function btn(id,ic,t,small,cb){
  const b=document.createElement('button');b.className='mbtn';b.dataset.h=id;
  b.innerHTML=`<span class="ic">${ic}</span><span>${t}<small>${small}</small></span>`;
  b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(!st.q)return;cb(b);try{sfx('ok');}catch(_){}render();};
  return b;
}
function render(){
  const q=st.q;
  hintE.textContent=q?q.answers[0].toUpperCase().split('').map((c,i)=>c===' '?'  ':(i<st.hint?c:'＿')).join(' '):'';
  bar.querySelectorAll('[data-h=sec]').forEach(b=>b.classList.toggle('used',st.second));
  const s=bar.querySelector('[data-h=sec] small');if(s)s.textContent=st.second?'activa: fallar no cuenta':'♾ tickets';
}
function build(){
  bar.innerHTML='';
  bar.append(
    btn('pis','💡','Pista','♾ ayudas',()=>{const a=st.q.answers[0];st.hint=Math.min(a.length,st.hint+1);use('ayu');setKB(a.slice(0,st.hint));}),
    btn('ver','👁','Ver respuesta','♾ monedas',()=>{const a=st.q.answers[0];st.hint=a.length;use('mon',5);setKB(a);}),
    btn('sec','🎟','Segunda oportunidad','♾ tickets',()=>{if(!st.second){st.second=true;use('tic');}})
  );
}
build();

function tick(){
  const on=!!OPT.ilim;document.body.classList.toggle('il45on',on);
  if(!on){document.body.classList.remove('il45q');return;}
  const asking=document.body.classList.contains('askon')&&typeof ASK!=='undefined'&&!!ASK;
  const q=asking?findQ():null;
  if(q&&(!st.q||st.q.key!==q.key)){st.hint=0;st.second=false;}
  st.q=q;document.body.classList.toggle('il45q',!!q);
  if(q)render();
}
setInterval(tick,250);

// Segunda oportunidad: si la respuesta es incorrecta y el ticket está activo, se vuelve a preguntar (sin penalización)
const _ask=ask;
ask=async function(stop){
  let v=await _ask.apply(this,arguments);
  if(OPT.ilim&&st.second&&st.q&&v!==null&&norm(v)){
    const q=st.q;
    if(!q.answers.some(a=>norm(a)===norm(v))){
      st.second=false;try{sfx('error');}catch(_){}
      flash('🎟 ¡Segunda oportunidad! Prueba otra vez');
      v=await _ask.apply(this,arguments);
    }
  }
  return v;
};
try{window.DBG&&(window.DBG.ask=ask);}catch(e){}

// Fila en Opciones (apagada por defecto)
const prevMenu=window.showMenu;
window.showMenu=function(s='main'){
  const r=prevMenu.apply(this,arguments);
  try{
    document.body.classList.toggle('il45on',!!OPT.ilim);
    if(s==='opt'){
      const col=document.querySelector('#menu .col');
      if(col&&!col.querySelector('#il45row')){
        const row=document.createElement('div');row.className='orow';row.id='il45row';
        row.innerHTML=`<label>♾ Modo ilimitado</label><button class="tbtn ${OPT.ilim?'':'on'}" data-v="0">Desactivado</button><button class="tbtn ${OPT.ilim?'on':''}" data-v="1">Activado</button><div class="il45n">Monedas 🪙, tickets 🎟 y ayudas 💡 ilimitadas en este juego. Solo es nuestro juego: no toca ningún servidor ni la app clásica.</div>`;
        row.querySelectorAll('.tbtn').forEach(b=>b.onpointerdown=e=>{e.preventDefault();OPT.ilim=+b.dataset.v;saveOpt();try{sfx('ok');}catch(_){}window.showMenu('opt');});
        const last=[...col.children].reverse().find(x=>x.matches&&x.matches('[data-go],.mbtn'));
        col.insertBefore(row,last||null);
      }
    }
  }catch(e){console.error('v045',e);}
  return r;
};
window.PP045={VER:'v0.45',get on(){return !!OPT.ilim;},findQ,st};
tick();
})();
