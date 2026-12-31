'use strict';
// ======================================================================
//  Pasapalabra 3D v0.46
//  1. Banco de preguntas de nivel real de concurso (Rosco + previas)
//  2. Platós bien diferenciados por años/etapas (2000-2026)
//  3. Optimización de especiales, Antena 3 y DVD para Redmi A2
//  4. Cabeceras sin deformar y letras del nombre de la prueba (en app.js / v25cab.js)
//  5. Personajes 3D naturales y parecido real de Christian Gálvez
// ======================================================================
(()=>{
const T = window.THREE;
if (!T) return;

// Restore adult concurso D2 questions (prevents v05data.js from reverting to infantile sets)
try {
  if (window.__D2_V46 && typeof D2 !== 'undefined') {
    Object.assign(D2, window.__D2_V46);
  }
} catch (e) { console.error('v046 d2:', e); }


// ---------- 1. ENRIQUECIMIENTO DEL ROSCO (NIVEL REAL DE CONCURSO) ----------
const EXTRA_ROS = [
  // 0: A
  [[["ACROPOLIS"],"Recinto más alto y fortificado de las antiguas ciudades griegas, célebre en Atenas."],
   [["ANACRONISMO"],"Error consistente en situar un hecho o elemento fuera de la época histórica que le corresponde."]],
  // 1: B
  [[["BAROMETRO"],"Instrumento científico destinado a medir la presión atmosférica."],
   [["BIFURCAR"],"Dividirse un camino, río o conducto en dos ramales o brazos."]],
  // 2: C
  [[["CARTOGRAFIA"],"Ciencia y arte de trazar mapas y cartas geográficas."],
   [["CATARSIS"],"Purificación o liberación interior de las pasiones del ánimo según la poética clásica."]],
  // 3: D
  [[["DESIDIA"],"Negligencia, inercia o falta de cuidado en el cumplimiento de una obligación."],
   [["DIPLOMACIA"],"Ciencia y arte de las relaciones e intereses entre naciones soberanas."]],
  // 4: E
  [[["EFIMERO"],"Pasajero, de muy corta duración."],
   [["ENCOMIO"],"Alabanza encarecida y solemne de una persona o de una obra."]],
  // 5: F
  [[["FILATELIA"],"Afición y estudio de los sellos de correos."],
   [["FLEMATICO"],"Tardo, lento y extremadamente tranquilo en su carácter o acciones."]],
  // 6: G
  [[["GUTENBERG"],"Apellido del impresor alemán que perfeccionó la imprenta de tipos móviles en el siglo XV."],
   [["GUEDEJA"],"Cabellera larga o melena abundante."]],
  // 7: H
  [[["HEGEMONIA"],"Supremacía que un Estado, pueblo o grupo ejerce sobre otros."],
   [["HIPOTESIS"],"Suposición de algo posible o imposible para sacar de ello una consecuencia."]],
  // 8: I
  [[["IDIOSINCRASIA"],"Rasgos, temperamento y carácter distintivos propios de un individuo o colectividad."],
   [["INCONCUSO"],"Firme, seguro y sin duda ni contradicción posible."]],
  // 9: J
  [[["JOVIAL"],"Alegre, festivo y apacible en el trato."],
   [["JURISPRUDENCIA"],"Conjunto de sentencias de los tribunales y doctrina que contienen."]],
  // 10: L
  [[["LACONICO"],"Breve, conciso y compendioso en el modo de expresarse."],
   [["LITOGRAFIA"],"Arte de dibujar o grabar en piedra preparada para reproducir estampas."]],
  // 11: M
  [[["METONIMIA"],"Tropo que designa una cosa con el nombre de otra con la que guarda relación de causa o procedencia."],
   [["MONOLITO"],"Monumento de piedra labrado de una sola pieza."]],
  // 12: N
  [[["NEOLOGISMO"],"Vocablo, acepción o giro nuevo que se introduce en una lengua."],
   [["NUMISMATICA"],"Disciplina auxiliar de la historia que estudia las monedas y medallas antiguas."]],
  // 13: Ñ (contiene Ñ)
  [[["AÑORANZA"],"Sentimiento de pena por la ausencia o pérdida de alguien o algo muy querido."],
   [["ENGAÑIFA"],"Artificio o apariencia engañosa con que se intenta embaucar a alguien."]],
  // 14: O
  [[["OLIGARQUIA"],"Forma de gobierno en la que el poder político es ejercido por un grupo reducido."],
   [["OPIPARO"],"Copioso y espléndido, dicho especialmente de un banquete o comida."]],
  // 15: P
  [[["PALIMPSESTO"],"Manuscrito antiguo que conserva huellas de una escritura anterior borrada artificialmente."],
   [["PARADOJA"],"Idea extraña u opuesta a la común opinión y al sentir de las personas."]],
  // 16: Q (contiene/empieza Q)
  [[["QUIMERA"],"Monstruo fabuloso o ilusión que se propone a la imaginación como posible."],
   [["QUIJOTESCO"],"Propio de quien antepone sus ideales a la conveniencia práctica, como el hidalgo cervantino."]],
  // 17: R
  [[["RENACIMIENTO"],"Movimiento cultural europeo de los siglos XV y XVI inspirado en la Antigüedad clásica."],
   [["RETORICA"],"Arte de bien decir y dar al lenguaje eficacia suficiente para persuadir o conmover."]],
  // 18: S
  [[["SILOGISMO"],"Argumento lógico que consta de tres proposiciones, la última deducida de las otras dos."],
   [["SOLSTICIO"],"Cada uno de los dos momentos del año en que el Sol alcanza su mayor declinación norte o sur."]],
  // 19: T
  [[["TAUTOLOGIA"],"Repetición inútil de un mismo pensamiento expresado de distintas maneras."],
   [["TROVADOR"],"Poeta y músico medieval que componía e interpretaba cantares en lengua romance."]],
  // 20: U
  [[["UBICUO"],"Que está presente a un mismo tiempo en todas partes."],
   [["UTOPIA"],"Plan, proyecto o sistema optimista que aparece como irrealizable en el momento de su formulación."]],
  // 21: V
  [[["VELEIDAD"],"Voluntad antojadiza o deseo vano e inconstante."],
   [["VEROSIMIL"],"Que tiene apariencia de verdadero y resulta creíble."]],
  // 22: X (contiene X)
  [[["EXUBERANTE"],"Muy abundante, copioso y lleno de vitalidad."],
   [["PARADOXICO"],"Que incluye o encierra una contradicción aparente."]],
  // 23: Y (contiene Y)
  [[["YACIMIENTO"],"Sitio donde se hallan restos arqueológicos o minerales en abundancia."],
   [["LEYENDA"],"Narración de sucesos fantásticos transmitida por tradición."]],
  // 24: Z
  [[["ZAHURDA"],"Pocilga o lugar muy sucio y desaseado."],
   [["ZENIT"],"Punto de la esfera celeste situado exactamente en la vertical sobre el observador."]]
];
try {
  if ((typeof ORIG!=='undefined'?ORIG:window.ORIG) && Array.isArray(ORIG.ROS)) {
    for (let i = 0; i < Math.min(ORIG.ROS.length, EXTRA_ROS.length); i++) {
      if (Array.isArray(ORIG.ROS[i])) {
        // Prepend fresh concurso questions so they appear with high priority alongside existing ones
        ORIG.ROS[i] = EXTRA_ROS[i].concat(ORIG.ROS[i]);
      }
    }
  }
} catch (e) { console.error('v046 ros:', e); }

// ---------- 2. PERSONAJES 3D NATURALES Y PARECIDO REAL DE CHRISTIAN GÁLVEZ ----------
const FACE_CACHE = new Map();
function makeFaceTex(cfg) {
  const key = JSON.stringify(cfg);
  if (FACE_CACHE.has(key)) return FACE_CACHE.get(key);
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');

  // Base skin tone with soft natural shading
  const skin = cfg.skin || '#e5b694';
  const skinDark = cfg.skinDark || '#c7906c';
  const gr = g.createRadialGradient(128, 122, 24, 128, 132, 130);
  gr.addColorStop(0, skin);
  gr.addColorStop(0.78, skin);
  gr.addColorStop(1, skinDark);
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);

  // Subtle warm cheeks
  g.fillStyle = cfg.female ? 'rgba(220,105,115,0.22)' : 'rgba(195,105,85,0.13)';
  g.beginPath(); g.ellipse(82, 148, 22, 13, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(174, 148, 22, 13, 0, 0, Math.PI * 2); g.fill();

  // Subtle 2-day stubble / natural jawline shadow (Christian Gálvez & Roberto Leal)
  if (cfg.stubble) {
    const sb = g.createLinearGradient(0, 155, 0, 238);
    sb.addColorStop(0, 'rgba(58,38,24,0)');
    sb.addColorStop(0.35, 'rgba(58,38,24,0.14)');
    sb.addColorStop(0.8, 'rgba(52,34,22,0.22)');
    sb.addColorStop(1, 'rgba(52,34,22,0.08)');
    g.fillStyle = sb;
    g.beginPath();
    g.ellipse(128, 198, 74, 48, 0, 0, Math.PI * 2);
    g.fill();
  }

  // Eyebrows (expressive, natural arch)
  g.strokeStyle = cfg.brow || '#332014';
  g.lineWidth = cfg.female ? 5.5 : 7.5;
  g.lineCap = 'round';
  // Left brow
  g.beginPath();
  g.moveTo(74, 102); g.quadraticCurveTo(96, 93, 114, 100); g.stroke();
  // Right brow
  g.beginPath();
  g.moveTo(142, 100); g.quadraticCurveTo(160, 93, 182, 102); g.stroke();

  // Eyes (natural almond sclera + warm iris + pupil + catchlight)
  const drawEye = (cx) => {
    g.fillStyle = '#f8f9fc';
    g.beginPath(); g.ellipse(cx, 119, 15, 9.5, 0, 0, Math.PI * 2); g.fill();
    // Upper lash line
    g.strokeStyle = '#22150e';
    g.lineWidth = cfg.female ? 3.5 : 2.6;
    g.beginPath(); g.arc(cx, 121, 14.5, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    // Iris
    g.fillStyle = cfg.eye || '#4a2e1a';
    g.beginPath(); g.arc(cx, 119, 7.2, 0, Math.PI * 2); g.fill();
    // Pupil
    g.fillStyle = '#110b08';
    g.beginPath(); g.arc(cx, 119, 3.6, 0, Math.PI * 2); g.fill();
    // Catchlight
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(cx + 2.5, 116.5, 2.0, 0, Math.PI * 2); g.fill();
  };
  drawEye(95);
  drawEye(161);

  // Nose shading (bridge + subtle nostrils)
  g.strokeStyle = 'rgba(130,78,52,0.38)';
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(128, 116); g.lineTo(126, 146); g.quadraticCurveTo(128, 151, 134, 147); g.stroke();
  g.fillStyle = 'rgba(110,62,40,0.32)';
  g.beginPath(); g.ellipse(121, 149, 4, 2.2, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(135, 149, 4, 2.2, 0, 0, Math.PI * 2); g.fill();

  // Warm natural smile
  if (cfg.grin) {
    // Open charismatic TV presenter smile
    g.fillStyle = '#b95c54';
    g.beginPath();
    g.moveTo(99, 174);
    g.quadraticCurveTo(128, 198, 157, 174);
    g.quadraticCurveTo(128, 181, 99, 174);
    g.fill();
    // Bright teeth strip
    g.fillStyle = '#f6f7fa';
    g.beginPath();
    g.moveTo(104, 176);
    g.quadraticCurveTo(128, 188, 152, 176);
    g.quadraticCurveTo(128, 180, 104, 176);
    g.fill();
  } else {
    g.strokeStyle = cfg.female ? '#c45862' : '#9c5146';
    g.lineWidth = cfg.female ? 5 : 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(104, 176);
    g.quadraticCurveTo(128, 190, 152, 176);
    g.stroke();
  }

  const tex = new T.CanvasTexture(c);
  if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
  tex.minFilter = T.LinearFilter;
  FACE_CACHE.set(key, tex);
  return tex;
}

function buildNaturalPerson(o) {
  o = o || {};
  const g = new T.Group();
  const isChristian = !!o.isChristian;
  const isHost = isChristian || !!o.isHost;
  const skinHex = o.skin || (isChristian ? 0xe6b896 : 0xe4b592);
  const hairHex = o.hair !== undefined ? o.hair : (isChristian ? 0x3b2314 : 0x382416);
  const shirtHex = o.shirt !== undefined ? o.shirt : (isChristian ? 0x1b2133 : 0x2d4a88);
  const pantsHex = o.pants !== undefined ? o.pants : 0x181c26;

  const sk = new T.MeshLambertMaterial({ color: skinHex });
  const sh = new T.MeshLambertMaterial({ color: shirtHex });
  const pa = new T.MeshLambertMaterial({ color: pantsHex });
  const hr = new T.MeshLambertMaterial({ color: hairHex });

  // Torso (anatomically tapered chest + waist)
  const torso = new T.Mesh(new T.CylinderGeometry(0.21, 0.175, 0.58, 12), sh);
  torso.position.y = 1.13;
  torso.scale.set(1.12, 1, 0.72);
  torso.userData.part = 'suit';
  g.add(torso);

  // Shoulders cap for natural silhouette
  const shoulders = new T.Mesh(new T.SphereGeometry(0.225, 12, 8), sh);
  shoulders.position.set(0, 1.37, 0);
  shoulders.scale.set(1.18, 0.36, 0.68);
  shoulders.userData.part = 'suit';
  g.add(shoulders);

  // Tailored shirt collar & tie for hosts (or crisp collar for contestants)
  if (isHost) {
    const whiteMat = new T.MeshLambertMaterial({ color: 0xf4f6fc });
    // Symmetric white dress shirt V-front
    const vs = new T.Shape();
    vs.moveTo(-0.075, 0.13); vs.lineTo(0.075, 0.13); vs.lineTo(0, -0.14); vs.closePath();
    const vShirt = new T.Mesh(new T.ShapeGeometry(vs), whiteMat);
    vShirt.position.set(0, 1.305, 0.148);
    vShirt.userData.part = 'shirt';
    g.add(vShirt);

    // Shirt collar around neck
    const collar = new T.Mesh(new T.CylinderGeometry(0.072, 0.082, 0.055, 10), whiteMat);
    collar.position.set(0, 1.445, 0.008);
    collar.userData.part = 'shirt';
    g.add(collar);

    // Tie (Christian Gálvez classic sleek silk tie)
    if (!o.female) {
      const tieMat = new T.MeshPhongMaterial({ color: o.tie || 0x8f1828, shininess: 45 });
      const knot = new T.Mesh(new T.BoxGeometry(0.038, 0.036, 0.025), tieMat);
      knot.position.set(0, 1.41, 0.142);
      knot.userData.part = 'tie';
      g.add(knot);
      const blade = new T.Mesh(new T.BoxGeometry(0.044, 0.24, 0.015), tieMat);
      blade.position.set(0, 1.28, 0.145);
      blade.userData.part = 'tie';
      g.add(blade);
    }

    // Suit jacket lapels
    const lapelMat = new T.MeshLambertMaterial({ color: new T.Color(shirtHex).multiplyScalar(0.84) });
    for (const sx of [-1, 1]) {
      const lap = new T.Mesh(new T.BoxGeometry(0.055, 0.26, 0.022), lapelMat);
      lap.position.set(sx * 0.078, 1.31, 0.138);
      lap.rotation.z = sx * 0.24;
      lap.userData.part = 'suit';
      g.add(lap);
    }
    // Small black lapel microphone
    const mic = new T.Mesh(new T.CylinderGeometry(0.009, 0.009, 0.022, 8), new T.MeshBasicMaterial({ color: 0x111111 }));
    mic.position.set(-0.085, 1.27, 0.155);
    g.add(mic);
  } else {
    // Neat crew/collar neckline for contestants
    const colM = new T.MeshLambertMaterial({ color: new T.Color(shirtHex).lerp(new T.Color(0xffffff), 0.25) });
    const collar = new T.Mesh(new T.TorusGeometry(0.068, 0.015, 6, 12), colM);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 1.43, 0.01);
    g.add(collar);
  }

  // Neck
  const nk = new T.Mesh(new T.CylinderGeometry(0.052, 0.062, 0.11, 10), sk);
  nk.position.y = 1.48;
  g.add(nk);

  // Head group (allows natural head turning/nodding)
  const headGrp = new T.Group();
  headGrp.position.set(0, 1.635, 0);
  g.add(headGrp);

  const skinCss = '#' + new T.Color(skinHex).getHexString();
  const skinDarkCss = '#' + new T.Color(skinHex).multiplyScalar(0.82).getHexString();
  const browCss = '#' + new T.Color(hairHex).multiplyScalar(0.75).getHexString();
  const faceTex = makeFaceTex({
    skin: skinCss,
    skinDark: skinDarkCss,
    brow: browCss,
    eye: o.eye || (isChristian ? '#422614' : '#3a281a'),
    female: !!o.female || !!o.long,
    grin: isHost || !!o.grin,
    stubble: isChristian || !!o.stubble
  });

  // Base head sphere (slightly oval)
  const headMesh = new T.Mesh(new T.SphereGeometry(0.128, 16, 12), sk);
  headMesh.scale.set(0.92, 1.09, 0.98);
  headGrp.add(headMesh);

  // Curved front face plate with expressive canvas texture (always faces +Z)
  const faceMesh = new T.Mesh(
    new T.SphereGeometry(0.1305, 16, 12, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.22, Math.PI * 0.58),
    new T.MeshLambertMaterial({ map: faceTex, transparent: false })
  );
  faceMesh.scale.set(0.92, 1.09, 0.98);
  faceMesh.rotation.y = 0; // Center of theta [0.18pi..0.82pi] is 0.5pi -> +Z in Three.js SphereGeometry
  headGrp.add(faceMesh);

  // Ears
  for (const sx of [-1, 1]) {
    const ear = new T.Mesh(new T.SphereGeometry(0.024, 8, 6), sk);
    ear.scale.set(0.55, 1.15, 0.8);
    ear.position.set(sx * 0.118, -0.005, -0.005);
    headGrp.add(ear);
  }

  // Sculpted layered hair
  const hairGrp = new T.Group();
  hairGrp.userData.part = 'hair';
  headGrp.add(hairGrp);

  const cap = new T.Mesh(new T.SphereGeometry(0.136, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), hr);
  cap.scale.set(0.95, 1.07, 1.03);
  cap.position.set(0, 0.018, -0.016);
  cap.rotation.x = -0.26;
  cap.userData.part = 'hair';
  hairGrp.add(cap);

  if (isChristian) {
    // Christian Gálvez signature dark-chestnut natural swept wave / slight tupé
    const wave = new T.Mesh(new T.SphereGeometry(0.112, 14, 10), hr);
    wave.scale.set(1.06, 0.52, 0.92);
    wave.position.set(0.008, 0.105, 0.025);
    wave.rotation.set(-0.15, 0.12, -0.08);
    wave.userData.part = 'hair';
    hairGrp.add(wave);

    // Smooth back crown & neatly trimmed temples/sideburns
    const back = new T.Mesh(new T.SphereGeometry(0.126, 12, 10), hr);
    back.scale.set(0.92, 0.96, 0.85);
    back.position.set(0, 0.015, -0.042);
    back.userData.part = 'hair';
    hairGrp.add(back);

    for (const sx of [-1, 1]) {
      const sb = new T.Mesh(new T.CylinderGeometry(0.018, 0.014, 0.065, 8), hr);
      sb.position.set(sx * 0.112, 0.015, 0.005);
      sb.userData.part = 'hair';
      hairGrp.add(sb);
    }
  } else if (o.long || o.female) {
    // Natural layered long/bob hair
    const backHair = new T.Mesh(new T.CylinderGeometry(0.136, 0.158, 0.30, 14, 1, false, Math.PI * 0.25, Math.PI * 1.5), hr);
    backHair.position.set(0, -0.09, -0.025);
    backHair.userData.part = 'hair';
    hairGrp.add(backHair);
    for (const sx of [-1, 1]) {
      const lock = new T.Mesh(new T.CylinderGeometry(0.028, 0.036, 0.24, 8), hr);
      lock.position.set(sx * 0.115, -0.06, 0.032);
      lock.rotation.z = sx * 0.08;
      lock.userData.part = 'hair';
      hairGrp.add(lock);
    }
  } else {
    // Neat modern short hair
    const front = new T.Mesh(new T.SphereGeometry(0.085, 10, 8), hr);
    front.scale.set(1.15, 0.45, 0.8);
    front.position.set(0, 0.11, 0.045);
    front.userData.part = 'hair';
    hairGrp.add(front);
  }
  g.head = headGrp;
  g.hairGrp = hairGrp;

  // Arms + hands
  const armG = new T.CylinderGeometry(0.048, 0.042, 0.48, 10);
  const handG = new T.SphereGeometry(0.038, 8, 6);
  const armL = new T.Group(), armR = new T.Group();
  const aLm = new T.Mesh(armG, sh), aRm = new T.Mesh(armG, sh);
  aLm.position.y = -0.24; aRm.position.y = -0.24;
  aLm.userData.part = 'suit'; aRm.userData.part = 'suit';
  const jG = new T.SphereGeometry(0.054, 10, 8);
  const jL = new T.Mesh(jG, sh), jR = new T.Mesh(jG, sh);
  jL.userData.part = 'suit'; jR.userData.part = 'suit';
  armL.add(jL); armR.add(jR);
  const hLm = new T.Mesh(handG, sk), hRm = new T.Mesh(handG, sk);
  hLm.position.y = -0.47; hRm.position.y = -0.47;
  armL.add(aLm, hLm); armR.add(aRm, hRm);
  armL.position.set(-0.255, 1.36, 0); armR.position.set(0.255, 1.36, 0);
  armL.rotation.z = 0.10; armR.rotation.z = -0.10;
  g.add(armL, armR);
  g.arms = [armL, armR];

  // Legs + shoes
  const legG = new T.CylinderGeometry(0.068, 0.056, 0.50, 10);
  const shoeMat = new T.MeshLambertMaterial({ color: 0x16161a });
  const l1 = new T.Mesh(legG, pa), l2 = new T.Mesh(legG, pa);
  if (o.sit) {
    [l1, l2].forEach((l, i) => {
      l.position.set(i ? 0.105 : -0.105, 0.78, 0.22);
      l.rotation.x = Math.PI / 2;
      g.add(l);
      const shin = new T.Mesh(legG, pa);
      shin.position.set(i ? 0.105 : -0.105, 0.50, 0.44);
      g.add(shin);
    });
    armL.rotation.x = armR.rotation.x = -0.82;
    armL.rotation.z = 0.16; armR.rotation.z = -0.16;
  } else {
    l1.scale.y = l2.scale.y = 1.95;
    l1.position.set(-0.105, 0.50, 0);
    l2.position.set(0.105, 0.50, 0);
    g.add(l1, l2);
    for (const sx of [-0.105, 0.105]) {
      const shoe = new T.Mesh(new T.BoxGeometry(0.09, 0.055, 0.18), shoeMat);
      shoe.position.set(sx, 0.03, 0.04);
      g.add(shoe);
    }
  }

  // Team badge
  if (o.badge) {
    const b = new T.Mesh(
      new T.CylinderGeometry(0.055, 0.055, 0.016, 16),
      new T.MeshPhongMaterial({ color: o.badge, shininess: 80 })
    );
    b.rotation.x = Math.PI / 2;
    b.position.set(0.11, 1.27, 0.165);
    g.add(b);
  }

  if (!o.sit) {
    g.children.forEach(m => {
      if (m !== l1 && m !== l2 && m.position.y > 0.1) m.position.y += 0.14;
    });
  }
  return g;
}

// Replace global person() so any future calls also use the upgraded model
try { person = buildNaturalPerson; } catch(e) {} window.person = buildNaturalPerson;

function upgradeExistingPeople() {
  if (typeof P==='undefined' || !P.root) return;
  const swap = (oldObj, opts) => {
    if (!oldObj) return oldObj;
    const p = buildNaturalPerson(opts);
    p.position.copy(oldObj.position);
    p.rotation.copy(oldObj.rotation);
    p.visible = oldObj.visible;
    if (oldObj.pul) p.pul = oldObj.pul;
    if (oldObj.parent) {
      oldObj.parent.add(p);
      oldObj.parent.remove(oldObj);
    }
    return p;
  };

  // Christian Gálvez (host)
  P.host = swap(P.host, {
    isChristian: true,
    shirt: 0x1b2133,
    pants: 0x151924,
    hair: 0x3b2314,
    tie: 0x8f1828,
    skin: 0xe6b896
  });

  // Equipo Azul (jugador + 2 famosos)
  P.ply  = swap(P.ply,  { sit: true, badge: 0x2a6af0, shirt: 0xeff2fa, hair: 0x2c1d12, skin: 0xe4b592, grin: true });
  P.ply2 = swap(P.ply2, { sit: true, badge: 0x2a6af0, shirt: 0x35469c, hair: 0x6b4423, skin: 0xefc7a4, long: true, female: true });
  P.ply3 = swap(P.ply3, { sit: true, badge: 0x2a6af0, shirt: 0x246b5c, hair: 0x1f1712, skin: 0xd09d74, stubble: true });

  // Equipo Naranja (rival + 2 famosos)
  P.cpu  = swap(P.cpu,  { sit: true, badge: 0xf07a1a, shirt: 0x994932, hair: 0x9c3218, skin: 0xf0c9a6, long: true, female: true });
  P.cpu2 = swap(P.cpu2, { sit: true, badge: 0xf07a1a, shirt: 0x2c364c, hair: 0x1c1816, skin: 0xe2b28e, grin: true });
  P.cpu3 = swap(P.cpu3, { sit: true, badge: 0xf07a1a, shirt: 0x742a46, hair: 0x5c3c22, skin: 0xe5b795, long: true, female: true });

  // Concursante en la silla del Rosco
  P.rosc = swap(P.rosc, { badge: 0x2a6af0, shirt: 0xeff2fa, hair: 0x2c1d12, skin: 0xe4b592, grin: true });

  P.heads = [P.host, P.ply, P.ply2, P.ply3, P.cpu, P.cpu2, P.cpu3, P.rosc];
}

// ---------- 3. PLATÓS BIEN DIFERENCIADOS POR AÑOS Y ETAPAS ----------
const ERA_STYLES = {
  // Telecinco 2007: clásico azul cobalto + plata + esfera roja/naranja
  2007: {
    name: 'Telecinco 2007', bg: 0x0b1a40, fog: 0x0b1a40,
    hemiSky: 0xe8f0ff, hemiGnd: 0x243666, dirCol: 0xffffff, dirInt: 1.55,
    frame: 0xd2d8e4, band: 0x4ea0ff, glow: 0x3a7bff, led: 0x5aa0ff, cring: 0x3f8cff,
    tableFront: 0xc9d2de, tableTop: 0xf6f8fc, glass: 0x6ea0e0,
    flStops: [[0,'#edf2fa'],[.16,'#d8e2f2'],[.19,'#4080ff'],[.22,'#ccd6e6'],[.31,'#5a8cf0'],[.6,'#5c6e92'],[1,'#1c2745']],
    scrBg: ['#3c8dfa','#1a55c8'], scrAccent: '#ff4b5c', scrBallBlue: false,
    wallCols: ['#2c60c8','#173c8a'], wallText: 'PASAPALABRA',
    riserCols: [0x2d4f9a, 0x3a63b8], hostTie: 0x8f1828
  },
  // Telecinco 2011: etapa ROJA y PLATA metálica (muy distintiva)
  2011: {
    name: 'Telecinco 2011', bg: 0x1a0c18, fog: 0x1a0c18,
    hemiSky: 0xfff0f2, hemiGnd: 0x4a1624, dirCol: 0xfff5f0, dirInt: 1.65,
    frame: 0xd41424, band: 0xe82436, glow: 0xff2c3d, led: 0xd91c2b, cring: 0xff3b4a,
    tableFront: 0xd4dae2, tableTop: 0xf8f9fb, glass: 0xb83044,
    flStops: [[0,'#f4f5f8'],[.15,'#dfe3ea'],[.18,'#e01e30'],[.21,'#c6ccd6'],[.30,'#b81828'],[.55,'#545c6c'],[1,'#1e121a']],
    scrBg: ['#a81428','#480818'], scrAccent: '#ff6670', scrBallBlue: false,
    wallCols: ['#d8dde6','#959eab'], wallText: 'SSSS',
    riserCols: [0x6e1826, 0x8c2234], hostTie: 0xd01828
  },
  // Telecinco 2014: etapa AZUL REAL y DORADO HD
  2014: {
    name: 'Telecinco 2014', bg: 0x071848, fog: 0x071848,
    hemiSky: 0xfff6dc, hemiGnd: 0x1b3478, dirCol: 0xfff3d4, dirInt: 1.7,
    frame: 0xdba020, band: 0xffbe2e, glow: 0xffa818, led: 0xf5b828, cring: 0xffc83c,
    tableFront: 0x1c3a88, tableTop: 0xf6f8ff, glass: 0x3b72d6,
    flStops: [[0,'#f7f9ff'],[.15,'#dce8ff'],[.18,'#ffb824'],[.21,'#2856b8'],[.31,'#ffd24a'],[.58,'#1b357a'],[1,'#07143b']],
    scrBg: ['#1d56cc','#082470'], scrAccent: '#ffc838', scrBallBlue: true,
    wallCols: ['#2256be','#0f2d78'], wallText: '2014',
    riserCols: [0x1c3d8a, 0x2a56b5], hostTie: 0xd4961a
  },
  // Telecinco 2017: etapa CIAN HIELO / FUTURISTA
  2017: {
    name: 'Telecinco 2017', bg: 0x031428, fog: 0x031428,
    hemiSky: 0xd4fbff, hemiGnd: 0x0a3858, dirCol: 0xe6fbff, dirInt: 1.65,
    frame: 0x14b8e0, band: 0x22e4ff, glow: 0x00d0ff, led: 0x28e8ff, cring: 0x38ecff,
    tableFront: 0x102844, tableTop: 0xe8faff, glass: 0x1ad4f5,
    flStops: [[0,'#e8fcff'],[.16,'#b8f0ff'],[.19,'#00d4ff'],[.22,'#14426e'],[.32,'#28e8ff'],[.60,'#0b2c4e'],[1,'#031022']],
    scrBg: ['#0ea8d8','#043c6e'], scrAccent: '#5cf2ff', scrBallBlue: true,
    wallCols: ['#0c6e9c','#063454'], wallText: 'PASA',
    riserCols: [0x0c4466, 0x14628c], hostTie: 0x1680b8
  },
  // Telecinco 2019: etapa AZUL ELÉCTRICO y NARANJA VIBRANTE
  2019: {
    name: 'Telecinco 2019', bg: 0x061c5e, fog: 0x061c5e,
    hemiSky: 0xe6f0ff, hemiGnd: 0x2a2a66, dirCol: 0xfff8ef, dirInt: 1.7,
    frame: 0xff7a18, band: 0x2a7bff, glow: 0xff7a18, led: 0xff8c24, cring: 0xff7a18,
    tableFront: 0x183c9e, tableTop: 0xf6f9ff, glass: 0x2f74f0,
    flStops: [[0,'#f4f8ff'],[.15,'#d4e4ff'],[.18,'#2672ff'],[.22,'#1c48b8'],[.31,'#ff7a18'],[.58,'#183688'],[1,'#051446']],
    scrBg: ['#2a7eff','#0c34a6'], scrAccent: '#ff8a24', scrBallBlue: true,
    wallCols: ['#2a74f0','#0d38a8'], wallText: 'PASA',
    riserCols: [0x1c46a8, 0x2b62d4], hostTie: 0xe86814
  },
  // Antena 3 2000 (Silvia Jato): clásico cálido DORADO y AZUL REAL
  2000: {
    name: 'Antena 3 · 2000', bg: 0x0c1442, fog: 0x0c1442,
    hemiSky: 0xfff2cc, hemiGnd: 0x3b2c5c, dirCol: 0xffebba, dirInt: 1.7,
    frame: 0xf0be2c, band: 0xf5c838, glow: 0xffb820, led: 0xf0be2c, cring: 0xffd244,
    tableFront: 0x243478, tableTop: 0xfbf6e8, glass: 0xd4a428,
    flStops: [[0,'#fff8e6'],[.16,'#f0dca8'],[.19,'#e8b020'],[.23,'#243c88'],[.32,'#f2c438'],[.58,'#1b2a66'],[1,'#091036']],
    scrBg: ['#1a3c9e','#0a1a5e'], scrAccent: '#ffd448', scrBallBlue: false,
    wallCols: ['#28449c','#142466'], wallText: 'A300',
    riserCols: [0x223478, 0x344c9e]
  },
  // Antena 3 2002 (Constantino Romero · 🆕 INVENTADO): gala VIOLETA y PLATA
  2002: {
    name: 'Antena 3 · 2002', bg: 0x1c0c3c, fog: 0x1c0c3c,
    hemiSky: 0xf2e4ff, hemiGnd: 0x3e1c68, dirCol: 0xfaefff, dirInt: 1.6,
    frame: 0xa855f7, band: 0xc084fc, glow: 0x9333ea, led: 0xb068f8, cring: 0xc084fc,
    tableFront: 0x381e68, tableTop: 0xf5f0ff, glass: 0x8b46d4,
    flStops: [[0,'#f6f0ff'],[.16,'#e0d0ff'],[.19,'#9333ea'],[.23,'#3e2070'],[.32,'#c084fc'],[.60,'#2a1452'],[1,'#14082c']],
    scrBg: ['#5b21b6','#2e1065'], scrAccent: '#e879f9', scrBallBlue: true,
    wallCols: ['#4c1d95','#2e1065'], wallText: '2002',
    riserCols: [0x4c1d95, 0x6d28d9]
  },
  // Antena 3 2006 (Jaime Cantizano · 🆕 INVENTADO): ESMERALDA y TURQUESA
  2006: {
    name: 'Antena 3 · 2006', bg: 0x05282c, fog: 0x05282c,
    hemiSky: 0xdcfef8, hemiGnd: 0x0c4a48, dirCol: 0xeefffc, dirInt: 1.65,
    frame: 0x14b8a6, band: 0x2dd4bf, glow: 0x0d9488, led: 0x2dd4bf, cring: 0x5eead4,
    tableFront: 0x104c50, tableTop: 0xecfdf8, glass: 0x14b8a6,
    flStops: [[0,'#ecfdf8'],[.16,'#bbf7ec'],[.19,'#14b8a6'],[.23,'#115e59'],[.32,'#2dd4bf'],[.60,'#0d3d42'],[1,'#041f24']],
    scrBg: ['#0f766e','#063d3d'], scrAccent: '#5eead4', scrBallBlue: true,
    wallCols: ['#0f766e','#084745'], wallText: '2006',
    riserCols: [0x0f5c5c, 0x147a7a]
  },
  // Antena 3 2020/2023 (Roberto Leal): ZAFIRO PROFUNDO y NARANJA ATRESMEDIA
  2020: {
    name: 'Antena 3 · 2020', bg: 0x051038, fog: 0x051038,
    hemiSky: 0xe8f2ff, hemiGnd: 0x182866, dirCol: 0xfff8f0, dirInt: 1.7,
    frame: 0xff6a00, band: 0x2080ff, glow: 0xff6a00, led: 0xff6a00, cring: 0xff7818,
    tableFront: 0x0e225c, tableTop: 0xf4f8ff, glass: 0x1d68e0,
    flStops: [[0,'#eef5ff'],[.15,'#cfe2ff'],[.18,'#ff6a00'],[.21,'#0f2c78'],[.31,'#2480ff'],[.58,'#0a1d54'],[1,'#040c2c']],
    scrBg: ['#0e48c8','#051b64'], scrAccent: '#ff7010', scrBallBlue: true,
    wallCols: ['#103e9e','#082064'], wallText: 'A320',
    riserCols: [0x0e2d78, 0x1642a8]
  },
  2023: {
    name: 'Antena 3 · 2023', bg: 0x041242, fog: 0x041242,
    hemiSky: 0xeef5ff, hemiGnd: 0x1b3078, dirCol: 0xffffff, dirInt: 1.72,
    frame: 0xff7810, band: 0x3898ff, glow: 0xff7810, led: 0x3898ff, cring: 0xff8220,
    tableFront: 0x102a6e, tableTop: 0xf8fbff, glass: 0x2478f0,
    flStops: [[0,'#f2f7ff'],[.15,'#d6e8ff'],[.18,'#2480ff'],[.21,'#ff6a00'],[.31,'#1844a8'],[.58,'#0c2262'],[1,'#040e34']],
    scrBg: ['#1456d8','#062070'], scrAccent: '#ff8020', scrBallBlue: true,
    wallCols: ['#164cb8','#0a2678'], wallText: 'A323',
    riserCols: [0x103488, 0x1c52c0]
  },
  // Antena 3 2026: LUMINOSO AZUL CIELO y BLANCO CRISTAL
  2026: {
    name: 'Antena 3 · 2026', bg: 0x1b6ed6, fog: 0x1b6ed6,
    hemiSky: 0xffffff, hemiGnd: 0x3c8ee8, dirCol: 0xffffff, dirInt: 1.85,
    frame: 0xff8818, band: 0x6ce0ff, glow: 0xff8818, led: 0x6ce0ff, cring: 0x80e8ff,
    tableFront: 0xdfeafa, tableTop: 0xffffff, glass: 0x56c4ff,
    flStops: [[0,'#ffffff'],[.16,'#e4f2ff'],[.19,'#38b4ff'],[.22,'#ff8418'],[.32,'#82d4ff'],[.60,'#2678d8'],[1,'#144ca8']],
    scrBg: ['#38a8ff','#1464d8'], scrAccent: '#ff9628', scrBallBlue: true,
    wallCols: ['#42a4f5','#1c6ed6'], wallText: '2026',
    riserCols: [0x2472cc, 0x3a94e8]
  }
};

const TEX46 = {};
function getEraTextures(yr, st) {
  if (TEX46[yr]) return TEX46[yr];
  // Floor texture (512x512 — crisp & 4x lighter VRAM than 1024x1024 for Redmi A2!)
  const fl = cv(512, 512, (g, w) => {
    const c = w / 2;
    const gr = g.createRadialGradient(c, c, 0, c, c, c);
    st.flStops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr; g.fillRect(0, 0, w, w);
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3;
    for (const r of [0.20, 0.32, 0.43]) {
      g.beginPath(); g.arc(c, c, c * r, 0, Math.PI * 2); g.stroke();
    }
  });
  // Screen texture (512x256 — crisp & lightweight)
  const scr = cv(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, st.scrBg[0]); gr.addColorStop(1, st.scrBg[1]);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // Concentric accent halo
    g.strokeStyle = st.scrAccent; g.globalAlpha = 0.38; g.lineWidth = 6;
    g.beginPath(); g.arc(w / 2, h / 2, h * 0.42, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(w / 2, h / 2, h * 0.48, 0, Math.PI * 2); g.stroke();
    // Subtle background letters
    g.globalAlpha = 0.22;
    const L = 'PASAPALABRA';
    for (let i = 0; i < 48; i++) {
      ftxt(g, L[i % L.length], rnd(0, w), rnd(0, h), rnd(12, 26), '#ffffff');
    }
    g.globalAlpha = 1;
    // No pintar «Pasapalabra» aquí: el título oficial es el plano P.ttl delante de la bola 3D.
    // scrBall lo dibujaba otra vez en la textura y el logo salía duplicado.
  });
  // Wall texture (256x128)
  const wall = cv(256, 128, (g, w, h) => {
    const L = st.wallText || 'PASA';
    for (let i = 0; i < 4; i++) {
      const x = i * 64;
      const gr = g.createLinearGradient(x, 0, x + 64, h);
      gr.addColorStop(0, st.wallCols[0]); gr.addColorStop(1, st.wallCols[1]);
      g.fillStyle = gr; g.fillRect(x + 2, 2, 60, h - 4);
      g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 2;
      g.strokeRect(x + 3, 3, 58, h - 6);
      ftxt(g, L[i % L.length], x + 32, h / 2, 54, 'rgba(255,255,255,0.42)', 'center', 56, 0);
    }
  });
  wall.wrapS = T.RepeatWrapping;
  wall.repeat.set(-6, 1);
  return TEX46[yr] = { fl, scr, wall };
}

function applyEraStyle46(year) {
  const yr = ERA_STYLES[year] ? year : 2007;
  const st = ERA_STYLES[yr];
  if (typeof P==='undefined' || !P.fl || typeof S==='undefined') return;

  const tx = getEraTextures(yr, st);
  P.fl.material.map = tx.fl; P.fl.material.needsUpdate = true;
  P.scr.material.map = tx.scr; P.scr.material.needsUpdate = true;
  if (!tx.side) {
    tx.side = cv(512, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, st.scrBg[0]); gr.addColorStop(1, st.scrBg[1]);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.globalAlpha = 0.18;
      const L = 'PASAPALABRA';
      for (let i = 0; i < 36; i++) ftxt(g, L[i % L.length], rnd(0, w), rnd(0, h), rnd(12, 24), '#ffffff');
      g.globalAlpha = 1;
      scrBall(g, w, h, st.scrBallBlue);
    });
  }
  (P.sideS || []).forEach(m => { m.material.map = tx.side; m.material.needsUpdate = true; });
  (P.walls || []).forEach(m => { m.material.map = tx.wall; m.material.needsUpdate = true; });

  if (S.background && S.background.isColor) S.background.setHex(st.bg);
  if (S.fog) S.fog.color.setHex(st.fog);

  // Update lights
  S.traverse(o => {
    if (o.isHemisphereLight) {
      o.color.setHex(st.hemiSky);
      o.groundColor.setHex(st.hemiGnd);
    } else if (o.isDirectionalLight) {
      o.color.setHex(st.dirCol);
      o.intensity = st.dirInt;
    }
  });

  // Update desk accents, frame, ceiling ring, table front & glass, and risers
  if (P.frame && P.frame.material) P.frame.material.color.setHex(st.frame);
  if (P.band && P.band.material) P.band.material.color.setHex(st.band);
  if (P.glow && P.glow.material) P.glow.material.color.setHex(st.glow);
  if (P.led && P.led.material) P.led.material.color.setHex(st.led);
  if (P.cring && P.cring.material) P.cring.material.color.setHex(st.cring);

  // Recolor table body & audience risers cleanly
  let riserIdx = 0;
  P.root.traverse(o => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    if (o.geometry && o.geometry.type === 'CylinderGeometry') {
      const p = o.geometry.parameters;
      if (p && Math.abs(p.radiusTop - 3.6) < 0.05 && p.openEnded) {
        o.material.color.setHex(st.tableFront);
      }
    } else if (o.geometry && o.geometry.type === 'RingGeometry') {
      const p = o.geometry.parameters;
      if (p && Math.abs(p.innerRadius - 2.45) < 0.05) {
        o.material.color.setHex(st.tableTop);
      } else if (p && p.innerRadius > 8) {
        o.material.color.setHex(st.riserCols[riserIdx++ % 2]);
      }
    } else if (o.geometry && o.geometry.type === 'CircleGeometry') {
      const p = o.geometry.parameters;
      if (p && Math.abs(p.radius - 2.45) < 0.05) {
        o.material.color.setHex(st.glass);
      }
    }
  });

  try { applyA3CurrentStudio46(isA3Current46(yr)); } catch (e) { console.error('a3studio46:', e); }

  // Update Christian's tie color on Telecinco eras
  if (P.host && st.hostTie) {
    P.host.traverse(o => {
      if (o.isMesh && o.userData.part === 'tie' && o.material && o.material.color) {
        o.material.color.setHex(st.hostTie);
      }
    });
  }
}

