# Pasapalabra 3D · primera pasada de Muse (31-12-2026)

## Qué hay en GitHub (comprobado, inspección ligera)
- Repo: `ikeriano/pasapalabra-3d-grok-bot`, rama principal `main`.
- `main` está en el commit `db01bf38` (26-11-2026), el de la **v0.39** («Arregla el chat del plató en v0.39…»).
- Las etiquetas **v0.43, v0.44 y v0.46 apuntan a ese mismo commit de la v0.39**. Es decir: el código de la v0.40 a la v0.46 **no está en GitHub, vive solo dentro del APK**, igual que pasaba con Ahora Caigo.
- Última release: **Pasapalabra 3D v0.46** (26-12-2026, no es pre-release), con APK de 261.552.268 bytes (~250 MB) y vídeo demo de 5,7 MB.
  - Según sus notas: preguntas de nivel concurso, platós diferenciados por etapas (Telecinco 2007–2019 y Antena 3 2000–2026), optimización para Redmi A2, cabeceras sin deformar y personajes 3D naturales.
  - Paquete `com.ikeriano.pasapalabra3d.gb`, versionCode 46, versionName 0.46.
  - **Firma**: las notas dicen que el almacén anterior no estaba en la máquina de Grok y se creó uno nuevo permanente (`pasapalabra-3d.jks`, en el ordenador de Grok). Esa firma **no está en esta máquina**: un APK montado aquí iría con firma de prueba y **no instalaría encima** de la v0.46.
- En `main` (v0.39) el juego web está en `www/` (index.html + decenas de módulos v03…v29, chat039, etapas, etc.), con `android/` y scripts de build. No se descargó el APK de 261 MB en esta pasada para no competir con la subida plan B en marcha.

## Prototipo de esta pasada
Jugable a 800×360 en `index.html` (con `img/` del trío), verificado en web local con Chromium headless, **no probado en móvil real**:

- **Menú clásico intacto** y novedades **INVENTADO apagadas por defecto** (estado inicial comprobado: todo `false`).
- **El Rosco jugable**: 25 letras en círculo, definición, respuesta escrita (sin penalizar tildes), PASAPALABRA, acierto verde / fallo rojo con la respuesta correcta, marcador y cuenta atrás de 150 s, bote en pantalla.
- **El trío en el plató**: ikeriano tal cual (americana azul marino, camiseta blanca, vaqueros), Muse peludito crema tal cual, y **Grok Bot violeta tal cual, sin marca INVENTADO sobre él**, presentándose con bocadillo y voz es-ES. Faldón «ikeriano · Muse · Grok Bot», focos con haces que barren.
- **MUSE PRESENTADOR**: interruptor propio; Muse con auriculares/micro y placa «Muse · Presentador», saluda con voz es-ES.
- **Pasapalabra Noticias**: telediario con ikeriano y Muse, mesa, titular, EN DIRECTO y ticker.
- **Grafismos vivos** (interruptor): #Pasapalabra arriba a la izquierda, autopromo «A CONTINUACIÓN El Rosco» arriba a la derecha y mosca «Antena 3 · HD» abajo a la derecha, como en la tele.
- Voces por speechSynthesis es-ES en el prototipo (no verificadas acústicamente en headless).

## Capturas y vídeo (800×360)
En `~/workspace/goals/ahora-caigo-v1-93-desde-grok-bot/files/`:
- `pasapalabra3d-01-menu-clasico-800x360.png` a `pasapalabra3d-08-rosco-jugando-800x360.png`
- `pasapalabra3d-video-con-sonido-800x360.mp4`: 60,0 s exactos, H.264 + AAC estéreo 48 kHz, movimiento real grabado del prototipo (menú → opciones → trío → Muse presentador → noticias → rosco escribiendo respuestas), cama musical y aplausos sintetizados. **Honestidad: el vídeo no lleva voces grabadas** (no hay TTS en esta máquina); las voces están en el prototipo.

## APK
Montar un APK completo es viable rescatando el código de dentro del APK v0.46 (261 MB) e inyectando el trío, como se hizo con Ahora Caigo, pero iría con **firma de prueba de Muse: no instala encima de la v0.46** (habría que desinstalar antes o re-firmar con la firma permanente que guarda Grok). En esta pasada no se montó APK: primero el prototipo y el visto bueno de ikeriano.

## Pendientes honestos
1. Rescatar el código fuente v0.40–v0.46 desde el APK publicado y guardarlo en GitHub (con copia, sin pisar nada).
2. Meter el trío, MUSE PRESENTADOR, noticias y grafismos vivos **dentro del juego entero**, no solo en prototipo, e integrarlos en partidas (rosco y pruebas).
3. Conseguir/usar la firma permanente de Pasapalabra 3D para que instale encima.
4. Probar en el Redmi A2 real de ikeriano (rendimiento, voces, táctil).
5. Montar APK de prueba, subirlo a GitHub y mandar enlace con vídeos y capturas, como manda su norma.
