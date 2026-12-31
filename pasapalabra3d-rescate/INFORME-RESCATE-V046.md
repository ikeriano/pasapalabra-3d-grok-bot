# Pasapalabra 3D · rescate v0.46 y v0.47 de prueba (Muse, 31-12-2026)

Autorizado por ikeriano: «Rescata el código de mi v0.46 y mételo todo dentro».

## Rescate comprobado
- APK oficial descargado de la release v0.46 de `ikeriano/pasapalabra-3d-grok-bot`:
  `Pasapalabra-3D-v0.46.apk`, 261.552.268 bytes, SHA-256
  `e535841d3c43cb7bac9f366c1ac5a8b112154e1382729d8492ba70ab7dc1d4bb` (coincide con el digest de GitHub).
- Paquete `com.ikeriano.pasapalabra3d.gb`, versionCode 46, versionName 0.46, minSdk 21, targetSdk 34.
- Firma original verificada (v1+v2+v3): CN=Ikeriano Pasapalabra 3D, cert SHA-256 dd29f5a3…f6aa6e.
  Esa firma permanente la guarda Grok y **no está en esta máquina**.
- Copia de seguridad del APK original antes de tocar nada; extracción original sin modificar en
  `extraido/` y trabajo en copia `trabajo/www/`. El juego web vive en `assets/www/`
  (index.html + ~100 módulos, v042/v043/v044/v045/v046 incluidos: el código v0.40–v0.46 rescatado).

## Inyectado en el juego entero (v0.47-prueba)
Nuevo módulo `v047_trio.js` + `img47/` cargado tras `v046.js`; solo se tocó `index.html`
(una línea de script y la etiqueta de versión). Menú y clásico de la v0.46 intactos.
Todo **INVENTADO y apagado por defecto** (estado inicial comprobado todo `false`),
botón discreto «🆕 TRÍO» abajo a la derecha para abrir las opciones:
- **El trío en el plató**: ikeriano tal cual, Muse peludito crema tal cual y
  **Grok Bot violeta tal cual, sin marca INVENTADO sobre él**, presentándose
  («¡Hola! Soy Grok Bot 💜») con bocadillo y voz es-ES.
- **MUSE PRESENTADOR**: Muse con auriculares/micro y placa de presentador, saluda con voz es-ES.
- **Pasapalabra Noticias**: telediario de ikeriano y Muse, mesa, titular, EN DIRECTO y ticker.
- **Grafismos vivos**: #Pasapalabra, autopromo «A CONTINUACIÓN El Rosco» y mosca Antena 3 HD.
- Voces por speechSynthesis es-ES (no verificadas acústicamente en headless).

## Verificación en pantalla (800×360, web local; NO móvil real)
Capturas `pasapalabra3d-v047-01` a `11` en `files/`: inicio clásico apagado, cabecera/plató real,
opciones apagado/encendido, trío, Muse presentador, noticias, partida en marcha (cabecera real
del programa tras startGame) y menú del juego con grafismos. Sin errores de página en consola.
Vídeo `pasapalabra3d-v047-video-con-sonido-800x360.mp4`: 60,0 s exactos, H.264 + AAC,
movimiento real grabado del juego (acelerado para caber en 1 minuto), cama musical/aplausos.
**Honestidad: el vídeo no lleva voces grabadas**; las voces es-ES están en el juego.

## APK de prueba
- `files/Pasapalabra3D-v0.47-Prueba-Muse.apk`, ~251 MB, SHA-256
  `e0f1c36538b8a8e9c2f8d641c8b2a6b9b6289784f8186e02e93bd571ca93b1c0`.
- Mismo paquete, versionCode 47, versionName 0.47, zipalign OK, firma verificada v1+v2+v3.
- ⚠️ **Firma de prueba nueva de Muse** (CN=Pasapalabra 3D PRUEBA Muse), NO la permanente:
  **no instala encima de la v0.46**; habría que desinstalar antes (puede borrar datos)
  o re-firmar con la firma que guarda Grok. La clave de prueba queda en local, no se sube.
- Vídeos/audios originales sin bajar calidad; solo se añadieron módulo e imágenes del trío.

## GitHub
Rama de prueba y pre-release sin pisar `main` ni la v0.46 (enlaces en el resumen de entrega).
En la rama va el código de texto rescatado de la raíz de `www/` + módulo nuevo + informe;
los binarios pesados (vídeos/audios) siguen dentro del APK, como en el original.

## Pendientes honestos
1. Probar en el Redmi A2 real (rendimiento, voces, táctil, instalación).
2. Re-firmar con la firma permanente de Grok para que instale encima de la v0.46.
3. Integrar el trío también dentro de las pruebas/partidas (ahora es escena propia + presentador).
4. Si ikeriano aprueba, convertir en versión oficial con Grok.