// Wrap applyPlato & look12 so every era switch gets the full v0.46 studio transformation
if (typeof applyPlato === 'function') {
  const _ap = applyPlato;
  applyPlato = function(y) {
    _ap.apply(this, arguments);
    const activeYr = (typeof OPT!=='undefined' && OPT.a3 && ERA_STYLES[+OPT.a3]) ? +OPT.a3 : (+y || 2007);
    applyEraStyle46(activeYr);
  };
}
if (typeof look12 === 'function') {
  const _lk = look12;
  look12 = function(y) {
    _lk.apply(this, arguments);
    if (y && ERA_STYLES[+y]) {
      applyEraStyle46(+y);
    } else {
      applyEraStyle46(+(typeof OPT!=='undefined' && OPT.plato) || 2007);
    }
  };
}

// ---------- 4. OPTIMIZACIÓN DE ESPECIALES (CACHÉ DE TEXTURAS TH6) Y REDMI A2 ----------
try {
  if ((typeof TH6!=='undefined'?TH6:null) && typeof TH6.emoji === 'function') {
    const _em = TH6.emoji;
    const _emTex = new Map();
    TH6.emoji = function(ch) {
      if (_emTex.has(ch)) {
        const mat = new T.SpriteMaterial({ map: _emTex.get(ch), transparent: true, depthWrite: false });
        return new T.Sprite(mat);
      }
      const sp = _em.call(this, ch);
      if (sp && sp.material && sp.material.map) _emTex.set(ch, sp.material.map);
      return sp;
    };
  }
} catch (e) { console.error('v046 th6:', e); }

// Cap pixel ratio conservatively on low-core devices (Redmi A2)
try {
  if ((typeof R!=='undefined'?R:null) && typeof R.setPixelRatio === 'function') {
    const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || Math.min(screen.width, screen.height) <= 540;
    if (lowEnd) R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.0));
  }
} catch (e) {}


// ---------- 6. TARIMA Y ATRILES DE EL ROSCO (delante de la pantalla gigante) ----------
const ROSCO_ATRIL46 = { built: false, orange: null, on: false };
function letterStemTex(color) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 512);
  const rows = ['PA', 'SA', 'PA', 'LA', 'BRA'];
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 78px Arial, sans-serif';
  rows.forEach((s, i) => {
    const y = 58 + i * 98;
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(255,255,255,0.85)';
    g.lineWidth = 10;
    g.strokeText(s, 128, y);
    g.fillStyle = color;
    g.fillText(s, 128, y);
  });
  const t = new T.CanvasTexture(c);
  if (T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace;
  t.minFilter = T.LinearFilter;
  return t;
}
function makeAtril(kind) {
  const cyan = kind === 'blue';
  const col = cyan ? 0x3ad4ff : 0xff8a1a;
  const colCss = cyan ? '#2ec8ff' : '#ff8a12';
  const g = new T.Group();
  const glow = new T.MeshBasicMaterial({ color: col });
  const metal = new T.MeshPhongMaterial({ color: 0xd5dde8, shininess: 90, specular: 0xffffff });
  const white = new T.MeshPhongMaterial({ color: 0xf7fbff, shininess: 70, specular: 0xffffff });

  const base = new T.Mesh(new T.CylinderGeometry(0.42, 0.48, 0.10, 20), glow);
  base.position.y = 0.05;
  g.add(base);
  const baseRim = new T.Mesh(new T.TorusGeometry(0.46, 0.025, 6, 20), metal);
  baseRim.rotation.x = Math.PI / 2;
  baseRim.position.y = 0.10;
  g.add(baseRim);

  const stem = new T.Mesh(new T.BoxGeometry(0.46, 1.05, 0.10), new T.MeshLambertMaterial({ color: cyan ? 0x1490c8 : 0xd86a10 }));
  stem.position.y = 0.62;
  g.add(stem);
  const tex = letterStemTex(colCss);
  const faceMat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const face = new T.Mesh(new T.PlaneGeometry(0.44, 1.02), faceMat);
  face.position.set(0, 0.62, 0.056);
  g.add(face);
  const back = face.clone();
  back.position.z = -0.056;
  back.rotation.y = Math.PI;
  g.add(back);

  const top = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.05, 22), white);
  top.position.y = 1.18;
  g.add(top);
  const ring = new T.Mesh(new T.TorusGeometry(0.32, 0.024, 6, 22), glow);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.21;
  g.add(ring);
  return g;
}
function buildRoscoStage46() {
  if (ROSCO_ATRIL46.built || typeof P === 'undefined' || !P.root) return;
  const root = new T.Group();
  root.name = 'roscoStage46';
  // Tarima ovalada blanca con borde plateado, delante de la pantalla gigante (z=-11)
  const plat = new T.Group();
  plat.position.set(0, 0, -7.55);
  plat.scale.set(1.55, 1, 1.0);
  const body = new T.Mesh(new T.CylinderGeometry(2.15, 2.22, 0.28, 36), new T.MeshPhongMaterial({ color: 0xf4f7fb, shininess: 40 }));
  body.position.y = 0.14;
  plat.add(body);
  const rim = new T.Mesh(new T.TorusGeometry(2.18, 0.055, 8, 40), new T.MeshPhongMaterial({ color: 0xd8dee8, shininess: 120, specular: 0xffffff }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.28;
  plat.add(rim);
  const lip = new T.Mesh(new T.CylinderGeometry(2.24, 2.24, 0.05, 36), new T.MeshPhongMaterial({ color: 0xc5ceda, shininess: 110 }));
  lip.position.y = 0.03;
  plat.add(lip);
  root.add(plat);

  const left = makeAtril('blue');
  left.position.set(-1.15, 0.28, -7.25);
  const right = makeAtril('orange');
  right.position.set(1.15, 0.28, -7.25);
  root.add(left, right);
  P.root.add(root);
  P.roscoStage46 = root;
  ROSCO_ATRIL46.built = true;

  // Segundo concursante (naranja), de pie detrás de su atril
  if (!ROSCO_ATRIL46.orange && typeof buildNaturalPerson === 'function') {
    const o = buildNaturalPerson({ shirt: 0x2a3144, pants: 0x1a1d26, hair: 0x1c1816, skin: 0xe2b28e, badge: 0xf07a1a });
    o.visible = false;
    P.root.add(o);
    ROSCO_ATRIL46.orange = o;
    P.roscOrange46 = o;
  }
}
ROSCO_ATRIL46.turn = 0;

function placeRoscoContestants46(on) {
  ROSCO_ATRIL46.on = !!on;
  if (P.rStool) P.rStool.visible = false;
  if (!on) {
    if (P.rosc) { P.rosc.visible = false; P.rosc.scale.setScalar(1); }
    if (ROSCO_ATRIL46.orange) { ROSCO_ATRIL46.orange.visible = false; ROSCO_ATRIL46.orange.scale.setScalar(1); }
    return;
  }
  if (P.host) P.host.visible = false;
  // Concursantes de pie detrás de sus atriles, MIRANDO HACIA DELANTE (hacia la mesa/cámara), con la pantalla gigante detrás
  if (P.rosc) {
    P.rosc.visible = true;
    P.rosc.position.set(-1.15, 0.28, -7.72);
    P.rosc.scale.setScalar(1.18);
    P.rosc.rotation.set(0, 0, 0);
  }
  if (ROSCO_ATRIL46.orange) {
    ROSCO_ATRIL46.orange.visible = true;
    ROSCO_ATRIL46.orange.position.set(1.15, 0.28, -7.72);
    ROSCO_ATRIL46.orange.scale.setScalar(1.18);
    ROSCO_ATRIL46.orange.rotation.set(0, 0, 0);
  }
}

function frameRoscoShot46(teamOverride) {
  if (typeof SHOTS === 'undefined' || !SHOTS.rosco) return;
  if (teamOverride !== undefined) ROSCO_ATRIL46.turn = teamOverride ? 1 : 0;
  // Plano medio / primer plano directo al concursante activo frente a la pantalla gigante, con el Rosco rodeando su cabeza y busto
  const tx = ROSCO_ATRIL46.turn === 1 ? 1.15 : -1.15;
  SHOTS.rosco.p.set(tx, 2.12, -4.55);
  SHOTS.rosco.l.set(tx, 2.10, -7.72);
  SHOTS.rosco.f = 31;
  SHOTS.rosco.dr = 0.012;
}

if (typeof roscoPerson === 'function') {
  roscoPerson = function(team) {
    ROSCO_ATRIL46.turn = team ? 1 : 0;
    frameRoscoShot46(ROSCO_ATRIL46.turn);
    // Keep Blue contestant at left blue atril and Orange contestant at right orange atril without swapping shirts
    if (P.rosc) {
      P.rosc.visible = true;
      P.rosc.rotation.set(0, 0, 0);
    }
    if (ROSCO_ATRIL46.orange) {
      ROSCO_ATRIL46.orange.visible = true;
      ROSCO_ATRIL46.orange.rotation.set(0, 0, 0);
    }
  };
}

if (typeof roscoGraf === 'function') {
  const _rg46 = roscoGraf;
  roscoGraf = function() {
    const g = _rg46.apply(this, arguments);
    try {
      // Añadir aro de puntos luminosos alrededor del reloj de segundos (como en la tele)
      if (g.tm && !g.tm._dots46) {
        const dotGeo = new T.CircleGeometry(3.1, 8);
        const dotMat = new T.MeshBasicMaterial({ color: 0xeaf6ff });
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const d = new T.Mesh(dotGeo, dotMat);
          d.position.set(Math.cos(a) * 58, Math.sin(a) * 58, 12);
          g.tm.add(d);
        }
        g.tm._dots46 = true;
      }
      // Colocar aciertos ARRIBA y segundos ABAJO a la izquierda del Rosco (limpio sobre los botones inferiores)
      const origPlace = g.place;
      g.place = () => {
        if (origPlace) origPlace();
        const lx = -GW / 2 + 195;
        if (g.ac) { g.ac.position.set(lx, -88, 0); g.ac.scale.setScalar(1.05); }
        if (g.tm) { g.tm.position.set(lx, -162, 0); g.tm.scale.setScalar(0.92); }
      };
      g.place();
    } catch (e) { console.error('roscoGraf46:', e); }
    return g;
  };
}

if (typeof setPeople === 'function') {
  const _sp46 = setPeople;
  setPeople = function(rosco) {
    const r = _sp46.apply(this, arguments);
    try { buildRoscoStage46(); placeRoscoContestants46(!!rosco); } catch (e) { console.error('rosco stage', e); }
    return r;
  };
}
if (typeof cut === 'function') {
  const _cut46 = cut;
  cut = function(n) {
    if (n === 'rosco') { try { frameRoscoShot46(); } catch (e) {} }
    return _cut46.apply(this, arguments);
  };
}


// ---------- 7. PLATÓ REAL ANTENA 3 (2020 / 2023 / 2026) + FIX SOLAPE UI ----------
(function injectUiOverlapFix46() {
  if (document.getElementById('v46-ui-fix')) return;
  const st = document.createElement('style');
  st.id = 'v46-ui-fix';
  st.textContent = `
    body.e30 #skip, body.title44 #skip {
      top: auto !important;
      bottom: 2.4vh !important;
      right: auto !important;
      left: calc(1.5vw + 104px) !important;
      z-index: 41 !important;
    }
    body.e30 #chatToggle37, body.title44 #chatToggle37 {
      left: calc(1.5vw + 218px) !important;
      bottom: 2.4vh !important;
      z-index: 42 !important;
      padding: 7px 13px !important;
      white-space: nowrap !important;
    }
    body.e30 #sub, #sub { bottom: 14.5vh !important; max-width: 78vw !important; z-index: 39 !important; }
  `;
  document.head.appendChild(st);
})();

const A3_CUR46 = {
  built: false,
  group: null,
  baseMeshes: null,
  tex: null,
  beams: [],
  active: false
};

function isA3Current46(yr) {
  const n = +yr;
  return n === 2020 || n === 2023 || n === 2026;
}

function mkCanvasTex46(w, h, drawFn, repeatX, repeatY) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  drawFn(g, w, h);
  const t = new T.CanvasTexture(c);
  if (T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace;
  t.minFilter = T.LinearFilter;
  t.magFilter = T.LinearFilter;
  if (repeatX !== undefined) {
    t.wrapS = T.RepeatWrapping;
    t.wrapT = T.ClampToEdgeWrapping;
    t.repeat.set(repeatX, repeatY || 1);
  }
  return t;
}

function getA3CurrentTextures46() {
  if (A3_CUR46.tex) return A3_CUR46.tex;

  // 1. Suelo azul marino brillante con bandas curvas blancas y grandes letras contorneadas
  const floor = mkCanvasTex46(768, 768, (g, w) => {
    const cx = w / 2, cy = w / 2;
    const gr = g.createRadialGradient(cx, cy, w * 0.04, cx, cy, w * 0.5);
    gr.addColorStop(0.00, '#1e62e6');
    gr.addColorStop(0.24, '#1349c4');
    gr.addColorStop(0.52, '#0a2f94');
    gr.addColorStop(0.82, '#061c62');
    gr.addColorStop(1.00, '#030e36');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);

    // Subtle specular sheen rays
    g.save();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + 0.3;
      const lg = g.createLinearGradient(cx, cy, cx + Math.cos(a) * w * 0.5, cy + Math.sin(a) * w * 0.5);
      lg.addColorStop(0, 'rgba(120,210,255,0.12)');
      lg.addColorStop(1, 'rgba(120,210,255,0)');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, w * 0.5, a - 0.14, a + 0.14);
      g.closePath();
      g.fill();
    }
    g.restore();

    // Bandas curvas blancas brillantes (P.fl radio=30m => r_px = (r_m / 60) * w)
    g.strokeStyle = 'rgba(235, 248, 255, 0.80)';
    g.lineWidth = 3.5;
    for (const r of [0.102, 0.136, 0.168, 0.215]) {
      g.beginPath();
      g.arc(cx, cy, w * r, 0, Math.PI * 2);
      g.stroke();
    }
    g.strokeStyle = 'rgba(90, 200, 255, 0.42)';
    g.lineWidth = 8;
    for (const r of [0.118, 0.152]) {
      g.beginPath();
      g.arc(cx, cy, w * r, 0, Math.PI * 2);
      g.stroke();
    }

    // Grandes letras contorneadas en blanco (P A S A P A L A B R A) en el anillo azul visible (r ~ 7.1m => 0.118*w)
    const letters = 'PASAPALABRA';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    for (let i = 0; i < letters.length; i++) {
      const a = (i / letters.length) * Math.PI * 2 + 0.12;
      const rr = w * 0.119;
      g.save();
      g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      g.rotate(a + Math.PI / 2);
      g.font = '900 34px Arial, sans-serif';
      g.strokeStyle = 'rgba(255,255,255,0.94)';
      g.lineWidth = 2.6;
      g.strokeText(letters[i], 0, 0);
      g.fillStyle = 'rgba(140,220,255,0.16)';
      g.fillText(letters[i], 0, 0);
      g.restore();
    }
    // Segundo anillo de letras grandes en la zona frontal abierta del suelo (r ~ 9.6m => 0.160*w)
    for (let i = 0; i < letters.length; i++) {
      const a = (i / letters.length) * Math.PI * 2 - 0.18;
      const rr = w * 0.160;
      g.save();
      g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      g.rotate(a + Math.PI / 2);
      g.font = '900 42px Arial, sans-serif';
      g.strokeStyle = 'rgba(235,248,255,0.85)';
      g.lineWidth = 3.0;
      g.strokeText(letters[i], 0, 0);
      g.restore();
    }
  });

  // 2. Pantalla gigante cian luminosa con rosco de puntos blancos + un solo logo «Pasapalabra» naranja/amarillo
  const screen = mkCanvasTex46(768, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#2cd0ff');
    gr.addColorStop(0.45, '#128cf2');
    gr.addColorStop(1.0, '#0748b8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Central bright cyan radial glow
    const rg = g.createRadialGradient(w / 2, h / 2, 14, w / 2, h / 2, h * 0.72);
    rg.addColorStop(0.0, 'rgba(180,245,255,0.58)');
    rg.addColorStop(0.45, 'rgba(40,195,255,0.22)');
    rg.addColorStop(1.0, 'rgba(8,60,160,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);

    // Subtle luminous light streaks
    g.strokeStyle = 'rgba(200,245,255,0.18)';
    g.lineWidth = 2;
    for (let x = 24; x < w; x += 48) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }

    // Rosco de 25 puntos blancos luminosos
    const cx = w / 2, cy = h / 2, rr = h * 0.36;
    g.strokeStyle = 'rgba(255,255,255,0.25)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 25; i++) {
      const a = (i / 25) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      const dg = g.createRadialGradient(px, py, 1, px, py, 11);
      dg.addColorStop(0, '#ffffff');
      dg.addColorStop(0.55, 'rgba(210,245,255,0.92)');
      dg.addColorStop(1, 'rgba(120,220,255,0)');
      g.fillStyle = dg;
      g.beginPath(); g.arc(px, py, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(px, py, 5.2, 0, Math.PI * 2); g.fill();
    }

    // Un solo logo «Pasapalabra» limpio en naranja/amarillo brillante
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 84px Arial, sans-serif';
    g.shadowColor = 'rgba(0, 28, 90, 0.72)';
    g.shadowBlur = 16;
    g.shadowOffsetY = 5;
    g.lineJoin = 'round';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 8;
    g.strokeText('Pasapalabra', cx, cy + 4);
    const tg = g.createLinearGradient(0, cy - 38, 0, cy + 44);
    tg.addColorStop(0.0, '#ffe45c');
    tg.addColorStop(0.45, '#ff9d18');
    tg.addColorStop(1.0, '#ff5e00');
    g.fillStyle = tg;
    g.fillText('Pasapalabra', cx, cy + 4);
    g.restore();
  });

  // 3. Tapa redonda de la mesa central: mitad izquierda NARANJA, mitad derecha AZUL CELESTE/CIAN, barras radiales + centro celeste brillante
  const deskTop = mkCanvasTex46(512, 512, (g, w) => {
    const cx = w / 2, cy = w / 2, R = w * 0.49;
    g.clearRect(0, 0, w, w);

    // Outer white/silver ring
    g.fillStyle = '#eef4fb';
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#aeb9c9';
    g.lineWidth = 5;
    g.stroke();

    const rOut = R * 0.92;
    const rIn = R * 0.54;

    // Left semicircle (-x -> canvas left, PI/2..3*PI/2): VIVID ORANGE
    const gOr = g.createRadialGradient(cx, cy, rIn, cx, cy, rOut);
    gOr.addColorStop(0.0, '#ffba3c');
    gOr.addColorStop(0.45, '#ff7d0a');
    gOr.addColorStop(1.0, '#e85500');
    g.fillStyle = gOr;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, rOut, Math.PI / 2, Math.PI * 1.5);
    g.closePath();
    g.fill();

    // Right semicircle (+x -> canvas right, -PI/2..PI/2): VIVID CYAN / SKY BLUE
    const gCy = g.createRadialGradient(cx, cy, rIn, cx, cy, rOut);
    gCy.addColorStop(0.0, '#96f0ff');
    gCy.addColorStop(0.45, '#1ac4ff');
    gCy.addColorStop(1.0, '#008be8');
    g.fillStyle = gCy;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, rOut, -Math.PI / 2, Math.PI / 2);
    g.closePath();
    g.fill();

    // Radial luminous bars across both arcs
    const N = 36;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const isSplit = Math.abs(Math.cos(a)) < 0.05;
      g.strokeStyle = isSplit ? '#ffffff' : 'rgba(255,255,255,0.58)';
      g.lineWidth = isSplit ? 7 : 3;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (rIn + 2), cy + Math.sin(a) * (rIn + 2));
      g.lineTo(cx + Math.cos(a) * (rOut - 2), cy + Math.sin(a) * (rOut - 2));
      g.stroke();
    }

    // Concentric luminous ring inside the radial band
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, (rIn + rOut) * 0.5, 0, Math.PI * 2); g.stroke();

    // Inner metallic/white separator ring
    g.fillStyle = '#e8f1fa';
    g.beginPath(); g.arc(cx, cy, rIn, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#9aa8bc';
    g.lineWidth = 4;
    g.stroke();

    // Bright cyan/sky-blue circular center
    const rCore = R * 0.46;
    const gCore = g.createRadialGradient(cx, cy, 4, cx, cy, rCore);
    gCore.addColorStop(0.0, '#d8faff');
    gCore.addColorStop(0.45, '#4ee0ff');
    gCore.addColorStop(0.85, '#08a8f4');
    gCore.addColorStop(1.0, '#0078d4');
    g.fillStyle = gCore;
    g.beginPath(); g.arc(cx, cy, rCore, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.85)';
    g.lineWidth = 4;
    g.beginPath(); g.arc(cx, cy, rCore * 0.82, 0, Math.PI * 2); g.stroke();
  });

  // 4. Borde luminoso lateral de la tapa (mitad naranja, mitad celeste)
  const deskEdge = mkCanvasTex46(256, 32, (g, w, h) => {
    g.fillStyle = '#ff7b00';
    g.fillRect(0, 0, w / 2, h);
    g.fillStyle = '#1cc8ff';
    g.fillRect(w / 2, 0, w / 2, h);
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, 4);
    g.fillRect(0, h - 4, w, 4);
  });

  // 5. Base cilíndrica con lamas verticales blancas/luminosas
  const deskSlats = mkCanvasTex46(256, 128, (g, w, h) => {
    g.fillStyle = '#1c3460';
    g.fillRect(0, 0, w, h);
    const cols = 16;
    const sw = w / cols;
    for (let i = 0; i < cols; i++) {
      const x = i * sw;
      const lg = g.createLinearGradient(x, 0, x + sw, 0);
      lg.addColorStop(0.0, '#96aac4');
      lg.addColorStop(0.2, '#ffffff');
      lg.addColorStop(0.75, '#eef6ff');
      lg.addColorStop(1.0, '#7890b2');
      g.fillStyle = lg;
      g.fillRect(x + 2, 4, sw - 4, h - 8);
    }
    // Soft top & bottom glow strip
    g.fillStyle = 'rgba(190,235,255,0.55)';
    g.fillRect(0, 0, w, 5);
    g.fillRect(0, h - 5, w, 5);
  }, 5, 1);

  // 6. Borde metálico de la tarima central con «Pasapalabra» pintado
  const platRim = mkCanvasTex46(512, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#dfe6ef');
    gr.addColorStop(0.5, '#b6c2d2');
    gr.addColorStop(1.0, '#8d9bb0');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, 4);
    g.fillRect(0, h - 3, w, 3);
    g.font = '800 28px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fillText('Pasapalabra', w * 0.25, h * 0.54);
    g.fillText('Pasapalabra', w * 0.75, h * 0.54);
  }, 4, 1);

  // 7. 3 paneles LED verticales azul celeste/cian
  const vPanel = mkCanvasTex46(128, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#68e8ff');
    gr.addColorStop(0.35, '#1ebcff');
    gr.addColorStop(0.75, '#0a7ae6');
    gr.addColorStop(1.0, '#074cb8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    // Vertical glowing scanlines & subtle dots
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(w * 0.14, 0, 4, h);
    g.fillRect(w * 0.82, 0, 3, h);
    g.strokeStyle = 'rgba(255,255,255,0.38)';
    g.lineWidth = 3;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = 'rgba(255,255,255,0.45)';
    for (let y = 36; y < h - 20; y += 44) {
      g.beginPath(); g.arc(w * 0.5, y, 6, 0, Math.PI * 2); g.fill();
    }
  });

  // 8. Túnel oscuro de lamas verticales del arco circular
  const tunnel = mkCanvasTex46(256, 128, (g, w, h) => {
    g.fillStyle = '#070c1a';
    g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      g.fillStyle = '#18243c';
      g.fillRect(x + 2, 0, 9, h);
      g.fillStyle = 'rgba(130,210,255,0.28)';
      g.fillRect(x + 2, 0, 2, h);
    }
  }, 4, 1);

  // 9. Rótulo «pasapalabra» en naranja brillante coronando el arco
  const archSign = mkCanvasTex46(512, 128, (g, w, h) => {
    g.fillStyle = '#0c1836';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ff8a18';
    g.lineWidth = 6;
    g.strokeRect(5, 5, w - 10, h - 10);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 72px Arial, sans-serif';
    g.shadowColor = '#ff6a00';
    g.shadowBlur = 18;
    const tg = g.createLinearGradient(0, 20, 0, h - 20);
    tg.addColorStop(0, '#ffd24c');
    tg.addColorStop(0.5, '#ff8810');
    tg.addColorStop(1, '#ff5200');
    g.fillStyle = tg;
    g.fillText('pasapalabra', w / 2, h / 2 + 2);
  });

  // 10. Banda LED panorámica NARANJA superior con el bote (1.024.000 €)
  const jackpotBand = mkCanvasTex46(1024, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#ff8f1c');
    gr.addColorStop(0.45, '#ff6800');
    gr.addColorStop(1.0, '#d94800');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle curved LED panel seams
    g.fillStyle = 'rgba(40,12,0,0.28)';
    for (let x = 0; x < w; x += 256) g.fillRect(x, 0, 4, h);
    // Top/bottom bright LED strips
    g.fillStyle = 'rgba(255,235,190,0.85)';
    g.fillRect(0, 0, w, 6);
    g.fillRect(0, h - 6, w, 6);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = 'rgba(90,22,0,0.65)';
    g.shadowBlur = 10;
    g.fillStyle = '#ffffff';
    g.font = '900 72px Arial, sans-serif';
    g.fillText('1.024.000 €', w * 0.25, h * 0.54);
    g.font = '800 34px Arial, sans-serif';
    g.fillStyle = '#fff0c8';
    g.fillText('BOTE', w * 0.57, h * 0.54);
    g.fillStyle = '#ffffff';
    g.font = '900 68px Arial, sans-serif';
    g.fillText('1.024.000 €', w * 0.80, h * 0.54);
  }, -4, 1);

  // 11. Barandilla delantera de cristal semitransparente con «pasapalabra» grabado
  const glassRail = mkCanvasTex46(512, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, 'rgba(220,245,255,0.44)');
    gr.addColorStop(0.5, 'rgba(130,205,255,0.24)');
    gr.addColorStop(1.0, 'rgba(170,225,255,0.38)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.75)';
    g.fillRect(0, 0, w, 4);
    g.fillRect(0, h - 4, w, 4);
    g.font = '800 38px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(255,255,255,0.62)';
    g.fillText('pasapalabra', w * 0.25, h * 0.54);
    g.fillText('pasapalabra', w * 0.75, h * 0.54);
  }, -3, 1);

  // 12. Paredes luminosas azul/blanco detrás de las gradas
  const wall = mkCanvasTex46(256, 128, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 64;
      const gr = g.createLinearGradient(x, 0, x, h);
      gr.addColorStop(0, '#5ac8ff');
      gr.addColorStop(0.5, '#1974e6');
      gr.addColorStop(1, '#0b3c9e');
      g.fillStyle = gr;
      g.fillRect(x + 2, 2, 60, h - 4);
      g.fillStyle = 'rgba(255,255,255,0.32)';
      g.fillRect(x + 28, 8, 8, h - 16);
    }
  }, -6, 1);

  return A3_CUR46.tex = {
    floor, screen, deskTop, deskEdge, deskSlats, platRim,
    vPanel, tunnel, archSign, jackpotBand, glassRail, wall
  };
}

function captureBaseTableMeshes46() {
  if (A3_CUR46.baseMeshes || typeof P === 'undefined' || !P.root) return;
  const list = [];
  for (const o of P.root.children) {
    if (!o.isMesh || !o.geometry) continue;
    const p = o.geometry.parameters || {};
    const t = o.geometry.type;
    if (
      o === P.led || o === P.band || o === P.glow ||
      (t === 'CylinderGeometry' && (Math.abs((p.radiusTop || 0) - 5.6) < 0.05 || Math.abs((p.radiusTop || 0) - 3.6) < 0.05 || Math.abs((p.radiusTop || 0) - 2.48) < 0.05)) ||
      (t === 'RingGeometry' && Math.abs((p.innerRadius || 0) - 2.45) < 0.05) ||
      (t === 'TorusGeometry' && Math.abs((p.radius || 0) - 3.64) < 0.05) ||
      (t === 'CircleGeometry' && Math.abs((p.radius || 0) - 2.45) < 0.05)
    ) {
      list.push(o);
    }
  }
  A3_CUR46.baseMeshes = list;
}

function buildA3CurrentStudio46() {
  if (A3_CUR46.built || typeof P === 'undefined' || !P.root) return;
  captureBaseTableMeshes46();
  const tx = getA3CurrentTextures46();
  const g = new T.Group();
  g.name = 'a3CurrentStudio46';

  const metalMat = new T.MeshPhongMaterial({ color: 0xd6dfe9, shininess: 110, specular: 0xffffff });
  const whiteGloss = new T.MeshPhongMaterial({ color: 0xf7fbff, shininess: 70, specular: 0xffffff });

  // ===== 1. MESA CENTRAL REDONDA ICÓNICA DE ANTENA 3 =====
  // Tarima circular blanca con borde metálico gris/plateado y «Pasapalabra»
  const plat = new T.Mesh(
    new T.CylinderGeometry(5.55, 5.55, 0.24, 56),
    [new T.MeshBasicMaterial({ map: tx.platRim }), whiteGloss, whiteGloss]
  );
  plat.position.y = -0.10;
  g.add(plat);
  const platLip = new T.Mesh(new T.TorusGeometry(5.56, 0.045, 6, 64), metalMat);
  platLip.rotation.x = Math.PI / 2;
  platLip.position.y = 0.025;
  g.add(platLip);
  const platGlow = new T.Mesh(new T.TorusGeometry(5.60, 0.04, 6, 64), new T.MeshBasicMaterial({ color: 0x5ae2ff }));
  platGlow.rotation.x = Math.PI / 2;
  platGlow.position.y = -0.20;
  g.add(platGlow);

  // Base cilíndrica con lamas verticales blancas/luminosas
  const baseBody = new T.Mesh(
    new T.CylinderGeometry(3.40, 3.34, 0.96, 52, 1, true),
    new T.MeshBasicMaterial({ map: tx.deskSlats })
  );
  baseBody.position.y = 0.50;
  g.add(baseBody);
  const basePlinth = new T.Mesh(new T.TorusGeometry(3.42, 0.055, 8, 56), metalMat);
  basePlinth.rotation.x = Math.PI / 2;
  basePlinth.position.y = 0.05;
  g.add(basePlinth);
  const upperCollar = new T.Mesh(new T.CylinderGeometry(3.56, 3.44, 0.09, 52, 1, true), metalMat);
  upperCollar.position.y = 0.96;
  g.add(upperCollar);

  // Tapa redonda dividida en dos arcos luminosos (izquierda NARANJA, derecha AZUL CELESTE/CIAN) + centro celeste
  const topDisc = new T.Mesh(
    new T.CircleGeometry(3.66, 60),
    new T.MeshBasicMaterial({ map: tx.deskTop })
  );
  topDisc.rotation.x = -Math.PI / 2;
  topDisc.position.y = 1.05;
  g.add(topDisc);

  const edgeStrip = new T.Mesh(
    new T.CylinderGeometry(3.67, 3.67, 0.085, 56, 1, true),
    new T.MeshBasicMaterial({ map: tx.deskEdge })
  );
  edgeStrip.position.y = 1.005;
  edgeStrip.rotation.y = Math.PI; // align left half orange (-x) and right half cyan (+x)
  g.add(edgeStrip);

  const topRim = new T.Mesh(new T.TorusGeometry(3.67, 0.036, 8, 64), metalMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.052;
  g.add(topRim);

  // Taburetes altos modernos negros giratorios (respaldo curvo + aro reposapiés cromado en los 6 asientos)
  if (P.seats) {
    const bkMat = new T.MeshPhongMaterial({ color: 0x16181e, shininess: 60 });
    const backGeo = new T.CylinderGeometry(0.27, 0.27, 0.20, 14, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
    const footGeo = new T.TorusGeometry(0.19, 0.014, 6, 16);
    for (const side of ['b', 'o']) {
      for (const [sx, sz] of (P.seats[side] || [])) {
        const sg = new T.Group();
        sg.position.set(sx, 0, sz);
        sg.lookAt(0, 0, sz * 0.5);
        const back = new T.Mesh(backGeo, bkMat);
        back.position.set(0, 0.94, -0.02);
        back.rotation.y = Math.PI;
        sg.add(back);
        const foot = new T.Mesh(footGeo, metalMat);
        foot.rotation.x = Math.PI / 2;
        foot.position.y = 0.28;
        sg.add(foot);
        g.add(sg);
      }
    }
  }

  // ===== 2. 3 PANELES LED VERTICALES AZUL CELESTE/CIAN A LA DERECHA DE LA PANTALLA GIGANTE =====
  const vpFrameMat = new T.MeshPhongMaterial({ color: 0xcbd6e6, shininess: 90 });
  const vpScreenMat = new T.MeshBasicMaterial({ map: tx.vPanel });
  const vpConfigs = [
    [7.45, 3.60, -10.55, -0.24],
    [8.55, 3.60, -9.90, -0.36],
    [9.60, 3.60, -9.12, -0.48]
  ];
  for (const [px, py, pz, ry] of vpConfigs) {
    const pg = new T.Group();
    pg.position.set(px, py, pz);
    pg.rotation.y = ry;
    const fr = new T.Mesh(new T.BoxGeometry(0.96, 6.40, 0.14), vpFrameMat);
    fr.position.z = -0.08;
    const sc = new T.Mesh(new T.PlaneGeometry(0.84, 6.22), vpScreenMat);
    pg.add(fr, sc);
    g.add(pg);
  }

  // ===== 3. ARCO CIRCULAR LUMINOSO DOBLE DE ENTRADA (FONDO-DERECHA DE LA MESA CENTRAL) =====
  const arch = new T.Group();
  arch.position.set(7.55, 0, -4.15);
  arch.lookAt(0, 0, 0);

  const whiteGlowMat = new T.MeshBasicMaterial({ color: 0xffffff });
  const cyanHaloMat = new T.MeshBasicMaterial({ color: 0xaef0ff });
  const outerRing = new T.Mesh(new T.TorusGeometry(2.35, 0.15, 10, 44), whiteGlowMat);
  outerRing.position.y = 2.25;
  arch.add(outerRing);
  const haloRing = new T.Mesh(new T.TorusGeometry(2.53, 0.045, 8, 44), cyanHaloMat);
  haloRing.position.y = 2.25;
  arch.add(haloRing);
  const innerRing = new T.Mesh(new T.TorusGeometry(1.92, 0.10, 10, 44), new T.MeshBasicMaterial({ color: 0xeefaff }));
  innerRing.position.y = 2.25;
  arch.add(innerRing);

  // Túnel oscuro con lamas verticales detrás del arco
  const tun = new T.Mesh(
    new T.CylinderGeometry(2.14, 2.14, 1.4, 32, 1, true),
    new T.MeshBasicMaterial({ map: tx.tunnel, side: T.BackSide })
  );
  tun.rotation.x = Math.PI / 2;
  tun.position.set(0, 2.25, -0.70);
  arch.add(tun);
  const tunBack = new T.Mesh(new T.CircleGeometry(2.20, 28), new T.MeshBasicMaterial({ color: 0x050914, side: T.DoubleSide }));
  tunBack.position.set(0, 2.25, -0.72);
  arch.add(tunBack);
  // Base oscura para apoyar el arco limpiamente en el suelo
  const archBase = new T.Mesh(new T.BoxGeometry(4.3, 0.16, 2.7), new T.MeshLambertMaterial({ color: 0x0b1634 }));
  archBase.position.set(0, 0.08, -1.15);
  arch.add(archBase);

  // Rótulo «pasapalabra» en naranja brillante coronando el arco
  const signBack = new T.Mesh(new T.BoxGeometry(3.6, 0.78, 0.16), new T.MeshLambertMaterial({ color: 0x0c1836 }));
  signBack.position.set(0, 4.78, 0.08);
  arch.add(signBack);
  const signFace = new T.Mesh(new T.PlaneGeometry(3.52, 0.72), new T.MeshBasicMaterial({ map: tx.archSign }));
  signFace.position.set(0, 4.78, 0.17);
  arch.add(signFace);
  g.add(arch);

  // ===== 4. BANDA LED PANORÁMICA NARANJA SUPERIOR CON EL BOTE =====
  const jBand = new T.Mesh(
    new T.CylinderGeometry(14.5, 14.5, 1.55, 56, 1, true),
    new T.MeshBasicMaterial({ map: tx.jackpotBand, side: T.BackSide })
  );
  jBand.position.y = 7.92;
  jBand.rotation.y = Math.PI;
  g.add(jBand);
  const bandTrimMat = new T.MeshBasicMaterial({ color: 0xffd28a });
  for (const ty of [7.14, 8.70]) {
    const tr = new T.Mesh(new T.TorusGeometry(14.44, 0.045, 6, 64), bandTrimMat);
    tr.rotation.x = Math.PI / 2;
    tr.position.y = ty;
    g.add(tr);
  }

  // Focos blancos cruzando en haces suaves
  const beamMat = new T.MeshBasicMaterial({
    color: 0xf4faff, transparent: true, opacity: 0.075,
    blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide
  });
  const beamGeo = new T.ConeGeometry(1.35, 10.8, 12, 1, true);
  beamGeo.translate(0, -5.4, 0);
  const beamCfg = [
    [-6.5, 10.1, -6.5, 0.25, -0.34],
    [6.5, 10.1, -6.5, 0.25, 0.34],
    [-8.0, 10.1, 1.5, -0.15, -0.40],
    [8.0, 10.1, 1.5, -0.15, 0.40],
    [-3.0, 10.1, -8.8, 0.32, -0.18],
    [3.0, 10.1, -8.8, 0.32, 0.18]
  ];
  for (const [bx, by, bz, rx, rz] of beamCfg) {
    const bm = new T.Mesh(beamGeo, beamMat);
    bm.position.set(bx, by, bz);
    bm.rotation.set(rx, 0, rz);
    g.add(bm);
    A3_CUR46.beams.push({ mesh: bm, rx, rz });
  }

  // ===== 5. BARANDILLA DELANTERA DE CRISTAL SEMITRANSPARENTE CON «pasapalabra» GRABADO =====
  const glassMat = new T.MeshBasicMaterial({
    map: tx.glassRail, transparent: true, opacity: 0.92,
    depthWrite: false, side: T.DoubleSide
  });
  // Left audience arc + right audience arcs (split cleanly around the entry arch)
  const railArcs = [
    [Math.PI * 0.58, Math.PI * 1.22],
    [-Math.PI * 0.22, Math.PI * 0.04],
    [Math.PI * 0.31, Math.PI * 0.42]
  ];
  for (const [a0, a1] of railArcs) {
    const glassPanel = new T.Mesh(
      new T.CylinderGeometry(8.72, 8.72, 0.88, 28, 1, true, Math.PI / 2 + a0, a1 - a0),
      glassMat
    );
    glassPanel.position.y = 0.62;
    glassPanel.rotation.y = Math.PI;
    g.add(glassPanel);

    const rail = new T.Mesh(new T.TorusGeometry(8.72, 0.032, 6, 36, a1 - a0), metalMat);
    rail.rotation.x = -Math.PI / 2;
    rail.rotation.z = a0;
    rail.position.y = 1.07;
    g.add(rail);
  }

  g.visible = false;
  P.root.add(g);
  P.a3Studio46 = g;
  A3_CUR46.group = g;
  A3_CUR46.built = true;
}

function applyA3CurrentStudio46(on) {
  if (typeof P === 'undefined' || !P.root) return;
  if (on && !A3_CUR46.built) buildA3CurrentStudio46();
  A3_CUR46.active = !!on;

  if (A3_CUR46.group) A3_CUR46.group.visible = !!on;
  if (A3_CUR46.baseMeshes) {
    for (const m of A3_CUR46.baseMeshes) m.visible = !on;
  }

  // Hide legacy v20a3.js SET group (which has .ring) so it never collides with our exact Antena 3 set
  for (const o of P.root.children) {
    if (o && o.isGroup && o.ring && o !== A3_CUR46.group) {
      if (on) o.visible = false;
    }
  }

  // Mask/restore audience instances standing directly behind the circular entry arch
  if (P.aud && P.audM && P.audM.length >= 3) {
    if (!A3_CUR46.audSaved) {
      A3_CUR46.audSaved = [];
      const m = new T.Matrix4();
      for (let i = 0; i < P.aud.length; i++) {
        const p = P.aud[i];
        // Arch sits at (8.65, 0, -4.75) facing origin; mask all audience rows behind the arch angular sector
        const ang = Math.atan2(-p.z, p.x);
        if (ang > Math.PI * 0.05 && ang < Math.PI * 0.30) {
          const saved = P.audM.map(im => { const c = new T.Matrix4(); im.getMatrixAt(i, c); return c; });
          A3_CUR46.audSaved.push({ i, saved });
        }
      }
    }
    const zeroM = new T.Matrix4().makeScale(0, 0, 0);
    for (const entry of A3_CUR46.audSaved) {
      P.audM.forEach((im, k) => {
        im.setMatrixAt(entry.i, on ? zeroM : entry.saved[k]);
      });
    }
    P.audM.forEach(im => { im.instanceMatrix.needsUpdate = true; });
  }

  // Avoid duplicate logo / Telecinco floating ball (including ballG9 & flo) / old mini side screens on Antena 3 2020-2026
  const famActive = !!(window.F16 && F16._want);
  const ballObjs = [P.ttl, P.ballG, P.ball, P.sphere, P.ballG9, P.ball9, P.ballL9, P.flo];
  if (on) {
    const tx = getA3CurrentTextures46();
    if (P.fl && P.fl.material) { P.fl.material.map = tx.floor; P.fl.material.needsUpdate = true; }
    if (P.scr && P.scr.material) { P.scr.material.map = tx.screen; P.scr.material.needsUpdate = true; }
    (P.walls || []).forEach(m => { if (m && m.material) { m.material.map = tx.wall; m.material.needsUpdate = true; } });
    if (P.frame && P.frame.material) P.frame.material.color.setHex(0xd6e2f2);
    if (P.cring && P.cring.material) P.cring.material.color.setHex(0xe8f6ff);
    ballObjs.forEach(o => { if (o) o.visible = false; });
    (P.sideS || []).forEach(m => { if (m) m.visible = false; });
  } else {
    if (!famActive) {
      ballObjs.forEach(o => { if (o) o.visible = true; });
    }
    (P.sideS || []).forEach(m => { if (m) m.visible = true; });
  }
}

// ---------- 5. ARRANQUE Y ANIMACIÓN SUTIL DE PERSONAJES ----------

// ---------- 8. RECUENTO DE MARCADORES REAL DE TV (TRAS CADA PRUEBA + PUNTUAL EN EL ROSCO) ----------
const TRIAL_NAMES46 = {
  u4: 'UNA DE CUATRO',
  pista: 'LA PISTA',
  sopa: 'SOPA DE LETRAS',
  donde: '¿DÓNDE ESTÁN?',
  escalera: 'LA ESCALERA',
  pulsador: 'EL PULSADOR',
  cruzadas: 'PALABRAS CRUZADAS',
  cruz: 'PALABRAS CRUZADAS',
  depar: 'DE PAR EN PAR',
  antes: 'ANTES Y DESPUÉS',
  imposible: 'PALABRA IMPOSIBLE',
  quees: '¿QUÉ ES QUÉ?',
  he: 'HE DICHO',
  pinta: 'PINTA BIEN',
  suena: 'ME SUENA',
  ristra: 'LA RISTRA'
};

const ROSCO_LETTERS46 = ['A','B','C','D','E','F','G','H','I','J','L','M','N','Ñ','O','P','Q','R','S','T','U','V','X','Y','Z'];

const ROSCO_STATE46 = {
  team: 0,
  lastTeam: -1,
  started: false,
  states: [Array(25).fill(0), Array(25).fill(0)],
  secs: [120, 120],
  lapDone: [false, false],
  pendingRecap: null
};

(function injectRecuentoStyles46() {
  if (document.getElementById('v46-recuento-css')) return;
  const st = document.createElement('style');
  st.id = 'v46-recuento-css';
  st.textContent = [
    '#recuento46{position:fixed;inset:0;pointer-events:none;z-index:38;display:none;font-family:"Segoe UI",Roboto,Arial,sans-serif;user-select:none;}',
    '#recuento46.show{display:block;animation:rec46In .28s ease-out both;}',
    '@keyframes rec46In{from{opacity:0;transform:scale(.96);}to{opacity:1;transform:scale(1);}}',
    /* Mode A: Post-trial scoreboard recap (faithful to TV orange + blue glowing dotted medals) */
    '.rec46-trial-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:14px 16px 152px 16px;}',
    '.rec46-top-pill{background:linear-gradient(180deg,rgba(12,35,95,.92),rgba(7,21,62,.95));border:2px solid rgba(110,195,255,.85);border-radius:999px;padding:6px 20px;box-shadow:0 4px 18px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.3);text-align:center;}',
    '.rec46-top-title{color:#fff;font-weight:900;font-size:14px;letter-spacing:1.2px;text-transform:uppercase;text-shadow:0 1px 3px rgba(0,0,0,.7);}',
    '.rec46-top-sub{color:#8cd4ff;font-weight:700;font-size:11px;letter-spacing:.9px;text-transform:uppercase;margin-top:1px;}',
    '.rec46-medals{display:flex;align-items:flex-end;justify-content:center;gap:34px;margin-bottom:4px;}',
    '.rec46-medal-col{display:flex;flex-direction:column;align-items:center;gap:5px;}',
    '.rec46-delta{font-size:12px;font-weight:900;padding:2px 10px;border-radius:999px;letter-spacing:.4px;box-shadow:0 2px 8px rgba(0,0,0,.45);}',
    '.rec46-delta.bl{background:linear-gradient(180deg,#38bdf8,#0284c7);color:#fff;border:1.5px solid #e0f2fe;}',
    '.rec46-delta.or{background:linear-gradient(180deg,#fbbf24,#ea580c);color:#fff;border:1.5px solid #fef3c7;}',
    '.rec46-delta.zero{opacity:.65;}',
    '.rec46-circle{position:relative;width:104px;height:104px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 22px rgba(0,0,0,.62),0 0 18px rgba(255,255,255,.22);}',
    '.rec46-circle.bl{background:radial-gradient(circle at 32% 28%,#4aa8ff 0%,#1d63e0 55%,#0e3896 100%);border:3px solid #93d5ff;}',
    '.rec46-circle.or{background:radial-gradient(circle at 32% 28%,#ffbd42 0%,#f57314 55%,#b83c05 100%);border:3px solid #ffe08a;}',
    '.rec46-circle svg.rec46-dots{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);}',
    '.rec46-num{position:relative;z-index:2;color:#fff;font-size:44px;font-weight:900;line-height:1;text-shadow:0 3px 6px rgba(0,0,0,.55),0 0 2px rgba(0,0,0,.7);}',
    '.rec46-team-tag{color:#fff;font-weight:900;font-size:12px;letter-spacing:1px;padding:2px 12px;border-radius:999px;text-transform:uppercase;box-shadow:0 2px 8px rgba(0,0,0,.5);}',
    '.rec46-team-tag.bl{background:rgba(20,76,196,.92);border:1.5px solid #7dd3fc;}',
    '.rec46-team-tag.or{background:rgba(208,76,12,.92);border:1.5px solid #fcd34d;}',

    /* Mode B: Punctual El Rosco split-screen recap (faithful to TV blue left / orange right dual Rosco) */
    '.rec46-rosco-wrap{position:absolute;inset:12px 16px 58px 16px;display:flex;flex-direction:column;gap:6px;}',
    '.rec46-rosco-hdr{display:flex;align-items:center;justify-content:center;gap:10px;}',
    '.rec46-rosco-split{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
    '.rec46-panel{position:relative;border-radius:10px;overflow:hidden;background:transparent;box-shadow:0 8px 26px rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;}',
    '.rec46-panel.bl{border:4px solid #38bdf8;}',
    '.rec46-panel.or{border:4px solid #fb923c;}',
    '.rec46-panel-bgtxt{position:absolute;top:-8px;font-weight:900;font-size:74px;letter-spacing:-2px;color:rgba(255,255,255,.16);pointer-events:none;white-space:nowrap;}',
    '.rec46-panel.bl .rec46-panel-bgtxt{right:-6px;}',
    '.rec46-panel.or .rec46-panel-bgtxt{left:-6px;}',
    '.rec46-corner{position:absolute;top:10px;display:flex;align-items:center;gap:6px;z-index:4;}',
    '.rec46-panel.bl .rec46-corner{right:10px;flex-direction:row;}',
    '.rec46-panel.or .rec46-corner{left:10px;flex-direction:row;}',
    '.rec46-sec-badge{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:21px;font-weight:900;text-shadow:0 2px 4px rgba(0,0,0,.5);box-shadow:0 3px 10px rgba(0,0,0,.45);}',
    '.rec46-sec-badge.bl{background:radial-gradient(circle at 30% 25%,#4fb3ff,#1456d4 70%,#0b3188);border:2.5px solid #bae6fd;}',
    '.rec46-sec-badge.or{background:radial-gradient(circle at 30% 25%,#ffc04d,#f26f12 70%,#a83a06);border:2.5px solid #fde68a;}',
    '.rec46-hit-badge{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#ffffff,#e5eefc);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.4);}',
    '.rec46-hit-badge.bl{color:#1249ba;border:2.5px solid #38bdf8;}',
    '.rec46-hit-badge.or{color:#d9530f;border:2.5px solid #fb923c;}',
    '.rec46-miss-pill{position:absolute;bottom:8px;font-size:11px;font-weight:800;color:#fff;padding:2px 9px;border-radius:999px;background:rgba(8,22,58,.78);border:1px solid rgba(255,255,255,.35);z-index:4;display:flex;align-items:center;gap:6px;}',
    '.rec46-miss-dot{width:8px;height:8px;border-radius:50%;display:inline-block;}',
    '.rec46-rosco-svg{width:min(86%,275px);height:min(86%,275px);position:relative;z-index:3;transform:translateY(-7%);filter:drop-shadow(0 3px 8px rgba(0,0,0,.45));}',
    '.rec46-turn-pill{background:linear-gradient(180deg,#f59e0b,#d97706);color:#fff;font-size:11px;font-weight:900;letter-spacing:.7px;padding:4px 12px;border-radius:999px;border:1.5px solid #fef3c7;text-transform:uppercase;box-shadow:0 3px 10px rgba(0,0,0,.45);}',
    '.rec46-turn-pill.bl{background:linear-gradient(180deg,#38bdf8,#1d4ed8);border-color:#e0f2fe;}'
  ].join('\n');
  document.head.appendChild(st);
})();

function getRecuentoRoot46() {
  let el = document.getElementById('recuento46');
  if (!el) {
    el = document.createElement('div');
    el.id = 'recuento46';
    document.body.appendChild(el);
  }
  return el;
}


const REC46_SPLIT = { on: false, camB: null, camO: null, hidden: [], rawRender: null };

function ensureRecCams46() {
  if (!REC46_SPLIT.camB && typeof cam !== 'undefined') {
    REC46_SPLIT.camB = cam.clone();
    REC46_SPLIT.camO = cam.clone();
  }
}

function aimRecCam46(c, team, aspect) {
  const tx = team === 1 ? 1.15 : -1.15;
  c.position.set(tx, 2.05, -4.15);
  c.lookAt(tx, 2.28, -7.72);
  c.fov = 34;
  c.aspect = aspect;
  c.updateProjectionMatrix();
}

function panelRect46(el, canvas) {
  const cr = canvas.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return {
    x: r.left - cr.left,
    y: cr.bottom - r.bottom,
    w: r.width,
    h: r.height
  };
}

function renderRoscoSplit46() {
  if (!REC46_SPLIT.on || typeof R === 'undefined' || typeof S === 'undefined') return false;
  const left = document.querySelector('#recuento46 .rec46-panel.bl');
  const right = document.querySelector('#recuento46 .rec46-panel.or');
  if (!left || !right) return false;
  ensureRecCams46();
  const canvas = R.domElement;
  const Wcss = canvas.clientWidth || canvas.width;
  const Hcss = canvas.clientHeight || canvas.height;

  // Fondo: el plató 3D real con la cámara actual (se ve en los márgenes)
  R.setScissorTest(false);
  R.setViewport(0, 0, Wcss, Hcss);
  REC46_SPLIT.rawRender(S, cam);

  const halves = [[left, REC46_SPLIT.camB, 0], [right, REC46_SPLIT.camO, 1]];
  R.setScissorTest(true);
  for (let i = 0; i < halves.length; i++) {
    const el = halves[i][0], c = halves[i][1], team = halves[i][2];
    const rc = panelRect46(el, canvas);
    if (rc.w < 4 || rc.h < 4) continue;
    aimRecCam46(c, team, rc.w / rc.h);
    R.setViewport(rc.x, rc.y, rc.w, rc.h);
    R.setScissor(rc.x, rc.y, rc.w, rc.h);
    REC46_SPLIT.rawRender(S, c);
  }
  R.setScissorTest(false);
  R.setViewport(0, 0, Wcss, Hcss);
  return true;
}

function startRoscoSplit46() {
  try { buildRoscoStage46(); } catch (e) {}
  try { placeRoscoContestants46(true); } catch (e) {}
  if (typeof P !== 'undefined') {
    if (P.rosc) P.rosc.visible = true;
    if (ROSCO_ATRIL46.orange) ROSCO_ATRIL46.orange.visible = true;
  }
  // Ocultar el Rosco 3D de grafismo y sus marcadores para que no se dupliquen sobre las mitades
  REC46_SPLIT.hidden = [];
  if (typeof G !== 'undefined') {
    G.children.forEach(ch => {
      if (ch && ch.visible) {
        REC46_SPLIT.hidden.push(ch);
        ch.visible = false;
      }
    });
  }
  REC46_SPLIT.on = true;
  installSplitRenderHook46();
}

function stopRoscoSplit46() {
  REC46_SPLIT.on = false;
  REC46_SPLIT.hidden.forEach(ch => { ch.visible = true; });
  REC46_SPLIT.hidden = [];
}

function installSplitRenderHook46() {
  if (typeof R === 'undefined' || R.__rec46SplitHook) return;
  R.__rec46SplitHook = true;
  const _render = R.render.bind(R);
  REC46_SPLIT.rawRender = _render;
  R.render = function(scene, camera) {
    if (REC46_SPLIT.on && typeof S !== 'undefined' && scene === S && camera === cam) {
      try { if (renderRoscoSplit46()) return; } catch (e) { console.error(e); }
    }
    return _render(scene, camera);
  };
}

function hideRecuento46() {
  stopRoscoSplit46();
  const el = document.getElementById('recuento46');
  if (el) {
    el.classList.remove('show');
    el.innerHTML = '';
  }
}

function makeDottedRingSvg46(color) {
  let dots = '';
  const n = 28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = 58 + Math.cos(a) * 53;
    const y = 58 + Math.sin(a) * 53;
    dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="' + color + '" opacity="0.95"/>';
  }
  return '<svg class="rec46-dots" viewBox="0 0 116 116" aria-hidden="true">' + dots + '</svg>';
}

function makeRoscoSvg46(states, team) {
  // Solo el aro de 25 letras del Rosco; dentro se ven los personajes 3D reales del juego
  let svg = '<svg class="rec46-rosco-svg" viewBox="0 0 260 260" aria-hidden="true">';
  for (let i = 0; i < 25; i++) {
    const a = (i / 25) * Math.PI * 2 - Math.PI / 2;
    const cx = 130 + Math.cos(a) * 107;
    const cy = 130 + Math.sin(a) * 107;
    const st = (states && states[i]) || 0;
    const fill = st === 1 ? '#18b84e' : (st === 2 ? '#e02828' : '#1854c8');
    svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="11.2" fill="' + fill + '" stroke="#ffffff" stroke-width="1.8"/>';
    svg += '<text x="' + cx.toFixed(1) + '" y="' + (cy + 4.2).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="900">' + ROSCO_LETTERS46[i] + '</text>';
  }
  svg += '</svg>';
  return svg;
}

async function showTrialRecuento46(rid, opts) {
  const o = opts || {};
  const bTot = Math.max(0, Math.round(o.blueTotal ?? (typeof GAME !== 'undefined' ? GAME.sec[0] : 0)));
  const oTot = Math.max(0, Math.round(o.orangeTotal ?? (typeof GAME !== 'undefined' ? GAME.sec[1] : 0)));
  const bDelta = Math.max(0, Math.round(o.blueDelta ?? 0));
  const oDelta = Math.max(0, Math.round(o.orangeDelta ?? 0));
  const bPrev = Math.max(0, Math.round(o.bluePrev ?? (bTot - bDelta)));
  const oPrev = Math.max(0, Math.round(o.orangePrev ?? (oTot - oDelta)));
  const tName = o.trialName || TRIAL_NAMES46[o.trialId] || '';
  const dur = o.durationMs || 3200;

  if (typeof cut === 'function' && !o.keepCamera) {
    try { cut('team_b'); } catch (e) {}
  }
  const root = getRecuentoRoot46();
  root.innerHTML =
    '<div class="rec46-trial-wrap">' +
      '<div class="rec46-top-pill">' +
        '<div class="rec46-top-title">RECUENTO DE MARCADORES</div>' +
        (tName ? '<div class="rec46-top-sub">TRAS ' + tName + '</div>' : '') +
      '</div>' +
      '<div class="rec46-medals">' +
        '<div class="rec46-medal-col">' +
          '<div class="rec46-delta bl' + (bDelta > 0 ? '' : ' zero') + '">' + (bDelta > 0 ? '+' + bDelta + ' s' : '0 s') + '</div>' +
          '<div class="rec46-circle bl">' + makeDottedRingSvg46('#d8f3ff') + '<span class="rec46-num" id="rec46NumB">' + bPrev + '</span></div>' +
          '<div class="rec46-team-tag bl">EQUIPO AZUL</div>' +
        '</div>' +
        '<div class="rec46-medal-col">' +
          '<div class="rec46-delta or' + (oDelta > 0 ? '' : ' zero') + '">' + (oDelta > 0 ? '+' + oDelta + ' s' : '0 s') + '</div>' +
          '<div class="rec46-circle or">' + makeDottedRingSvg46('#fff2b2') + '<span class="rec46-num" id="rec46NumO">' + oPrev + '</span></div>' +
          '<div class="rec46-team-tag or">EQUIPO NARANJA</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  root.classList.add('show');

  try { if (typeof sfx === 'function') sfx('ok'); } catch (e) {}
  if (typeof hostSay === 'function' && !o.silent) {
    hostSay('Recuento: equipo <b>azul ' + bTot + ' s</b> y equipo <b>naranja ' + oTot + ' s</b>.');
  }

  // Smooth count-up animation over 800ms
  const elB = document.getElementById('rec46NumB');
  const elO = document.getElementById('rec46NumO');
  const steps = 16;
  for (let s = 1; s <= steps; s++) {
    if (rid !== undefined && typeof RUN !== 'undefined' && rid !== RUN) { hideRecuento46(); return; }
    const k = s / steps;
    if (elB) elB.textContent = String(Math.round(bPrev + (bTot - bPrev) * k));
    if (elO) elO.textContent = String(Math.round(oPrev + (oTot - oPrev) * k));
    await new Promise(r => setTimeout(r, 45));
  }
  if (elB) elB.textContent = String(bTot);
  if (elO) elO.textContent = String(oTot);

  if (o.stayOpen) return;
  const remain = Math.max(400, dur - steps * 45);
  const t0 = performance.now();
  while (performance.now() - t0 < remain) {
    if (rid !== undefined && typeof RUN !== 'undefined' && rid !== RUN) break;
    await new Promise(r => setTimeout(r, 80));
  }
  hideRecuento46();
  if (typeof say === 'function' && !o.silent) say();
}

async function showRoscoRecuento46(rid, opts) {
  const o = opts || {};
  const stB = o.blueStates || ROSCO_STATE46.states[0];
  const stO = o.orangeStates || ROSCO_STATE46.states[1];
  const secB = Math.max(0, Math.round(o.blueSecs ?? ROSCO_STATE46.secs[0]));
  const secO = Math.max(0, Math.round(o.orangeSecs ?? ROSCO_STATE46.secs[1]));
  const hitsB = stB.filter(x => x === 1).length;
  const missB = stB.filter(x => x === 2).length;
  const hitsO = stO.filter(x => x === 1).length;
  const missO = stO.filter(x => x === 2).length;
  const nextTeam = o.nextTeam ?? ROSCO_STATE46.team;
  const title = o.isLap ? 'FIN DE VUELTA · EL ROSCO' : 'RECUENTO DE MARCADORES · EL ROSCO';
  const dur = o.durationMs || 3200;

  startRoscoSplit46();
  const root = getRecuentoRoot46();
  root.innerHTML =
    '<div class="rec46-rosco-wrap">' +
      '<div class="rec46-rosco-hdr">' +
        '<div class="rec46-top-pill" style="padding:4px 16px;">' +
          '<div class="rec46-top-title" style="font-size:12.5px;">' + title + '</div>' +
        '</div>' +
        '<div class="rec46-turn-pill' + (nextTeam === 0 ? ' bl' : '') + '">TURNO: ' + (nextTeam === 0 ? 'EQUIPO AZUL' : 'EQUIPO NARANJA') + '</div>' +
      '</div>' +
      '<div class="rec46-rosco-split">' +
        '<div class="rec46-panel bl">' +
          '<div class="rec46-panel-bgtxt">Pasa</div>' +
          '<div class="rec46-corner">' +
            '<div class="rec46-sec-badge bl">' + secB + '</div>' +
            '<div class="rec46-hit-badge bl">' + hitsB + '</div>' +
          '</div>' +
          makeRoscoSvg46(stB, 0) +
          '<div class="rec46-miss-pill">' +
            '<span><i class="rec46-miss-dot" style="background:#22c55e;"></i> ' + hitsB + (hitsB === 1 ? ' acierto' : ' aciertos') + '</span>' +
            '<span><i class="rec46-miss-dot" style="background:#ef4444;"></i> ' + missB + (missB === 1 ? ' fallo' : ' fallos') + '</span>' +
            '<span>' + secB + ' s</span>' +
          '</div>' +
        '</div>' +
        '<div class="rec46-panel or">' +
          '<div class="rec46-panel-bgtxt">labra</div>' +
          '<div class="rec46-corner">' +
            '<div class="rec46-sec-badge or">' + secO + '</div>' +
            '<div class="rec46-hit-badge or">' + hitsO + '</div>' +
          '</div>' +
          makeRoscoSvg46(stO, 1) +
          '<div class="rec46-miss-pill">' +
            '<span><i class="rec46-miss-dot" style="background:#22c55e;"></i> ' + hitsO + (hitsO === 1 ? ' acierto' : ' aciertos') + '</span>' +
            '<span><i class="rec46-miss-dot" style="background:#ef4444;"></i> ' + missO + (missO === 1 ? ' fallo' : ' fallos') + '</span>' +
            '<span>' + secO + ' s</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  root.classList.add('show');

  try { if (typeof sfx === 'function') sfx('ok'); } catch (e) {}
  if (typeof say === 'function') say();

  if (o.stayOpen) return;
  const t0 = performance.now();
  while (performance.now() - t0 < dur) {
    if (rid !== undefined && typeof RUN !== 'undefined' && rid !== RUN) break;
    await new Promise(r => setTimeout(r, 80));
  }
  hideRecuento46();
}

function wrapTrialsForRecuento46() {
  if (typeof ETAPAS === 'undefined') return;
  for (const yr in ETAPAS) {
    const E = ETAPAS[yr];
    if (!E || !Array.isArray(E.pr)) continue;
    E.pr = E.pr.map(entry => {
      const id = entry[0], fn = entry[1];
      if (!fn || id === 'rosco' || fn.__rec46) return entry;
      const wrapped = async function(rid) {
        const b0 = (typeof GAME !== 'undefined' && GAME.sec) ? (GAME.sec[0] || 0) : 0;
        const o0 = (typeof GAME !== 'undefined' && GAME.sec) ? (GAME.sec[1] || 0) : 0;
        const res = await fn.apply(this, arguments);
        if (typeof RUN === 'undefined' || rid === RUN) {
          if (typeof MODE === 'undefined' || !MODE.menu) {
            const b1 = (typeof GAME !== 'undefined' && GAME.sec) ? (GAME.sec[0] || 0) : b0;
            const o1 = (typeof GAME !== 'undefined' && GAME.sec) ? (GAME.sec[1] || 0) : o0;
            await showTrialRecuento46(rid, {
              trialId: id,
              bluePrev: b0,
              orangePrev: o0,
              blueTotal: b1,
              orangeTotal: o1,
              blueDelta: Math.max(0, b1 - b0),
              orangeDelta: Math.max(0, o1 - o0)
            });
          }
        }
        return res;
      };
      wrapped.__rec46 = true;
      return [id, wrapped];
    });
  }
}

function installRoscoRecuentoHooks46() {
  if (window.__roscoRec46Installed) return;
  window.__roscoRec46Installed = true;

  if (typeof roscoPerson === 'function') {
    const _rpRec = roscoPerson;
    roscoPerson = function(team) {
      const t = team ? 1 : 0;
      if (ROSCO_STATE46.started && ROSCO_STATE46.lastTeam !== -1 && ROSCO_STATE46.lastTeam !== t) {
        ROSCO_STATE46.pendingRecap = {
          nextTeam: t,
          isLap: !!ROSCO_STATE46.lapDone[ROSCO_STATE46.lastTeam]
        };
        ROSCO_STATE46.lapDone[ROSCO_STATE46.lastTeam] = false;
      }
      ROSCO_STATE46.team = t;
      ROSCO_STATE46.lastTeam = t;
      return _rpRec.apply(this, arguments);
    };
  }

  if (typeof roscoGraf === 'function') {
    const _rgRec = roscoGraf;
    roscoGraf = function() {
      ROSCO_STATE46.team = 0;
      ROSCO_STATE46.lastTeam = -1;
      ROSCO_STATE46.started = false;
      ROSCO_STATE46.states = [Array(25).fill(0), Array(25).fill(0)];
      ROSCO_STATE46.secs = [
        120 + ((typeof GAME !== 'undefined' && GAME.sec && GAME.sec[0]) || 0),
        120 + ((typeof GAME !== 'undefined' && GAME.sec && GAME.sec[1]) || 0)
      ];
      ROSCO_STATE46.lapDone = [false, false];
      ROSCO_STATE46.pendingRecap = null;
      hideRecuento46();

      const g = _rgRec.apply(this, arguments);
      if (g) {
        if (typeof g.state === 'function') {
          const _st = g.state.bind(g);
          g.state = function(i, s) {
            const cur = ROSCO_STATE46.team ? 1 : 0;
            if (i >= 0 && i < 25) {
              ROSCO_STATE46.states[cur][i] = s;
              if (i === 24 && (s === 1 || s === 2)) ROSCO_STATE46.lapDone[cur] = true;
            }
            return _st(i, s);
          };
        }
        if (g.tm && typeof g.tm.set === 'function') {
          const _tmSet = g.tm.set.bind(g.tm);
          g.tm.set = function(v) {
            const cur = ROSCO_STATE46.team ? 1 : 0;
            if (Number.isFinite(+v)) ROSCO_STATE46.secs[cur] = Math.max(0, Math.round(+v));
            return _tmSet(v);
          };
        }
        if (typeof g.setAct === 'function') {
          const _setAct = g.setAct.bind(g);
          g.setAct = function(idx) {
            if (idx >= 0) hideRecuento46();
            return _setAct(idx);
          };
        }
        if (typeof g.fly === 'function') {
          const _fly = g.fly.bind(g);
          g.fly = async function(dur) {
            if (ROSCO_STATE46.pendingRecap) {
              const rec = ROSCO_STATE46.pendingRecap;
              ROSCO_STATE46.pendingRecap = null;
              const prevVis = g.visible;
              g.visible = false;
              try {
                await showRoscoRecuento46(typeof RUN !== 'undefined' ? RUN : undefined, {
                  nextTeam: rec.nextTeam,
                  isLap: rec.isLap
                });
              } catch (e) {}
              g.visible = prevVis;
            }
            ROSCO_STATE46.started = true;
            return await _fly(dur);
          };
        }
      }
      return g;
    };
  }

  if (typeof showMenu === 'function') {
    const _sm = showMenu;
    showMenu = function() {
      hideRecuento46();
      return _sm.apply(this, arguments);
    };
  }
  if (typeof clearG === 'function') {
    const _cg = clearG;
    clearG = function() {
      hideRecuento46();
      return _cg.apply(this, arguments);
    };
  }
}

function init46() {
  if (typeof P==='undefined' || !P.root || !P.host) {
    setTimeout(init46, 80);
    return;
  }
  upgradeExistingPeople();
  try { buildRoscoStage46(); } catch (e) { console.error(e); }
  try { installRoscoRecuentoHooks46(); wrapTrialsForRecuento46(); setTimeout(wrapTrialsForRecuento46, 500); } catch (e) { console.error(e); }
  const activeYr = (typeof OPT!=='undefined' && OPT.a3 && ERA_STYLES[+OPT.a3]) ? +OPT.a3 : (+(typeof OPT!=='undefined' && OPT.plato) || 2007);
  applyEraStyle46(activeYr);

  // Subtle natural breathing & presenter head movement (0 allocations/frame)
  let t46 = 0;
  if (typeof anim === 'function') {
    anim(dt => {
      if (window.DVD9) return true;
      t46 += dt;
      if (A3_CUR46.active) {
        for (let i = 0; i < A3_CUR46.beams.length; i++) {
          const b = A3_CUR46.beams[i];
          b.mesh.rotation.z = b.rz + Math.sin(t46 * 0.45 + i * 1.1) * 0.08;
        }
        if (P.ttl && P.ttl.visible) P.ttl.visible = false;
        if (P.sphere && P.sphere.visible) P.sphere.visible = false;
        if (P.ballG && P.ballG.visible) P.ballG.visible = false;
        if (P.ballG9 && P.ballG9.visible) P.ballG9.visible = false;
        if (P.ball9 && P.ball9.visible) P.ball9.visible = false;
        if (P.flo && P.flo.visible) P.flo.visible = false;
      }
      if (P.host && P.host.head) {
        P.host.head.rotation.y = Math.sin(t46 * 0.7) * 0.08;
        P.host.head.rotation.x = Math.sin(t46 * 1.1) * 0.03;
      }
      return true;
    });
  }

  // Expose debug helper
  window.V46 = {
    version: '0.46',
    eras: Object.keys(ERA_STYLES).map(Number),
    setEra(yr) {
      if ([2000,2002,2006,2020,2023,2026].includes(+yr)) {
        OPT.a3 = +yr;
        OPT.plato = +yr >= 2020 ? 2019 : 2007;
        OPT.etapa = OPT.plato;
      } else {
        OPT.a3 = 0;
        OPT.plato = +yr;
        OPT.etapa = +yr;
      }
      applyEraStyle46(+yr);
    },
    upgradePeople: upgradeExistingPeople,
    showTrialRecuento: (opts) => showTrialRecuento46(typeof RUN !== 'undefined' ? RUN : undefined, opts),
    showRoscoRecuento: (opts) => showRoscoRecuento46(typeof RUN !== 'undefined' ? RUN : undefined, opts),
    hideRecuento: hideRecuento46,
    roscoState: ROSCO_STATE46
  };
}

if (document.readyState === 'complete') setTimeout(init46, 50);
else window.addEventListener('load', () => setTimeout(init46, 80));
})();
