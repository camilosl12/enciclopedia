# ENCICLOPEDIA TÉCNICA PERSONAL — Guía de Consulta Integral
### Audio · Acústica · Video/LED · Iluminación y Energía · Electrónica · CAD/Fabricación · Programación/Datos · Redes · Documentos/Formatos · Herramientas Web · Tablas Maestras

> Versión de contenido: diciembre 2026 · Idioma: español · Unidades: SI (con equivalencias imperiales donde la industria las usa)
> Documento fuente para construir la enciclopedia HTML interactiva. Cada sección está escrita para poder convertirse directamente en archivos de datos (`data/audio.js`, `data/acustica.js`, etc.).

---

## 0. ACERCA DEL PROYECTO

### 0.1 Convenciones de etiquetas

<!-- desc: Cómo se etiquetan sistema operativo, licencia, tipo de recurso y nivel en las tablas de software. -->

| Campo | Valores permitidos |
|---|---|
| **SO** | `Mac` · `Win` · `Lin` · `Web` · `iOS` · `And` (Android) |
| **Licencia** | `OSS` (código abierto) · `Gratis` · `Freemium` · `Pago` (licencia perpetua) · `Sub` (suscripción) |
| **Tipo** | `Software` · `Formato` · `Protocolo` · `Conector` · `Estándar` · `Glosario` · `WebTool` · `Hardware` · `Fórmula` · `Tabla` |
| **Nivel** | `Básico` · `Intermedio` · `Pro` |

Las tablas de software usan siempre las columnas: **Nombre | SO | Licencia | Uso principal | Fortalezas | Debilidades | Alternativa libre/web**. Las tablas de protocolos/interfaces usan: **Nombre | Capa física/medio | Velocidad | Distancia máx. | Conectores | Aplicaciones**.

### 0.2 Historial de cambios

<!-- desc: Cambios importantes de contenido y de interfaz, con fecha, para saber qué se corrigió y qué se agregó. -->

1. **Notación musical** estaba dentro de "Diseño de altavoces" (2.3). Se movió a **Audio → 1.10**.
2. **Studio One ya no existe con ese nombre**: desde el 13 de enero de 2026 se llama **Fender Studio Pro** (versión 8).
3. **LUNA** (Universal Audio) es gratuito para macOS y Windows; en septiembre de 2026 salió LUNA 3.0 en versiones *LUNA Free* y *LUNA Studio*.
4. **Audacity 4.0** salió el 3 de septiembre de 2026 (nueva interfaz Qt, formato `.aup4`), pero aún le faltan funciones de la serie 3 (pistas MIDI, mezclador, macros, scripting). Conviene conservar Audacity 3.x mientras tanto.
5. **EAGLE** dejó de existir el 7 de junio de 2026; el camino oficial es **Autodesk Fusion Electronics** (archivos compatibles).
6. **Finale** (MakeMusic) fue descontinuado en agosto de 2024. Se añade como "legado".
7. **HDMI 2.2** (96 Gbps, cable *Ultra96*) ya está publicado; se agrega a la tabla de video.
8. **Bluetooth**: la especificación vigente ya va en Core 6.x (6.0 Channel Sounding, 6.1, 6.2 con intervalos de conexión de 375 µs, 6.3 adoptada).
9. **Onyx (Obsidian)**: el modo FREE da **1 universo** Art-Net/sACN (no 4); 4 universos requieren un nodo NETRON o interfaz NX-DMX.
10. **ChamSys MagicQ PC**: gratuito en Mac/Win/Linux con **64 universos** Art-Net/sACN habilitados (modo Demo).
11. Se añadieron áreas que faltaban y son críticas para ingeniería de sonido y eventos: **fundamentos DSP**, **micrófonos**, **sonido en vivo (flujo de trabajo)**, **loudness/normalización**, **teoría musical y MIDI**, **consolas digitales y sus editores offline**, **energía eléctrica en Colombia (RETIE/NTC 2050)**, **rigging básico**, **componentes de audio analógico**, **CNC/láser/materiales de impresión 3D**, **normas de citación** y un **apéndice de esquema de datos** para el HTML.
12. Regla de pantallas LED: la regla "pitch (mm) = distancia mínima (m)" se mantiene, pero se añade distancia óptima (×2–3) y "distancia retina" (×≈3,4).

13. **Rediseño de la interfaz (diciembre 2026)**: buscador con ranking (títulos, siglas y sinónimos pesan más que menciones en párrafos; «Mejores coincidencias» arriba), portada organizada por tareas (buscar → consulta rápida → temas), lectura por sección con índice lateral y anterior/siguiente, «Volver a los resultados», fichas verticales para tablas anchas en el celular, tipografía Source Sans 3 local, filtros con nombres claros, favoritos y recientes, remisiones enlazadas por nombre y notas internas movidas a *Acerca del proyecto*.

14. **Ampliación (diciembre 2026)**: nuevas páginas de **Normativas** (acústica, ruido, audio, video, espectáculos y electricidad, con la Res. 0627/2006 detallada), **Fórmulas** por materia con notación matemática renderizada (KaTeX) y **Formatos de archivo** con fichas completas de audio y video; detalles secundarios ocultos en desplegables y tablas con columnas extensas plegables.

15. **Revisión de diciembre de 2026**: interfaz nueva (color por área, índices tipo libro, sin conteos ni etiquetas de novedad); glosarios reescritos con significado y uso (audio, acústica, video, iluminación y redes); loudness por destino con cifras verificadas (EBU R 128 vigente, ATSC A/85:2026, Spotify, Apple, Netflix, AES TD1008); nuevas secciones de riders, RF de escenario, fallas en eventos, medición de dos canales, cadena de video, NMOS/ST 2022-7/RIST/VISCA, RDM/Art-Net/sACN/GDTF/MVR, audio serial I²S/TDM/PDM, instrumentación, tarimas, tolerancias, fallas de red, entregas con SHA-256 y herramientas para eventos; fórmulas de estadística e incertidumbre y de control y redes; correcciones de DM3/DM3 Standard, W5500, delay de refuerzos y PAG/NAG.

### 0.3 Esquema de datos

<!-- desc: Cómo se guardan áreas, secciones y entradas en los archivos de datos del sitio. -->

Cada área se guarda como un archivo `data/<area>.js` que exporta un arreglo de entradas. Todas las entradas comparten campos base y añaden campos según su `tipo`.

```js
// data/audio.js
export default [
  {
    id: "reaper",                       // único, kebab-case
    area: "audio",                       // audio | acustica | video | iluminacion | electronica | cad | programacion | redes | documentos | web | tablas
    seccion: "1.1 DAWs",
    tipo: "Software",                    // Software | Formato | Protocolo | Conector | Estandar | Glosario | WebTool | Hardware | Formula | Tabla
    nombre: "REAPER",
    so: ["Mac", "Win", "Lin"],
    licencia: "Pago",                    // OSS | Gratis | Freemium | Pago | Sub
    nivel: "Intermedio",
    resumen: "DAW ligero y extremadamente personalizable.",
    uso: "Grabación multipista, edición, mezcla, grabación de shows.",
    fortalezas: ["Ligero", "Scripting (Lua/EEL/Python)", "Ruteo flexible"],
    debilidades: ["Interfaz por defecto poco atractiva"],
    formatos: ["WAV", "BWF", "FLAC", "MP3", "RPP"],
    alternativas: ["ardour", "audacity"],  // ids relacionados
    url: "https://www.reaper.fm",
    etiquetas: ["daw", "grabacion", "en-vivo"],
    actualizado: "2026-12"
  },
  {
    id: "dmx512",
    area: "iluminacion",
    seccion: "4.2 Protocolos",
    tipo: "Protocolo",
    nombre: "DMX512-A",
    capaFisica: "RS-485 diferencial, 120 Ω",
    velocidad: "250 kbps",
    distanciaMax: "≈300 m (guía)",
    conectores: ["XLR-5", "XLR-3 (no estándar)", "RJ45 (E1.27-2)"],
    aplicaciones: ["Luminarias", "Dimmers", "Máquinas de humo"],
    notas: "Terminar con 120 Ω; no hacer Y sin splitter.",
    etiquetas: ["iluminacion", "rs485"],
    actualizado: "2026-12"
  }
];
```

**Campos por tipo**:
- `Software`: so, licencia, uso, fortalezas, debilidades, formatos, alternativas, url.
- `Protocolo` / `Conector`: capaFisica, velocidad, distanciaMax, conectores, pinout (arreglo de `{pin, funcion}`), aplicaciones.
- `Formato`: extension, categoria (audio/video/imagen/3D/datos/documento), conPerdida (bool), abierto (bool), usos.
- `Formula`: expresion (texto o LaTeX), variables (arreglo `{simbolo, significado, unidad}`), ejemplo.
- `Tabla`: columnas (arreglo), filas (arreglo de arreglos).
- `Glosario`: termino, definicion, verTambien.

**Calculadoras integradas sugeridas** (JavaScript puro, sin dependencias): dBu↔dBV↔V · suma de dB · distancia→delay · tempo→ms · nota↔frecuencia · longitud de onda · RT60 Sabine · modos axiales · puerto bass-reflex · componentes de crossover · L-pad · pixel pitch y resolución de pantalla LED · carga eléctrica y balanceo de fases · caída de tensión · ancho de pista PCB · resistencia de LED · 555 · subredes IPv4 · tamaño de archivo de audio/video · bitrate.

### 0.4 Arquitectura de archivos

<!-- desc: Organización de archivos del proyecto y cómo se construye y publica el sitio. -->

```
enciclopedia/
├── index.html            # estructura: sidebar, buscador, contenedor de tarjetas
├── styles.css            # tema claro/oscuro, grid de tarjetas, tablas responsivas
├── app.js                # carga de datos, búsqueda (Fuse.js o MiniSearch), filtros combinados, rutas por #hash
├── calculators.js        # calculadoras (12.2)
├── svg/                  # pinouts y diagramas (XLR, TRS, DMX, RJ45, USB-C, PoE)
├── data/
│   ├── audio.js
│   ├── acustica.js
│   ├── video_led.js
│   ├── iluminacion_energia.js
│   ├── electronica.js
│   ├── cad_fabricacion.js
│   ├── programacion.js
│   ├── redes.js
│   ├── documentos.js
│   ├── web_tools.js
│   └── tablas.js
├── manifest.webmanifest  # PWA (instalable en celular/iPad)
└── sw.js                 # service worker: funciona offline en eventos sin internet
```

- Si se abre con doble clic (`file://`), los módulos ES (`import`) pueden bloquearse en algunos navegadores: usar archivos de datos como scripts clásicos que asignan a `window.DATA.audio = [...]`, o servir la carpeta con `python3 -m http.server`.
- **Opción B (un solo HTML)**: un script de construcción (Python o Node) puede unir `index.html` + CSS + JS + datos en un único archivo autocontenido para llevar en USB.
- **Mantenimiento**: campo `actualizado` en cada entrada; revisar cada 6 meses las secciones volátiles (versiones de software, licencias, especificaciones HDMI/USB/Bluetooth/Wi-Fi, plataformas de streaming).

### 0.5 Secciones que se revisan periódicamente

<!-- desc: Temas que cambian con frecuencia (licencias, versiones de interfaces, normas) y conviene revisar cada cierto tiempo. -->
Licencias y nombres de software (DAWs, CAD, EDA) · versiones de HDMI/DisplayPort/USB/Thunderbolt/Wi-Fi/Bluetooth · objetivos de loudness de plataformas · modos gratuitos de software de iluminación · normativa colombiana (RETIE, ruido, espectro) · precios y planes de servicios web.

---

## 1. AUDIO, PRODUCCIÓN MUSICAL Y SONIDO EN VIVO

### 1.1 DAWs y editores de audio

<!-- desc: DAWs y editores por licencia y plataforma: estándar de industria, bajo costo, libres y en navegador, más cómo pasar proyectos entre ellos. -->

#### 1.1.1 Estándar de industria / pago

| Nombre | SO | Licencia | Uso principal | Fortalezas | Debilidades | Alternativa libre/web |
|---|---|---|---|---|---|---|
| **Pro Tools** (Avid) | Mac, Win | Sub (Artist/Studio/Ultimate) · *Pro Tools Intro* gratis | Grabación, edición y mezcla de estudio, post para cine/TV | Estándar de intercambio entre estudios, edición de audio muy rápida, AAX DSP, HDX, integración S6/S4/Dock, flujo de post (AAF, video) | Suscripción cara, solo AAX, MIDI menos fluido que otros | Reaper, Ardour |
| **Logic Pro** (Apple) | Mac (y iPad con suscripción) | Pago único | Producción musical, composición, mezcla | Precio único bajo, librería enorme, Drummer, Flex Time/Pitch, Dolby Atmos integrado, Stem Splitter | Solo Apple, sin AAX/VST (solo AU) | GarageBand, Reaper |
| **Ableton Live** (Intro/Standard/Suite) | Mac, Win | Pago | Producción electrónica, performance en vivo, sound design | Session View (clips), warping, Max for Live, Push, excelente para shows con secuencias | Edición lineal y comping menos potentes; mezcla con ruteo limitado | Bitwig, LMMS |
| **Cubase** (Steinberg; Pro/Artist/Elements) | Mac, Win | Pago | Producción musical, MIDI profundo, composición | Editor MIDI de referencia, Expression Maps, VariAudio, VST nativo | Licencia por Steinberg Licensing, curva de aprendizaje | Reaper |
| **Nuendo** (Steinberg) | Mac, Win | Pago | Postproducción cine/TV/videojuegos, Atmos | ADR, Game Audio Connect (Wwise), renderizado de objetos | Precio alto | Ardour + Harrison Mixbus |
| **Fender Studio Pro** (ex-PreSonus Studio One, renombrado ene-2026) | Mac, Win | Pago / Sub | Producción y mezcla todo en uno | Drag-and-drop, página Show (en vivo), Project (mastering), amps Fender nativos | Cambio de marca reciente; ecosistema en transición | Reaper |
| **FL Studio** (Image-Line) | Mac, Win | Pago (actualizaciones de por vida) | Beats, trap, EDM | Piano roll y step sequencer excelentes, updates gratis de por vida | Flujo de grabación de audio menos natural | LMMS |
| **Bitwig Studio** | Mac, Win, **Lin** | Pago / plan de updates | Producción electrónica, modulación | The Grid (modular), modulación universal, CLAP nativo, corre en Linux | Comunidad menor | LMMS, Ardour |
| **Reason** (Reason Studios) | Mac, Win | Pago / Sub | Producción con rack virtual | Rack con cableado virtual, también como plugin (Reason Rack) | Nicho | — |
| **Harrison Mixbus** | Mac, Win, Lin | Pago (económico) | Mezcla con sonido de consola | Emulación de consola Harrison sobre motor Ardour | Edición MIDI básica | Ardour |
| **WaveLab** (Steinberg) | Mac, Win | Pago | Mastering, edición de 2 pistas, DDP | Montajes, DDP, metering avanzado | Precio | Ocenaudio, Audacity |
| **Adobe Audition** | Mac, Win | Sub (Creative Cloud) | Podcast, locución, edición de onda | Edición espectral, integración Premiere | Suscripción | Audacity, Ocenaudio |
| **iZotope RX** | Mac, Win | Pago | Restauración (ruido, clicks, reverb, voz) | Estándar de restauración, De-reverb, Dialogue Isolate | Caro en versión Advanced | Audacity (reducción de ruido básica) |
| **SpectraLayers** (Steinberg) | Mac, Win | Pago | Edición espectral, separación de stems | Unmix por IA, integración ARA | — | — |
| **Sequoia / Samplitude** | Win | Pago | Mastering, broadcast, clásica | Edición por objetos, Source-Destination | Solo Windows | — |

#### 1.1.2 Licencia flexible / bajo costo

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **REAPER** (Cockos) | Mac, Win, Lin | Pago (≈ US$60 uso personal/descuento, ≈ US$225 comercial); evaluación de 60 días sin bloqueo | Ligerísimo, personalizable al extremo (scripts Lua/EEL/Python, ReaPack, SWS), excelente ruteo, ideal para grabación multipista de shows desde consola por USB/Dante. |
| **LUNA** (Universal Audio) | Mac, Win | Gratis (*LUNA Free*) / *LUNA Studio* de pago | Emulación de cinta y sumado analógico; integración Apollo/UAD; LUNA 3.0 (sept. 2026). |
| **Cakewalk** (BandLab: Sonar / Next) | Win (Next también Mac) | Freemium | Heredero de Sonar; revisa el plan vigente. |

#### 1.1.3 Software libre / gratuito

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **Ardour** | Mac, Win, Lin | OSS (binarios precompilados con donación) | DAW profesional completo; base de Mixbus. |
| **Audacity** | Mac, Win, Lin | OSS | Editor de onda. **v4.0 (sept. 2026)** nueva UI Qt, workspaces, clips superpuestos, formato `.aup4` (no retrocompatible con `.aup3`). Mantener 3.x si necesitas MIDI, macros o mezclador. |
| **Ocenaudio** | Mac, Win, Lin | Gratis | Editor de onda rápido, edición espectral, muy estable; excelente alternativa a Audacity para tareas puntuales. |
| **GarageBand** | Mac, iOS | Gratis | Proyectos abren en Logic. |
| **LMMS** | Mac, Win, Lin | OSS | Producción por patrones, estilo FL. |
| **Waveform Free** (Tracktion) | Mac, Win, Lin | Gratis | DAW completo sin límite de pistas. |
| **Pro Tools Intro** | Mac, Win | Gratis | Versión limitada de Pro Tools para aprender. |
| **Dorico SE / MuseScore Studio** | — | Gratis | Ver notación (1.10). |

#### 1.1.4 DAWs y editores en navegador (Web)

| Nombre | Uso | Notas |
|---|---|---|
| **BandLab** | DAW colaborativo gratuito | Mastering automático, móvil + web. |
| **Soundtrap** | DAW educativo/colaborativo | Freemium. |
| **Amped Studio** | DAW web con soporte de plugins | Freemium. |
| **AudioMass** (audiomass.co) | Editor de onda sin instalación | Open source, corre localmente en el navegador; incluye analizador de espectro. |
| **Audiotool** | Estudio modular web | Gratis. |
| **Soundation** | DAW web | Freemium. |

#### 1.1.5 Intercambio entre DAWs
- **AAF**: exporta sesión (clips, fundidos, automatización de volumen) hacia Pro Tools/Nuendo; estándar de post.
- **OMF/OMFI**: antecesor de AAF, limitado (2 GB).
- **DAWproject** (Bitwig + PreSonus, formato abierto): intercambia pistas, clips, MIDI, automatización y plugins entre DAWs compatibles.
- **Stems**: renderiza cada pista desde el mismo punto cero (`00:00:00:00`), misma frecuencia de muestreo y profundidad, sin procesamiento de bus maestro → método universal.
- **MIDI (.mid)** para partes MIDI; **MusicXML** para partituras.

---

### 1.2 Formatos de plugins, drivers y arquitecturas

<!-- desc: VST3, AU, AAX, CLAP y LV2; drivers ASIO, Core Audio y WASAPI, y cómo se relacionan con la latencia. -->

#### 1.2.1 Formatos de plugins

| Formato | Creador | SO | Estado | Notas |
|---|---|---|---|---|
| **VST3** | Steinberg | Mac, Win, Lin | Vigente, estándar | Sidechain nativo, procesamiento solo cuando hay señal, multi-bus. |
| **VST2** | Steinberg | Mac, Win, Lin | Legado (SDK retirado en 2018) | Aún muy usado; no se pueden crear nuevos sin licencia previa. |
| **AU** (Audio Units) | Apple | Mac, iOS (AUv3) | Vigente | Único formato en Logic/GarageBand. Validación con `auval`. |
| **AAX** (Native / DSP) | Avid | Mac, Win | Vigente | Único formato en Pro Tools; DSP para HDX. |
| **CLAP** | Bitwig + u-he (2022) | Mac, Win, Lin | Vigente, abierto (MIT) | Multihilo cooperativo, modulación polifónica, sin dueño corporativo. |
| **LV2** | Comunidad | Lin (también Mac/Win) | Vigente | Estándar en Linux (Ardour). |
| **ARA2** | Celemony | Mac, Win | Extensión | Permite que Melodyne/RX/SpectraLayers vean el audio completo de la pista. |
| **AUv3 / IAA** | Apple | iOS/iPadOS | AUv3 vigente; IAA obsoleto | — |

**Gestión de plugins**: iLok (PACE), Native Access, Waves Central, UA Connect, Plugin Alliance Installation Manager. Ubicaciones Mac: `/Library/Audio/Plug-Ins/Components` (AU), `/Library/Audio/Plug-Ins/VST3`, `/Library/Application Support/Avid/Audio/Plug-Ins` (AAX). Windows: `C:\Program Files\Common Files\VST3`.

#### 1.2.2 Drivers y motores de audio

| Driver | SO | Latencia | Notas |
|---|---|---|---|
| **Core Audio** | macOS/iOS | Muy baja, nativa | Clase compatible USB sin drivers; **Aggregate Device** (Configuración de Audio MIDI) para combinar interfaces. |
| **ASIO** | Windows | Muy baja | Estándar profesional (Steinberg). ASIO4ALL / FlexASIO como genéricos. |
| **WASAPI** (Exclusivo/Compartido) | Windows | Baja en modo exclusivo | Nativo de Windows. |
| **WDM / MME / DirectSound** | Windows | Alta | Legado, evitar para producción. |
| **ALSA** | Linux | Baja | Capa del kernel. |
| **JACK** | Linux, Mac, Win | Muy baja | Ruteo entre aplicaciones. |
| **PipeWire** | Linux | Baja | Reemplaza PulseAudio y JACK (compatible con ambos). |

**Latencia de buffer**: `t (ms) = muestras_buffer / fs × 1000`. Ej.: 128 muestras a 48 kHz = 2,67 ms (solo entrada; ida y vuelta real ≈ 2× + conversores AD/DA + latencia de seguridad del driver).

| Buffer | 44,1 kHz | 48 kHz | 96 kHz |
|---|---|---|---|
| 32 | 0,73 ms | 0,67 ms | 0,33 ms |
| 64 | 1,45 ms | 1,33 ms | 0,67 ms |
| 128 | 2,90 ms | 2,67 ms | 1,33 ms |
| 256 | 5,80 ms | 5,33 ms | 2,67 ms |
| 512 | 11,6 ms | 10,7 ms | 5,33 ms |
| 1024 | 23,2 ms | 21,3 ms | 10,7 ms |

Regla práctica: grabar con 64–128, mezclar con 512–2048.

---

### 1.3 Fundamentos de audio digital y DSP

<!-- desc: Muestreo, Nyquist, aliasing, profundidad de bits, coma flotante, dither, FFT y filtros digitales. -->
| Concepto | Definición / fórmula | Valores clave |
|---|---|---|
| **Frecuencia de muestreo (fs)** | Muestras por segundo | 44,1 kHz (CD/música), 48 kHz (video, broadcast, en vivo, Dante), 88,2/96 kHz (alta resolución), 176,4/192 kHz |
| **Teorema de Nyquist** | Frecuencia máx. representable = fs/2 | 48 kHz → 24 kHz |
| **Aliasing** | Frecuencias > fs/2 se "doblan" hacia abajo | Se evita con filtro anti-aliasing y oversampling en plugins no lineales |
| **Profundidad de bits** | Resolución de amplitud | Rango dinámico teórico ≈ 6,02·N + 1,76 dB: 16 bit ≈ 98 dB; 24 bit ≈ 146 dB (real ≈ 120 dB por el ruido analógico) |
| **32-bit float** | Coma flotante | Prácticamente sin clipping interno (≈ 1500 dB de rango); grabadoras 32-bit float (Zoom F-series, Sound Devices) eliminan el ajuste de ganancia crítico |
| **dBFS** | Decibeles respecto a escala completa digital | 0 dBFS = máximo. Nivel de trabajo típico −18 dBFS ≈ +4 dBu (EBU: −18; SMPTE: −20) |
| **Dither** | Ruido añadido al reducir profundidad | Aplicar solo al final (24→16 bit); TPDF o noise shaping |
| **Inter-sample peaks / True Peak** | Picos entre muestras tras reconstrucción | Medir en dBTP; techo −1 dBTP para streaming |
| **FFT** | Transformada rápida de Fourier | Resolución en frecuencia Δf = fs/N. N=4096 a 48 kHz → 11,7 Hz/bin. Ventanas: Hann (general), Blackman-Harris (alto rango dinámico), Flat-top (amplitud exacta), Rectangular (transitorios) |
| **Filtros FIR** | Respuesta al impulso finita | Fase lineal posible, más latencia y CPU |
| **Filtros IIR** | Respuesta infinita (biquads) | Baja latencia, fase mínima; EQs paramétricos clásicos |
| **Convolución** | Aplicar una IR a una señal | Reverbs de convolución, simulación de gabinetes, corrección de sala |
| **Fase / polaridad** | Polaridad = inversión de signo (180° en todas las frecuencias); fase = desplazamiento dependiente de la frecuencia/tiempo | El botón "Ø" invierte **polaridad**, no "fase" |
| **Retardo ↔ fase** | φ (°) = 360 · f · t | 1 ms a 500 Hz = 180° |
| **Filtro comb** | Suma de una señal con su copia retrasada | Primer nulo en f = 1/(2t) |
| **Ganancia lineal ↔ dB** | dB = 20·log10(V2/V1); potencia: 10·log10(P2/P1) | — |
| **Resampling / SRC** | Conversión de frecuencia de muestreo | Usar SRC de alta calidad (r8brain, SoX, iZotope) |
| **Clock / Word Clock** | Sincronía entre equipos digitales | Un solo maestro; BNC 75 Ω terminado; en AoIP el reloj viaja por PTP |
| **Jitter** | Variación temporal del reloj | Produce distorsión; importa más en la conversión AD/DA |

---

### 1.4 Formatos de audio

<!-- desc: WAV, AIFF, FLAC, MP3, AAC y otros formatos de audio en una tabla, con enlace a sus fichas completas. -->

Fichas completas con descripción, ventajas y usos: [Formatos de archivo › audio](#ref:14.1).

| Formato | Tipo | Extensión | Características | Uso recomendado |
|---|---|---|---|---|
| **WAV** | PCM sin compresión | `.wav` | Límite 4 GB (cabecera de 32 bits); little-endian | Universal en producción |
| **BWF** (Broadcast Wave) | PCM + metadatos | `.wav` | Chunk `bext` (timestamp/timecode, autor), iXML | Grabación de campo, post, multipista con TC |
| **RF64 / BW64** | PCM > 4 GB | `.wav` | Cabecera de 64 bits | Grabaciones largas multicanal; BW64 base de ADM |
| **AIFF** | PCM sin compresión | `.aif/.aiff` | Big-endian, origen Apple | Equivalente a WAV en Mac |
| **CAF** | Contenedor Apple | `.caf` | Sin límite de tamaño, admite PCM/ALAC/AAC | Core Audio, Logic |
| **FLAC** | Lossless | `.flac` | Reduce 40–60 %, abierto; desde v1.4 admite 32 bit | Archivo y distribución hi-fi |
| **ALAC** | Lossless | `.m4a` | Apple, abierto desde 2011 | Ecosistema Apple |
| **APE** (Monkey's Audio) | Lossless | `.ape` | Alta compresión, poco soporte | Archivo personal |
| **WavPack** | Lossless / híbrido | `.wv` | Modo híbrido lossy + corrección | Archivo |
| **MP3** | Lossy | `.mp3` | 32–320 kbps; ya libre de patentes | Compatibilidad máxima |
| **AAC** | Lossy | `.m4a/.aac` | Más eficiente que MP3; perfiles LC, HE-AAC (v1/v2) | Apple Music, YouTube, streaming |
| **Ogg Vorbis** | Lossy | `.ogg` | Abierto | Juegos, Spotify (históricamente) |
| **Opus** | Lossy | `.opus/.webm` | 6–510 kbps, latencia de algoritmo 5–66,5 ms (20 ms por defecto), voz + música | VoIP, WebRTC, Discord, streaming de baja latencia |
| **WMA** | Lossy | `.wma` | Microsoft, legado | Evitar |
| **DSD** | 1-bit delta-sigma | `.dsf/.dff` | DSD64 = 2,8224 MHz (64×44,1k), DSD128, DSD256 | Audiófilo, SACD |
| **MIDI** | Control | `.mid` | Tipo 0 (una pista), Tipo 1 (multipista) | Intercambio de partes MIDI |
| **MusicXML** | Notación | `.musicxml/.mxl` | Abierto | Intercambio entre editores de partituras |
| **Dolby Digital (AC-3) / DD+ (E-AC-3)** | Lossy multicanal | `.ac3/.ec3` | 5.1/7.1; DD+ con JOC transporta Atmos en streaming | Cine en casa, broadcast, streaming |
| **Dolby TrueHD** | Lossless multicanal | — | Atmos en Blu-ray | Blu-ray |
| **ADM BWF** | Master inmersivo | `.wav` | Lechos + objetos + metadatos ADM | Entrega de master Dolby Atmos |
| **IAB** | Inmersivo (SMPTE ST 2098-2) | `.mxf` | Cine digital | DCP inmersivo |
| **Ambisonics** | Escena 3D | `.wav` (AmbiX: ACN/SN3D) | Orden 1 (4 canales), 3er orden (16 canales) | VR/360, juegos, YouTube 360 |
| **MPEG-H / AC-4** | Next-gen broadcast | — | Objetos, personalización de diálogo | TV 3.0/ATSC 3.0 |

**Tamaño de un archivo PCM**: `bytes = fs × (bits/8) × canales × segundos`. 48 kHz / 24 bit / estéreo = 288 kB/s ≈ 1 GB por hora; 32 canales a 48k/24 ≈ 16,6 GB por hora.

---

### 1.5 Señal analógica, conectores y niveles

<!-- desc: XLR, TRS, TS, RCA, Speakon y otros conectores, señal balanceada y niveles de micrófono, instrumento y línea. -->

#### 1.5.1 Conectores y pinouts

| Conector | Pinout | Uso |
|---|---|---|
| **XLR-3** (AES14 / IEC 60268-12) | Pin 1 = masa/malla · Pin 2 = vivo (+, hot) · Pin 3 = frío (−, cold) | Micrófono, línea balanceada, AES3, DMX (no estándar, común) |
| **XLR-5** | DMX512: 1 = común · 2 = Data− · 3 = Data+ · 4 = Data2− · 5 = Data2+ (opcionales) | DMX estándar |
| **XLR-4** | Intercom/alimentación (pin 1 −, pin 4 +12 V típico en cámaras) | Alimentación de monitores/cámaras |
| **TRS 6,35 mm (1/4")** | Tip = vivo/Izq · Ring = frío/Der · Sleeve = masa | Línea balanceada (mono) o estéreo no balanceado (auriculares), inserts (Tip = send, Ring = return, convención más común) |
| **TS 6,35 mm** | Tip = señal · Sleeve = masa | Instrumento (Hi-Z), línea no balanceada, altavoz (¡no usar cable de instrumento para altavoz!) |
| **TRS 3,5 mm** | Tip = Izq · Ring = Der · Sleeve = masa | Auriculares de consumo |
| **TRRS 3,5 mm – CTIA/AHJ** | Tip = Izq · Ring1 = Der · Ring2 = **Masa** · Sleeve = **Mic** | Estándar actual (Apple, la mayoría de Android) |
| **TRRS 3,5 mm – OMTP** | Tip = Izq · Ring1 = Der · Ring2 = **Mic** · Sleeve = **Masa** | Teléfonos antiguos (Nokia, algunos Sony); inverso a CTIA |
| **RCA (phono)** | Centro = señal · Exterior = masa | Consumo, S/PDIF coaxial (75 Ω) |
| **Speakon NL2** | 1+ / 1− | Altavoz pasivo |
| **Speakon NL4** | 1+/1− (vía 1) · 2+/2− (vía 2) | Altavoz, biamplificado (1 = graves, 2 = agudos por convención) |
| **Speakon NL8** | 1± a 4± | Sistemas de 3–4 vías, line arrays |
| **DB25 – Tascam / AES59** (8 canales) | Ch1: 24(+) 12(−) 25(⏚) · Ch2: 10 23 11 · Ch3: 21 9 22 · Ch4: 7 20 8 · Ch5: 18 6 19 · Ch6: 4 17 5 · Ch7: 15 3 16 · Ch8: 1 14 2 · pin 13 sin conexión | Analógico y AES digital (estándar AES59); interfaces, patchbays |
| **DB25 – Yamaha** | Asignación distinta e incompatible con Tascam | Equipos Yamaha antiguos y algunos otros → verificar siempre en el manual |
| **BNC** | Centro = señal · Cuerpo = masa (75 Ω o 50 Ω) | Word clock, MADI, SDI, AES-3id, antenas de RF (50 Ω) |
| **TT / Bantam (4,4 mm)** | TRS miniatura | Patchbays profesionales |
| **MIDI DIN-5** | Pin 4 = fuente (+5 V vía 220 Ω) · Pin 5 = sumidero · Pin 2 = malla (solo en OUT) · 1 y 3 sin uso | MIDI 1.0, 31 250 baud, optoacoplado en la entrada |
| **MIDI TRS (3,5 mm)** | Tipo A (estándar MMA): Tip = pin 5 · Ring = pin 4 · Sleeve = pin 2 | Sintes compactos (Korg, Arturia); Tipo B invierte tip/ring |
| **EtherCON** | RJ45 con carcasa robusta | Dante, AES50, Art-Net, snakes digitales |
| **opticalCON** | Fibra en carcasa Neutrik | Snakes de fibra |

#### 1.5.2 Niveles de señal

| Nivel | Valor típico | Voltaje aprox. | Impedancia típica |
|---|---|---|---|
| **Micrófono** | −60 a −40 dBu (dinámico); hasta −20 dBu en fuentes fuertes | 0,8–8 mV | Fuente 150–600 Ω; entrada ≥ 1,5–2 kΩ |
| **Instrumento (Hi-Z)** | −20 a 0 dBu | 75–775 mV | Pastilla pasiva: entrada ≥ 1 MΩ |
| **Línea de consumo** | −10 dBV | 0,316 V RMS | No balanceada, RCA |
| **Línea profesional** | +4 dBu | 1,228 V RMS | Balanceada |
| **Altavoz** | Decenas de voltios | 10–100+ V | 2–16 Ω |
| **Línea de 70/100 V** | Distribución constante | 70,7 V / 100 V RMS | Transformadores en cada altavoz (sonorización comercial) |

- 0 dBu = 0,775 V RMS · 0 dBV = 1 V RMS · dBu = dBV + 2,21 · +4 dBu y −10 dBV difieren ≈ 11,8 dB.
- **Balanceado**: dos conductores con señal + mismo nivel de impedancia a masa; el receptor diferencial rechaza el ruido común (**CMRR**). Permite cables largos (100 m+ en línea).
- **No balanceado**: una señal + masa; mantener cables cortos (< 5–6 m).
- **Phantom power P48** (IEC 61938): +48 V ± 4 V en pines 2 y 3 respecto al pin 1, vía resistencias de 6,81 kΩ, hasta 10 mA. Variantes P24 y P12. No daña micrófonos dinámicos balanceados; **precaución** con micrófonos de cinta antiguos, cables mal cableados o al conectar/desconectar con el canal abierto (activar con fader abajo).
- **Plug-in power** (3–5 V): para cápsulas electret de consumo en entradas de 3,5 mm (grabadoras, cámaras). No confundir con phantom.
- **Caja directa (DI)**: convierte Hi-Z/no balanceada a mic balanceado. Pasiva (transformador; bueno para teclados) vs activa (requiere phantom/batería; ideal para pastillas piezo/pasivas). **Ground lift** para cortar lazos de masa en la malla de audio, **nunca** levantando la tierra del enchufe de energía.

---

### 1.6 Protocolos de audio digital y audio sobre IP (AoIP)

<!-- desc: AES3, S/PDIF, ADAT, MADI y AES50, y redes de audio como Dante, AES67, AVB y RAVENNA. -->

#### 1.6.1 Punto a punto

| Protocolo | Medio | Canales | Distancia | Conectores | Notas |
|---|---|---|---|---|---|
| **AES3 / AES-EBU** | Par trenzado 110 Ω | 2 por cable | ~100 m (más con ecualización) | XLR-3 | Profesional; AES-3id: coaxial 75 Ω/BNC hasta ~1 km |
| **S/PDIF coaxial** | Coaxial 75 Ω | 2 (o 5.1 comprimido) | ~10 m | RCA | Consumo, 0,5 Vpp |
| **S/PDIF óptico (TOSLINK)** | Fibra plástica | 2 (o 5.1 comprimido) | 5–10 m | TOSLINK | Aislamiento galvánico |
| **ADAT Lightpipe** | Fibra plástica | 8 @ 44,1/48 kHz; S/MUX: 4 @ 88,2/96; 2 @ 176,4/192 | 5–10 m | TOSLINK | Expandir entradas de interfaces |
| **MADI (AES10)** | Coaxial 75 Ω o fibra | 64 @ 48 kHz (56 en modo legado); 32 @ 96 kHz | Coax ~100 m; fibra multimodo ~2 km, monomodo más | BNC, SC/ST | Grabación multipista y broadcast |
| **USB Audio Class 2.0** | USB | Decenas de canales, hasta 32 bit/384 kHz | 5 m (USB 2.0) | USB-B/C | Class compliant en macOS; Windows 10 (1703+) incluye driver nativo |
| **Thunderbolt / PCIe** | TB/PCIe | Cientos | 2 m pasivo | USB-C | Interfaces de baja latencia (Apollo, MOTU, RME) |
| **AES50 / SuperMAC** | Cat5e+ | 48 × 48 bidireccional @ 48 kHz | 100 m | EtherCON | Behringer/Midas (X32, M32, Wing) |
| **Ultranet** (Behringer) | Cat5 | 16 canales | 75–100 m | EtherCON | Monitoreo personal (P16) |
| **SLink / dSnake** (Allen & Heath) | Cat5e+ | Varía por modelo | 100–120 m | EtherCON | SQ, Avantis, dLive; dSnake en Qu/SQ |

#### 1.6.2 Redes de audio (AoIP)

| Protocolo | Tipo | Capa | Reloj | Latencia | Notas clave |
|---|---|---|---|---|---|
| **Dante** (Audinate) | Propietario | 3 (IP, UDP) | PTPv1 (y PTPv2 en modo AES67) | 0,25–5 ms seleccionable | El más difundido; Dante Controller (gratis), Dante Virtual Soundcard (pago), Dante Via; redundancia primaria/secundaria; QoS DSCP: reloj PTP = CS7 (56), audio = EF (46); desactivar EEE en switches |
| **AES67** | Estándar abierto | 3 | PTPv2 (IEEE 1588-2008) | ~1 ms típico | Interoperabilidad entre Dante, Ravenna, Livewire+, Q-LAN; transporte RTP; descubrimiento no estandarizado (SAP/SDP manual) |
| **AVB / Milan** | IEEE 802.1 TSN | 2 (Ethernet) | gPTP (802.1AS) | 2 ms garantizados | Determinístico, reserva de ancho de banda; requiere switches AVB; Milan (Avnu) = perfil interoperable (L-Acoustics, d&b, Meyer) |
| **Ravenna** | Abierto (ALC NetworX/Lawo) | 3 | PTPv2 | Muy baja | Broadcast; compatible con AES67 |
| **SMPTE ST 2110-30/-31** | Estándar broadcast | 3 | PTP (ST 2059) | Baja | -30 = PCM (perfil AES67), -31 = AES3 transparente |
| **Livewire+** (Telos/Axia) | Propietario + AES67 | 3 | PTP | Baja | Radio |
| **Q-LAN** (QSC) | Propietario + AES67 | 3 | PTP | Baja | Instalaciones Q-SYS |
| **SoundGrid** (Waves) | Propietario | 2 | Propio | Muy baja | Procesamiento de plugins en vivo en servidores |
| **NDI Audio** | Parte de NDI | 3 | — | Variable | Audio junto a video NDI |

**Buenas prácticas Dante/AES67**: red dedicada o VLAN, switches gestionables con QoS (DSCP, cola estricta), IGMP snooping con querier si hay multicast, EEE desactivado, misma fs en todos los equipos, un solo líder de reloj (preferir la consola o un equipo con reloj estable), direccionamiento DHCP o auto-IP (169.254.x.x) — no mezclar.

---

### 1.7 Micrófonos

<!-- desc: Dinámicos, condensadores y de cinta, patrones polares y técnicas estéreo de microfonía. -->
#### 1.7.1 Tipos de transductor

| Tipo | Principio | Pros | Contras | Ejemplos clásicos |
|---|---|---|---|---|
| **Dinámico (bobina móvil)** | Bobina en campo magnético | Robusto, alto SPL, sin alimentación | Menor respuesta en agudos y transitorios | Shure SM57/SM58, Sennheiser e604/e609/e935, MD 421, Electro-Voice RE20, Shure SM7B, Beta 52A (bombo) |
| **Condensador de diafragma grande (LDC)** | Capacitor variable, requiere phantom | Detalle, sensibilidad, "presencia" | Sensible a la sala y la humedad | Neumann U 87, AKG C414, Audio-Technica AT4050/AT2020, Rode NT1 |
| **Condensador de diafragma pequeño (SDC)** | Igual, cápsula pequeña | Transitorios, polar consistente | Más ruido propio que LDC | Neumann KM 184, Rode NT5, Shure SM81, AKG C451 |
| **Electret** | Condensador con carga permanente | Barato, pequeño | Requiere bias (plug-in/phantom) | Lavaliers, medición (Behringer ECM8000, Dayton EMM-6) |
| **Cinta (ribbon)** | Cinta metálica en campo magnético | Sonido suave, figura 8 natural | Frágil (viento, golpes), baja salida | Royer R-121, Coles 4038, AEA R84 |
| **Válvulas** | Condensador con preamplificador de tubo | Carácter armónico | Fuente externa, caro | Neumann U 47/U 67, AKG C12 |
| **Boundary / PZM** | Cápsula sobre superficie | Sin filtro comb por reflexión del piso | — | Conferencias, bombo, teatro |
| **Shotgun** | Tubo de interferencia | Muy direccional en agudos | Coloración fuera de eje | Cine, TV (Sennheiser MKH 416) |
| **MEMS / USB** | Integrado | Plug & play | Limitado | Podcast básico |

#### 1.7.2 Patrones polares

| Patrón | Rechazo máximo | Notas |
|---|---|---|
| Omnidireccional | — | Sin efecto de proximidad; natural |
| Cardioide | 180° (trasera) | El más común; monitores de piso a 180° |
| Supercardioide | ≈126° | Monitores en "V" a ~125° |
| Hipercardioide | ≈110° | Más direccional, lóbulo trasero |
| Figura 8 (bidireccional) | 90° (laterales) | Blumlein, M/S, cinta |
| Lobar/Shotgun | Laterales | Captura a distancia |

- **Efecto de proximidad**: aumento de graves al acercar micrófonos direccionales.
- **Regla 3:1**: la distancia entre micrófonos debe ser ≥ 3 veces la distancia micro-fuente para minimizar filtro comb.
- **Sensibilidad**: mV/Pa ↔ dBV/Pa = 20·log10(mV/1000). Ej.: 2 mV/Pa = −54 dBV/Pa.
- **SPL máx., ruido propio (dBA), rango dinámico** son las especificaciones clave de condensadores.

#### 1.7.3 Técnicas estéreo

| Técnica | Configuración | Carácter |
|---|---|---|
| **XY** | 2 cardioides coincidentes, 90–135° | Mono-compatible, imagen estrecha |
| **ORTF** | 2 cardioides, 17 cm, 110° | Natural, buena amplitud |
| **NOS** | 2 cardioides, 30 cm, 90° | Más ancho |
| **AB (espaciado)** | 2 omnis, 40 cm–varios m | Espacioso, menos mono-compatible |
| **Blumlein** | 2 figura 8 coincidentes a 90° | Muy realista, capta sala |
| **M/S (Mid-Side)** | Cardioide (M) + figura 8 (S) | Ancho ajustable en mezcla: L = M + S, R = M − S |
| **Decca Tree** | 3 omnis en T (≈2 m entre L-R) | Orquestas, cine |
| **Spaced pair overheads / Glyn Johns / Recorderman** | Batería | Clásicos de batería |

---

### 1.8 Sonido en vivo: flujo de trabajo

<!-- desc: Documentación, estructura de ganancia, realimentación, alineación de sistema, monitoreo, inalámbricos y consolas digitales. -->
#### 1.8.1 Documentación del show
Rider técnico, stage plot, input list, patch, lista de salidas y hoja de cues: qué lleva cada uno y cómo se lee está en [Riders, stage plot, input list y patch](#ref:1.13). El *hospitality* (camerinos, alimentación) es la parte no técnica del rider.

#### 1.8.2 Estructura de ganancia (gain staging)
1. Ganancia de preamplificador hasta que la fuente pique en ≈ −18 a −12 dBFS (consola digital) dejando *headroom*.
2. Filtro pasa-altos (HPF) en todo canal que no necesite graves (voces 80–120 Hz, guitarras 80–100 Hz, overheads 150–300 Hz).
3. Faders cerca de 0 dB (unidad) para máxima resolución.
4. Bus master sin clip; limitador de protección en procesador de sistema.

#### 1.8.3 Realimentación (feedback)
- Causa: ganancia de lazo ≥ 1 en alguna frecuencia.
- Prevención: posición de micrófonos/monitores según patrón polar, distancia, ganancia antes de realimentación (**GBF**), ecualizar monitores ("ring out" con EQ gráfico/paramétrico y RTA), usar IEM.
- **PAG y NAG** (ganancia acústica potencial y necesaria) para sonorizar voz: fórmula, convención y ejemplo en [Sonido en vivo y sistemas](#ref:13.17).

#### 1.8.4 Alineación de sistema
- **Velocidad del sonido**: c ≈ 331,3 + 0,606·T(°C) m/s → 343 m/s a 20 °C (≈ 2,92 ms por metro; ≈ 0,89 ms por pie).
- **Delay de torres y fills**: dibujar el punto de escucha que se quiere alinear, medir desde ahí la distancia al sistema principal y al refuerzo, y sumar las latencias electrónicas de cada camino. La separación entre cajas no sirve como dato general. Unos milisegundos extra para que la imagen siga en el escenario (precedencia) se deciden después de alinear y se verifican midiendo. Fórmula en [Retardo de un refuerzo](#ref:13.17).
- **Alineación sub-top**: igualar fase en la zona de cruce midiendo con función de transferencia (Smaart, SysTune, Open Sound Meter, REW).
- **Arreglos de subwoofers**: arco por delay, **end-fire** (subs en línea, delay = separación/c), **cardioide por gradiente** (un sub invertido y retrasado), **LCR vs sub central**.
- **Ley del cuadrado inverso**: fuente puntual −6 dB al duplicar la distancia; fuente lineal (campo cercano) ≈ −3 dB por duplicación.
- **SPL máximo esperado**: SPL = Sensibilidad (1 W/1 m) + 10·log10(P) − 20·log10(d).

#### 1.8.5 Monitoreo
- **Wedges**: mezcla por auxiliares pre-fader.
- **IEM**: menor volumen en escenario, menos realimentación; usar limitador; vigilar dosis de exposición.
- **Monitoreo personal**: Behringer P16, Aviom, Allen & Heath ME-1, apps (X32-Q, Mixing Station, SQ4You).

#### 1.8.6 Inalámbricos
Coordinación de frecuencias, intermodulación, antenas, lectura RF y AF y qué registrar: ver [Inalámbricos y RF de escenario](#ref:1.14). En Colombia el espectro lo regula la **ANE**: verificar la banda antes de comprar o alquilar equipos.

#### 1.8.7 Consolas digitales y editores offline

| Familia | Fabricante | Editor offline / app | Protocolos |
|---|---|---|---|
| X32 / M32 | Behringer / Midas | X32-Edit, M32-Edit, Mixing Station | AES50, Ultranet, OSC (UDP 10023) |
| WING | Behringer | WING Edit, Co-Pilot | AES50, StageConnect, Dante/MADI (tarjetas) |
| Midas HD96 / PRO | Midas | HD96 Edit | AES50, MADI, Dante |
| CL / QL / DM7 | Yamaha | Yamaha Editor, StageMix | Dante integrado |
| RIVAGE PM | Yamaha | RIVAGE PM Editor, StageMix | Dante mediante tarjetas HY según el motor DSP |
| TF | Yamaha | TF Editor, StageMix | Dante con tarjeta NY64-D en la ranura de expansión |
| DM3 | Yamaha | DM3 Editor, StageMix | Dante 16 × 16 integrado; USB 18 × 18 |
| DM3 Standard | Yamaha | DM3 Editor, StageMix | **Sin Dante**; USB 18 × 18 |
| SQ / Avantis / dLive / CQ / Qu | Allen & Heath | MixPad, Director, CQ-MixPad | SLink, dSnake, Dante |
| Si / Vi | Soundcraft (HARMAN) | ViSi Remote | MADI, Dante |
| SD / Quantum | DiGiCo | Offline SD software | MADI, Optocore, Dante |
| VENUE S6L | Avid | VENUE software | AVB, Dante, MADI |
| StudioLive Series III | PreSonus | UC Surface | AVB, USB |

Confirmar siempre la variante exacta: dentro de una misma familia cambian las tarjetas opcionales, el control remoto de preamplificadores y el número de canales disponible a 96 kHz.

---

### 1.9 Loudness, mastering y entrega por destino

<!-- desc: Cifras de sonoridad y pico por destino, qué significa cada lectura del medidor, cálculos de ganancia y control de calidad de una entrega. -->

Cada cifra responde a una pregunta distinta: un **ajuste de reproducción** (lo que hace la plataforma al reproducir), un **consejo de mastering**, un **requisito de entrega** que puede rechazar el archivo o una **medición basada en diálogo**. Antes de usar un número, mira qué tipo de cifra es y sobre qué se mide.

#### 1.9.1 Destinos y cifras

| Destino | Tipo de cifra | Sonoridad | Pico máximo | Cómo se mide y qué tener en cuenta |
|---|---|---|---|---|
| Spotify (música) | Reproducción y consejo de mastering | Reproduce a −14 LUFS (modo Normal); Alto −11; Bajo −19 | Consejo: −1 dBTP; si el máster es más fuerte que −14 LUFS, −2 dBTP | Normaliza el álbum completo con una sola ganancia cuando se escucha en orden y por pista en aleatorio o listas. Solo sube una pista hasta dejar 1 dB de margen de pico. El reproductor web y equipos de terceros no normalizan. |
| Apple Music (estéreo) | Reproducción | Sound Check iguala el volumen al reproducir | No hay un objetivo de sonoridad obligatorio para el máster estéreo | Apple Digital Masters pide fuente de 24 bits y revisar que la codificación no recorte. |
| Apple Music (Dolby Atmos) | Requisito de entrega | Máximo −18 LKFS integrado | −1 dBTP | ITU-R BS.1770-4. BWF ADM, LPCM 24 bits a 48 o 96 kHz, sincronizado con el máster estéreo y hecho desde multipista o stems (no por *upmix* del estéreo). |
| Apple Podcasts | Recomendación antes de codificar | −16 LKFS ± 1 dB | −1 dBTP | Medir el episodio completo. |
| YouTube | Sin cifra publicada | No publica un objetivo de sonoridad | — | La guía de subida pide audio a 48 kHz. Las lecturas de −14 LUFS que circulan son observaciones del reproductor, no un requisito. |
| TIDAL, Amazon Music, Deezer | Sin especificación primaria confirmada | Verificar por servicio y fecha | — | No llenar la casilla con cifras de tablas de terceros. Si haces una prueba, anota servicio, aplicación, ajuste de normalización y fecha. |
| EBU R 128 (TV y radio en Europa) | Recomendación de programa | −23,0 LUFS | −1 dBTP (producción PCM) | Desde la versión de 2020: hasta ±1 LU cuando no se puede normalizar exacto (por ejemplo en directo), sin volverlo costumbre, y ±0,2 LU de tolerancia de medición en control de calidad. El ±0,5 LU de muchas tablas es de la versión de 2014. |
| ATSC A/85:2026 (TV en EE. UU.) | Práctica recomendada | −24 LKFS sin metadatos ni otro acuerdo; variación de medición de unos ±2 dB | −2 dBTP | Larga duración: medir el diálogo durante todo el programa. Corta duración (anuncios): programa completo. Para streaming de TV sugiere un único objetivo entre −23 y −27 LKFS. |
| Netflix (series y películas) | Requisito de entrega | −27 LKFS ± 2 LU, medido sobre el diálogo (BS.1770-1, *dialog-gated*) | −2 dBTP | La hoja de cada tipo de encargo (doblaje, M&E, publicidad) cambia la medición. Un preset genérico «Netflix» oculta esas diferencias. |
| AES TD1008 (distribución de música) | Recomendación técnica a distribuidores | Álbum: la pista más fuerte a −14 LUFS. Por pista: −16 LUFS. Palabra: −18 LUFS | −1 dBTP a la entrada del codificador con pérdida | Explica por qué la normalización por álbum conserva el contraste entre canciones. |

Fuentes: [Spotify for Artists](https://support.spotify.com/artists/article/loudness-normalization/) · [Apple, perfil inmersivo](https://help.apple.com/itc/videoaudioassetguide/en.lproj/itcf946aaace.html) · [Apple Podcasts](https://podcasters.apple.com/support/893-audio-requirements) · [EBU R 128](https://tech.ebu.ch/publications/r128) · [ATSC A/85, anexo M](https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf) · [Netflix](https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5) · [AES TD1008](https://aes.org/publications/standards/preview.cfm?ID=114). Normas completas en [Sonoridad y broadcast](#ref:12.8).

#### 1.9.2 Qué indica cada lectura del medidor

| Lectura | Qué indica | Cómo usarla |
|---|---|---|
| LUFS-I / LKFS integrado | Sonoridad de todo el programa con el algoritmo BS.1770 (ponderación K y compuertas). LUFS y LKFS son la misma escala. | Reiniciar el medidor y reproducir el contenido completo. Anotar si se midió el programa entero o solo el diálogo. |
| LUFS-M y LUFS-S | Ventanas de unos 400 ms (momentánea) y 3 s (corto plazo). | Revisar una frase, una transición o un coro. Para aceptar una entrega manda la métrica de la ficha. |
| LU | Diferencia de sonoridad. | Con ganancia lineal, +1 dB ≈ +1 LU. |
| Pico de muestra y true peak | El primero toma la muestra mayor; el segundo estima el pico de la onda reconstruida y puede ser más alto. | Anotar dBTP cuando la ficha pide true peak. Volver a medir después de convertir o codificar. |
| LRA | Rango estadístico de sonoridad en LU. | Comparar la variación interna de un programa; depende del contenido y su duración. |
| PLR | Diferencia entre true peak máximo y sonoridad integrada. | −1 dBTP con −14 LUFS da 13 dB. Es un descriptor más, junto con la escucha. |
| RMS | Nivel eficaz con una ventana y referencia definidas. | Documentar calibración y método. ACX (audiolibros) lo verifica con sus propias reglas. |
| dB SPL / LAeq,T | Presión sonora en el espacio y nivel equivalente ponderado A en un intervalo. | El LUFS de un archivo no determina el SPL de la sala; ver [Ruido ocupacional y escucha segura](#ref:12.5). |

Medidores: Youlean Loudness Meter, iZotope Insight, NUGEN VisLM, Waves WLM, `pyloudnorm` en Python y el filtro `ebur128` de FFmpeg.

#### 1.9.3 Dos cálculos a mano

**Bajar a −14 LUFS.** Una canción mide −10 LUFS-I y −0,8 dBTP. Llevarla a −14 LUFS por ganancia lineal es restar 4 dB; el pico estimado pasa a −4,8 dBTP. Bajar conserva la dinámica que quedó en el archivo: lo recortado en el mastering sigue recortado.

**Subir hasta el margen disponible.** Un programa mide −20 LUFS-I y −3 dBTP. Llegar a −16 LUFS pide +4 dB y el pico iría a +1 dBTP. Con techo de −1 dBTP solo caben +2 dB: unos −18 LUFS-I y −1 dBTP. Para cumplir ambos límites hay que identificar qué transitorios fijan el pico, tratarlos (limitación o edición) y volver a medir la exportación.

#### 1.9.4 Control de calidad de una entrega

1. Anotar destinatario, tipo de activo, canales, frecuencia de muestreo, resolución, versión del documento de especificaciones y método de sonoridad.
2. Escuchar inicio, final, empalmes, sibilancias, graves y cambios de sección; comparar con referencias a volumen igualado.
3. Medir el archivo exportado completo: integrado, true peak máximo, LRA cuando aplique y la ubicación de cada incidencia.
4. Revisar duración, orden y nombre de canales, polaridad, compatibilidad mono si aplica y sincronía con imagen. En un álbum, también las transiciones.
5. Si habrá codificación con pérdida, codificar una prueba, decodificarla, escucharla y medirla. Anotar si las cifras son del PCM o del archivo codificado.
6. Guardar informe, versión del máster y especificación usada. Para intercambio, una suma SHA-256 confirma que la copia recibida es idéntica (ver [Entregas e integridad](#ref:9.5)).

**Medición reproducible con FFmpeg.** El primer comando mide la primera pista de audio con el resumen EBU y true peak; el segundo muestra las características del archivo. El filtro mide programa completo; una entrega con medición de diálogo necesita el método del cliente.

```bash
ffmpeg -hide_banner -nostats -i "master.wav" -map 0:a:0 -af ebur128=peak=true -f null -
ffprobe -v error -show_format -show_streams -of json "master.wav"
```

### 1.10 Notación musical

<!-- desc: Programas para escribir partituras, de Sibelius y Dorico a MuseScore y LilyPond. -->
| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **Sibelius** (Avid) | Mac, Win, iPad | Sub (First/Artist/Ultimate) | Estándar editorial y educativo |
| **Dorico** (Steinberg) | Mac, Win, iPad | Pago (Pro/Elements) · **SE gratis** | Grabado de altísima calidad, modo reproducción con VST |
| **MuseScore Studio** | Mac, Win, Lin | OSS | Muy completo; Muse Sounds gratis vía MuseHub |
| **LilyPond** | Mac, Win, Lin | OSS | Notación por código (texto → PDF), calidad de grabado clásica |
| **Flat.io** | Web | Freemium | Colaborativo, integración Google Classroom |
| **Noteflight** | Web | Freemium | Educativo |
| **Guitar Pro** | Mac, Win, iOS | Pago | Tablaturas |
| **TuxGuitar** | Mac, Win, Lin | OSS | Alternativa libre a Guitar Pro (abre .gp) |
| **Finale** (MakeMusic) | — | **Descontinuado (2024)** | Migrar a Dorico (ofreció descuento de migración) |

---

### 1.11 Teoría musical y MIDI de referencia rápida

<!-- desc: Frecuencias de notas, intervalos, escalas, tiempos de delay por tempo, bandas de ecualización y mensajes MIDI. -->
#### 1.11.1 Frecuencias de notas (A4 = 440 Hz, temperamento igual)
`f = 440 · 2^((n − 69)/12)`, con n = número de nota MIDI. Nota MIDI desde frecuencia: `n = 69 + 12·log2(f/440)`.

| Nota | Octava 1 | Octava 2 | Octava 3 | Octava 4 | Octava 5 |
|---|---|---|---|---|---|
| C (Do) | 32,70 | 65,41 | 130,81 | 261,63 (MIDI 60) | 523,25 |
| D (Re) | 36,71 | 73,42 | 146,83 | 293,66 | 587,33 |
| E (Mi) | 41,20 | 82,41 | 164,81 | 329,63 | 659,26 |
| F (Fa) | 43,65 | 87,31 | 174,61 | 349,23 | 698,46 |
| G (Sol) | 49,00 | 98,00 | 196,00 | 392,00 | 783,99 |
| A (La) | 55,00 | 110,00 | 220,00 | 440,00 (MIDI 69) | 880,00 |
| B (Si) | 61,74 | 123,47 | 246,94 | 493,88 | 987,77 |

Rangos útiles: piano A0 27,5 Hz – C8 4186 Hz · bajo eléctrico E1 41,2 Hz · guitarra E2 82,4 Hz – ≈ E6 1319 Hz · voz masculina fundamental ≈ 85–180 Hz · femenina ≈ 165–255 Hz.

#### 1.11.2 Intervalos

| Semitonos | Intervalo | Razón justa | Cents (temperado) |
|---|---|---|---|
| 0 | Unísono | 1:1 | 0 |
| 1 | 2ª menor | 16:15 | 100 |
| 2 | 2ª mayor | 9:8 | 200 |
| 3 | 3ª menor | 6:5 | 300 |
| 4 | 3ª mayor | 5:4 | 400 |
| 5 | 4ª justa | 4:3 | 500 |
| 6 | Tritono | 45:32 | 600 |
| 7 | 5ª justa | 3:2 | 700 |
| 8 | 6ª menor | 8:5 | 800 |
| 9 | 6ª mayor | 5:3 | 900 |
| 10 | 7ª menor | 16:9 | 1000 |
| 11 | 7ª mayor | 15:8 | 1100 |
| 12 | Octava | 2:1 | 1200 |

#### 1.11.3 Escalas y modos (en semitonos)
Mayor (Jónico) 2-2-1-2-2-2-1 · Dórico 2-1-2-2-2-1-2 · Frigio 1-2-2-2-1-2-2 · Lidio 2-2-2-1-2-2-1 · Mixolidio 2-2-1-2-2-1-2 · Menor natural (Eólico) 2-1-2-2-1-2-2 · Locrio 1-2-2-1-2-2-2 · Menor armónica 2-1-2-2-1-3-1 · Menor melódica (asc.) 2-1-2-2-2-2-1 · Pentatónica mayor 2-2-3-2-3 · Pentatónica menor 3-2-2-3-2 · Blues 3-2-1-1-3-2.

Acordes: mayor (1-3-5), menor (1-♭3-5), disminuido (1-♭3-♭5), aumentado (1-3-♯5), sus2, sus4, maj7 (1-3-5-7), 7 (1-3-5-♭7), m7 (1-♭3-5-♭7), m7♭5 (1-♭3-♭5-♭7), dim7 (1-♭3-♭5-𝄫7), add9, 6, 9, 11, 13.

#### 1.11.4 Tempo → tiempos de delay/reverb
`ms por negra = 60 000 / BPM`. Corchea = ÷2 · semicorchea = ÷4 · blanca = ×2 · **puntillo = ×1,5** · **tresillo = ×2/3**.

| BPM | Negra | Corchea | Corchea con puntillo | Semicorchea |
|---|---|---|---|---|
| 80 | 750 ms | 375 | 562,5 | 187,5 |
| 90 | 666,7 | 333,3 | 500 | 166,7 |
| 100 | 600 | 300 | 450 | 150 |
| 110 | 545,5 | 272,7 | 409,1 | 136,4 |
| 120 | 500 | 250 | 375 | 125 |
| 128 | 468,8 | 234,4 | 351,6 | 117,2 |
| 140 | 428,6 | 214,3 | 321,4 | 107,1 |

Frecuencia LFO sincronizada: `Hz = BPM / 60 × (notas por negra)`.

#### 1.11.5 Bandas de ecualización (guía práctica)

| Banda | Rango | Carácter |
|---|---|---|
| Sub-graves | 20–60 Hz | Se siente más que se oye; kick/sub |
| Graves | 60–250 Hz | Cuerpo, calidez; exceso = "boomy" |
| Medios-bajos | 250–500 Hz | "Barro" (mud) |
| Medios | 500 Hz–2 kHz | "Nasal/caja" (honk ≈ 800 Hz–1 kHz) |
| Medios-altos | 2–4 kHz | Inteligibilidad, ataque; exceso = fatiga |
| Presencia | 4–6 kHz | Claridad, cercanía; sibilancia 5–8 kHz |
| Brillo / aire | 6–20 kHz | Brillo, "aire" (10–16 kHz) |

#### 1.11.6 MIDI

| Elemento | Detalle |
|---|---|
| MIDI 1.0 | 16 canales; notas 0–127 (C4 = 60 en convención Yamaha/MMA; algunos fabricantes llaman C3 a la nota 60); velocity 0–127; 31 250 baud |
| Mensajes | Note On (9n), Note Off (8n), Control Change (Bn), Program Change (Cn), Pitch Bend (En, 14 bits), Aftertouch (Dn canal / An polifónico), SysEx (F0…F7), Clock (F8, 24 ppqn), Start/Continue/Stop (FA/FB/FC) |
| CC clave | 1 Modulación · 2 Breath · 4 Pedal · 7 Volumen · 10 Paneo · 11 Expresión · 64 Sustain · 71 Resonancia · 74 Brillo/cutoff · 91 Reverb · 93 Chorus · 120 All Sound Off · 121 Reset All Controllers · 123 All Notes Off |
| MIDI 2.0 | 32 bits de resolución, Property Exchange, perfiles, UMP; soporte en macOS reciente y Windows MIDI Services |
| MPE | MIDI Polyphonic Expression: un canal por nota (Roli, Linnstrument, Osmose) |
| Transportes | DIN-5, TRS tipo A/B, USB-MIDI, BLE-MIDI (inalámbrico), RTP-MIDI / Network MIDI (Mac: Configuración de Audio MIDI → Red) |
| **MTC / SMPTE LTC** | Sincronía por timecode: 24, 25, 29,97 DF (drop-frame), 30 fps |
| **MSC** | MIDI Show Control (teatro: GO, STOP, cue lists) |

---

### 1.12 Glosario de audio

<!-- desc: Términos de ganancia, dinámica, ecualización, efectos, mezcla, grabación, audio digital, mastering y sonido en vivo, con su significado y uso. -->

Cada término trae qué significa y, cuando aplica, para qué se usa en la práctica. Los términos de acústica están en [Glosario acústico](#ref:2.9) y los de redes en [Glosario de redes](#ref:8.7).

#### 1.12.1 Ganancia, niveles y medición

Ganancia (gain, trim)
:   Amplificación que el preamplificador aplica a la señal de entrada. Se ajusta una vez por fuente y define el nivel con el que trabaja todo el canal.
:   **Uso:** llevar cada fuente a un nivel nominal parecido (por ejemplo picos cerca de −18 a −12 dBFS en digital) antes de tocar faders o procesos.

Gain staging (estructura de ganancia)
:   Reparto ordenado de ganancia a lo largo de toda la cadena: preamplificador, procesos, buses, salida y amplificación, de modo que ninguna etapa sature ni quede cerca de su ruido.
:   **Uso:** cuando algo distorsiona o hay soplido, revisar etapa por etapa en vez de compensar con el fader. Ver [Estructura de ganancia](#ref:1.8).

Headroom (margen)
:   Diferencia en dB entre el nivel de trabajo y el nivel máximo antes de distorsionar.
:   **Uso:** dejar 12–18 dB de margen en grabación digital para absorber transitorios inesperados.

Piso de ruido (noise floor)
:   Nivel del ruido propio de un equipo o de una sala cuando no hay señal útil.
:   **Uso:** si la ganancia es baja, la señal queda cerca del piso de ruido y luego, al subirla, aparece el soplido.

Rango dinámico
:   Diferencia entre el nivel más alto que un sistema maneja sin distorsión y su piso de ruido. En una interpretación, diferencia entre los pasajes más suaves y más fuertes.

Relación señal/ruido (SNR)
:   Diferencia en dB entre un nivel de referencia de la señal y el ruido. Mientras más alta, más limpio el sistema.

Factor de cresta (crest factor)
:   Relación entre el pico y el valor eficaz (RMS) de una señal. Una batería tiene factor de cresta alto; una distorsión saturada, bajo.
:   **Uso:** explica por qué dos señales con el mismo pico suenan con sonoridad muy distinta.

dBFS
:   Decibeles relativos a la escala completa digital. 0 dBFS es el máximo representable; todo nivel digital es negativo.

dBu y dBV
:   Niveles de tensión: 0 dBu = 0,775 V RMS y 0 dBV = 1 V RMS. El nivel de línea profesional es +4 dBu (1,23 V) y el doméstico −10 dBV (0,316 V). Calculadora en [dBu · dBV · voltios](#/calc/niveles).

Nivel de micrófono, instrumento y línea
:   Tres rangos de señal: micrófono (milivoltios, necesita preamplificador), instrumento (alta impedancia, guitarra o bajo pasivos) y línea (cientos de milivoltios a voltios, consolas e interfaces).
:   **Uso:** un instrumento pasivo conectado a una entrada de línea suena opaco y débil; se usa una DI o una entrada Hi-Z.

Clipping (recorte)
:   Distorsión que aparece cuando la señal intenta superar el máximo de una etapa. En digital es recorte duro e inmediato; en analógico suele ser más gradual.

Medidor de picos, VU y PPM
:   El medidor de picos muestra cada muestra máxima; el VU promedia unos 300 ms y se acerca a la sonoridad percibida; el PPM tiene integración corta y caída lenta, usado en broadcast.
:   **Uso:** picos para evitar recorte; VU o LUFS para juzgar nivel percibido.

True peak (pico real)
:   Estimación del pico de la forma de onda reconstruida entre muestras. Puede superar el pico de muestra y saturar al convertir o codificar. Se expresa en dBTP.

Impedancia de entrada y de salida
:   Una salida de baja impedancia conectada a una entrada de impedancia mucho mayor (unas 10 veces o más, conexión *bridging*) transfiere la tensión casi sin pérdida. Es la regla habitual en audio profesional.

Balanceado y no balanceado
:   Una conexión balanceada lleva la señal por dos conductores con la misma impedancia respecto a tierra; la entrada diferencial cancela el ruido que llega igual a ambos. La no balanceada usa un conductor y la malla.
:   **Uso:** tiradas largas siempre balanceadas (XLR o TRS). Ver [Señal analógica, conectores y niveles](#ref:1.5).

Phantom power (P48)
:   Alimentación de +48 V que la consola envía por los pines 2 y 3 del XLR para micrófonos de condensador y DI activas.
:   **Uso:** activarla con el canal en silencio; no conectar ni desconectar con la alimentación activa para evitar golpes en el sistema.

Caja directa (DI)
:   Convierte una señal no balanceada de alta impedancia (instrumento, teclado) en señal balanceada de baja impedancia a nivel de micrófono. Puede ser pasiva (transformador) o activa.
:   **Uso:** teclados, bajos y salidas de computador hacia el stagebox; el interruptor *ground lift* ayuda con zumbidos de tierra.

Pad
:   Atenuador fijo (−10, −20 dB) antes del preamplificador o en el micrófono para fuentes muy fuertes.

Polaridad y fase
:   Polaridad es la inversión de la señal (multiplicar por −1), igual en todas las frecuencias. Fase es la relación temporal entre dos señales, que varía con la frecuencia.
:   **Uso:** el botón Ø de la consola invierte polaridad; para alinear dos micrófonos a distinta distancia se usa retardo.

#### 1.12.2 Dinámica

Compresor
:   Reduce el rango dinámico: cuando la señal supera el umbral la atenúa según la relación (*ratio*). Parámetros: umbral, ratio, ataque, release (liberación), knee (curva de transición) y makeup (ganancia de compensación).
:   **Uso:** mantener una voz estable en la mezcla; con ataque lento deja pasar el transitorio y da pegada, con ataque rápido lo controla.

Limitador
:   Compresor con relación muy alta (de 10:1 a infinito) y ataque muy rápido que impide superar un techo.
:   **Uso:** proteger altavoces y transmisores; en mastering, fijar el techo de true peak.

Compresión paralela
:   Mezcla de la señal original con una copia muy comprimida. Sube los detalles suaves sin aplastar los transitorios.
:   **Uso:** baterías y voces que necesitan cuerpo sin perder ataque.

Compresión multibanda
:   Divide la señal en bandas de frecuencia y comprime cada una por separado.
:   **Uso:** controlar un grave que se dispara sin afectar las voces; en mastering, con cuidado.

Expansor
:   Lo contrario de un compresor: baja todavía más la señal que cae por debajo del umbral, aumentando el rango dinámico.

Gate (puerta de ruido)
:   Expansor extremo que cierra el canal cuando la señal cae por debajo del umbral. Parámetros: umbral, ataque, hold, release y rango.
:   **Uso:** cortar el sangrado entre tambores de una batería; en vivo, con rango moderado para que no corte colas naturales.

De-esser
:   Compresor que actúa solo sobre la banda de sibilancias (aprox. 4–10 kHz) cuando estas superan el umbral.

Sidechain (cadena lateral) y ducking
:   El compresor o la puerta reaccionan a otra señal distinta a la que procesan. *Ducking* es bajar una señal cuando aparece otra.
:   **Uso:** bajar la música cuando habla el locutor; hacer que el bajo ceda ante el bombo.

Transient shaper
:   Proceso que realza o suaviza el ataque y el sostenido de una señal sin depender de un umbral.

#### 1.12.3 Ecualización y filtros

Ecualizador paramétrico
:   EQ con bandas de frecuencia, ganancia y ancho (Q) ajustables.
:   **Uso:** cortes estrechos para resonancias; realces amplios y suaves para color.

Q y ancho de banda
:   Q es la frecuencia central dividida entre el ancho de banda a −3 dB. Q alto es estrecho (quirúrgico) y Q bajo es amplio (musical).

Shelving (estantería)
:   Banda que sube o baja todo lo que está por encima (agudos) o por debajo (graves) de una frecuencia.

Filtro pasa-altos (HPF, low cut)
:   Atenúa lo que está por debajo de la frecuencia de corte, con una pendiente en dB por octava (12, 18, 24…).
:   **Uso:** quitar en cada canal la energía grave que no aporta: voces desde unos 80–120 Hz según la fuente.

EQ gráfico
:   Bandas fijas (por ejemplo 31 a 1/3 de octava) con faders de ganancia.
:   **Uso:** ajustar monitores y sistemas; ya no es la herramienta principal de alineación.

EQ dinámico
:   Banda de EQ que solo actúa cuando la energía en su rango supera un umbral.
:   **Uso:** controlar una resonancia que aparece en ciertas notas sin dejar la voz opaca el resto del tiempo.

EQ de fase lineal
:   EQ que no altera la relación de fase entre frecuencias, a costa de latencia y pre-eco. Se usa en mastering y en procesos de sistema.

Notch
:   Corte muy estrecho y profundo en una frecuencia, útil contra un tono o una realimentación puntual.

#### 1.12.4 Efectos de tiempo y modulación

Reverb
:   Simula las reflexiones de un espacio. Parámetros clave: pre-delay (tiempo hasta la primera reflexión), decay o tiempo de reverberación, primeras reflexiones, densidad y amortiguación de agudos.
:   **Uso:** pre-delay de 20–40 ms separa la voz de su reverb y mantiene inteligibilidad.

Delay (eco)
:   Repetición de la señal tras un tiempo. Parámetros: tiempo, realimentación (feedback) y filtros de las repeticiones. Puede sincronizarse al tempo; ver [calculadora de tempo](#/calc/tempo).

Efecto Haas (precedencia)
:   Con dos sonidos iguales separados menos de unos 30–40 ms, el oído los fusiona y localiza la fuente en el que llega primero.
:   **Uso:** alinear torres de delay unos milisegundos detrás del sistema principal para que la imagen siga en el escenario.

Chorus, flanger y phaser
:   Modulaciones basadas en retardos cortos y variables (chorus, flanger) o en filtros pasa-todo (phaser) que crean desplazamientos de fase en movimiento.

Filtro peine (comb filter)
:   Patrón de picos y cancelaciones que aparece al sumar una señal con una copia retardada de sí misma.
:   **Uso:** explica el sonido hueco de dos micrófonos a distinta distancia de una fuente o de un micrófono cerca de una superficie reflectante.

Saturación
:   Distorsión armónica suave, propia de cinta, válvulas o transformadores, que añade armónicos y densidad.

Corrección de afinación (pitch correction)
:   Proceso que lleva cada nota a la afinación más cercana de una escala, de forma natural o como efecto evidente.

#### 1.12.5 Mezcla y ruteo

Canal (channel strip)
:   Ruta completa de una entrada en la consola: preamplificador, filtro, puerta, compresor, EQ, inserciones, envíos, panorama y fader.

Bus y subgrupo
:   Punto donde se suman varias señales. Un subgrupo suma canales (por ejemplo toda la batería) para procesarlos y controlarlos juntos.

Auxiliar (envío) pre y post fader
:   Envío independiente desde cada canal hacia un bus auxiliar. Pre fader no depende del fader principal; post fader sí lo sigue.
:   **Uso:** monitores pre fader; envíos a reverb post fader para que el efecto siga el nivel del canal.

VCA y DCA
:   Control remoto de nivel de varios canales a la vez sin sumar su audio. El VCA mueve los niveles de los canales asignados; el audio sigue su ruta normal.
:   **Uso:** bajar toda la banda de vientos con un fader sin cambiar los envíos post fader ni crear otra suma.

Insert (envío y retorno)
:   Punto de corte en un canal para sacar la señal a un procesador y regresarla en el mismo lugar de la ruta.

Matriz
:   Salidas que mezclan buses (no canales) con niveles independientes.
:   **Uso:** alimentar fills, delays, grabación o transmisión con mezclas derivadas del master.

Panorama y ley de panorama
:   Ubicación de la señal entre izquierda y derecha. La ley de panorama define cuánto baja una señal al centro (−3 o −4,5 dB típicos) para que su nivel percibido se mantenga al moverla.

Mid/Side (M/S)
:   Representación estéreo como suma (centro, M = L + R) y diferencia (laterales, S = L − R). Permite procesar centro y ancho por separado.

Stem
:   Submezcla de un grupo de instrumentos exportada como archivo: batería, bajo, voces, efectos. Suma de stems = mezcla completa.

Escena (snapshot)
:   Memoria del estado de la consola. Puede recuperar todo o solo los parámetros incluidos en su alcance (*recall scope*).

#### 1.12.6 Grabación y edición

Toma y comping
:   Cada grabación de una parte es una toma; comping es construir la versión final eligiendo los mejores fragmentos de varias tomas.

Punch-in y punch-out
:   Grabar solo un tramo de una pista ya grabada, entrando y saliendo de grabación en puntos definidos.

Pre-roll
:   Tiempo de reproducción antes del punto de grabación para que el músico entre a tiempo.

Overdub
:   Grabar una parte nueva escuchando las ya grabadas.

Click (metrónomo)
:   Pulso de referencia para grabar a tempo fijo; facilita la edición y el uso de loops y efectos sincronizados.

Cuantización, groove y swing
:   Cuantizar alinea notas o golpes a una cuadrícula; el groove aplica un patrón de desplazamientos; el swing retrasa las subdivisiones pares.

Crossfade (fundido cruzado)
:   Fundido entre el final de un clip y el inicio de otro para evitar clics en los cortes.

Bounce, render y freeze
:   Bounce o render convierte pistas con procesos en un archivo de audio; freeze hace lo mismo de forma temporal para ahorrar CPU sin perder la edición.

Latencia de ida y vuelta (round-trip)
:   Tiempo total desde que el sonido entra al convertidor hasta que sale procesado: conversión, buffer de entrada, proceso, buffer de salida y conversión.
:   **Uso:** para grabar, buffer bajo (64–128 muestras); para mezclar, buffer alto.

Monitoreo directo
:   Escucha de la entrada desde la interfaz, antes del computador, sin la latencia del DAW.

#### 1.12.7 Audio digital

Frecuencia de muestreo
:   Muestras por segundo (44,1, 48, 96 kHz). Define la frecuencia máxima representable, que es la mitad (frecuencia de Nyquist). Ver [Fundamentos de audio digital](#ref:1.3).

Profundidad de bits
:   Bits por muestra. Cada bit agrega unos 6 dB de rango dinámico teórico: 16 bits ≈ 96 dB, 24 bits ≈ 144 dB.

Coma flotante de 32 bits
:   Formato que permite representar niveles por encima de 0 dBFS dentro del archivo o del proceso sin recorte. El recorte ocurre al convertir a entero o en el convertidor.

Dither
:   Ruido de muy bajo nivel que se añade al reducir la profundidad de bits para convertir la distorsión de cuantización en un ruido uniforme.
:   **Uso:** una sola vez, al final, cuando el máster pasa de 24 a 16 bits.

Aliasing
:   Frecuencias por encima de Nyquist que se reflejan como frecuencias falsas audibles. Se evita con filtros antialiasing y sobremuestreo en procesos no lineales.

Reloj (word clock)
:   Referencia que define el instante de cada muestra. En un sistema digital debe haber un solo maestro y el resto sigue a ese reloj.
:   **Uso:** clics y chasquidos periódicos entre equipos suelen indicar dos relojes sin sincronizar.

Jitter
:   Variación temporal del instante de muestreo respecto al ideal. Degrada la conversión cuando ocurre en el convertidor.

Conversión de frecuencia de muestreo (SRC)
:   Cambio de frecuencia de muestreo por cálculo. Permite conectar equipos a 44,1 y 48 kHz o entregar en otra frecuencia.

#### 1.12.8 Síntesis y muestreo

Envolvente ADSR
:   Forma en que un parámetro cambia en el tiempo al tocar una nota: Attack (subida), Decay (caída), Sustain (nivel sostenido) y Release (caída al soltar).

Oscilador y LFO
:   El oscilador genera la forma de onda base del sonido; el LFO es un oscilador lento que modula otros parámetros (vibrato, trémolo, filtros).

Sample, loop y one-shot
:   Un sample es un fragmento grabado; un loop se repite a tempo; un one-shot suena completo una vez al dispararlo.

Capas de velocidad y round-robin
:   Las capas de velocidad usan muestras distintas según la fuerza del golpe; el round-robin alterna varias muestras de la misma nota para evitar el efecto ametralladora.

#### 1.12.9 Mastering y entrega

Mastering
:   Última etapa de producción: ecualización y dinámica finales, sonoridad, secuencia del álbum, metadatos y archivos de entrega.

Secuenciación
:   Orden de las pistas, silencios entre ellas, fundidos y nivel relativo entre canciones de un álbum.

Normalización de sonoridad
:   Ajuste de reproducción que hacen las plataformas para que todo suene con una sonoridad parecida. Ver [Mastering y entrega por destino](#ref:1.9).

ISRC
:   Código internacional que identifica cada grabación (cada pista). Lo asigna el sello o la distribuidora.

UPC o EAN
:   Código de barras que identifica el lanzamiento completo (sencillo, EP o álbum).

DDP
:   Formato estándar para enviar el máster de un CD a fábrica, con orden de pistas, ISRC y CD-Text. Ver [ficha DDP](#ref:14.5).

Metadatos
:   Datos incrustados en el archivo: título, artista, ISRC, carátula (ID3 en MP3, chunk bext en BWF, iXML en grabaciones de campo).

#### 1.12.10 Sonido en vivo

FOH (front of house)
:   Posición de mezcla para el público, normalmente en el centro de la sala, y la mezcla que se hace allí.

Monitores: wedge e IEM
:   Wedge es el monitor de piso; IEM es el monitoreo en el oído (in-ear) inalámbrico o cableado.

Realimentación (feedback)
:   Bucle micrófono → sistema → micrófono que crece hasta pitar. Ver [Realimentación](#ref:1.8) y la fórmula de [ganancia acústica](#ref:13.17).
:   **Uso:** antes del show se identifican y atenúan las primeras frecuencias que pitan (*ringing out*).

Sistema principal, fills y delays
:   El principal cubre la mayor parte del público; los fills cubren zonas que no alcanza (frontales, laterales) y los delays, zonas lejanas, retardados para llegar alineados con el principal.

Stagebox (caja de escenario)
:   Caja de entradas y salidas en el escenario conectada a la consola por cable multipar o por red digital.

Snake (multipar)
:   Cable con muchos pares balanceados entre escenario y FOH.

Line check y soundcheck
:   Line check verifica que cada entrada llega limpia y en el canal correcto; soundcheck ajusta sonido y monitores con los músicos.

Input list
:   Lista de entradas del show: canal, fuente, micrófono o DI, soporte y phantom. Ver [Riders y documentación](#ref:1.13).

### 1.13 Riders, stage plot, input list y patch

<!-- desc: Qué documento responde a qué pregunta, campos que conviene conservar, orientación del escenario y un patch de ejemplo listo para probar. -->

El **rider técnico** dice qué necesita la producción; el **stage plot** muestra dónde va cada cosa; el **patch** traduce esas necesidades a puertos y canales reales; el **advance** es la conversación previa en la que artista, proveedor y recinto acuerdan cómo cumplirlo. Fecha cada versión acordada y anota las sustituciones aceptadas.

#### 1.13.1 Documentos y campos

| Documento | Campos que conviene conservar | Pregunta que responde |
|---|---|---|
| Ficha de producción | Artista, formato del show, fecha, revisión, contacto técnico, horarios de llegada, montaje, prueba, puertas, show y desmontaje | ¿Quién resuelve una duda y cuánto tiempo hay? |
| Stage plot | Frente del escenario y perspectiva, músicos, risers, wedges, IEM, backline, tomas de corriente, stageboxes y unidades de medida | ¿Dónde va cada elemento? |
| Input list | Canal, fuente, micrófono o DI, soporte, phantom requerido por el equipo, ubicación, observaciones y quién lo suministra | ¿Qué entra al sistema? |
| Patch físico y digital | Etiqueta del cable, caja o stagebox, puerto físico, canal de consola, pista de grabación y, si aplica, canal de red | ¿Qué ruta sigue realmente la señal? |
| Lista de salidas | Bus o matriz, conector, equipo receptor, mono o estéreo, usuario y posición | ¿Quién recibe qué señal? |
| Backline y sustituciones | Cantidad, referencia pedida, prestación mínima, equivalente aceptado y quién lo trae | ¿Qué pone el artista y qué pone el alquiler? |
| Plano técnico del recinto | Planta y elevación acotadas, accesos, público, FOH, recorridos y restricciones del recinto | ¿Cabe la propuesta y se puede operar? |
| Plan de cambio y hoja de cues | Orden, hora o disparador, acción, responsable y condición de terminado | ¿Cuándo entra cada departamento? |

#### 1.13.2 Orientación del escenario

*Stage left* y *stage right* se nombran desde el artista mirando al público; desde FOH aparecen invertidos. *Downstage* es hacia el público y *upstage* hacia el fondo. Rotular en el dibujo dónde está el público y desde qué perspectiva se dibujó evita la mitad de las confusiones del montaje.

#### 1.13.3 Patch de ejemplo

Para un teclado estéreo y una voz:

| Fuente | Caja de escenario | Canal de mezcla | Pista de grabación | Observación |
|---|---|---|---|---|
| Teclado L | SB-A 07 | 11 | 07 | DI izquierda; confirmar la salida L/Mono si el show cambia a mono |
| Teclado R | SB-A 08 | 12 | 08 | DI derecha; enlazar canales solo después de verificar L y R |
| Voz principal | SB-A 09 | 15 | 09 | Indicar el micrófono o la salida del receptor inalámbrico |

**Cómo se usa.** Si el técnico dice «no llega el teclado derecho», la tabla permite probar SB-A 08, el canal 12 y la pista 08 por separado. Si el teclado llega al PA pero falta en la grabación, el problema está en el punto de toma o en el ruteo hacia la grabadora, no en el escenario.

#### 1.13.4 Herramientas

Stage plots e input lists: [Stageplot](https://stage-plot.app/) (web gratuita, guarda en el navegador; revisar la numeración después de mover instrumentos) y [Stage-Plan](https://www.stage-plan.com/). Flujo de señal: [diagrams.net](https://app.diagrams.net/), rotulando los dos extremos de cada enlace, el protocolo y la dirección. Más herramientas en [Producción de eventos: herramientas por tarea](#ref:10.6).

### 1.14 Inalámbricos y RF de escenario

<!-- desc: Coordinación de frecuencias, intermodulación, antenas y distribución, lectura RF y AF, y qué registrar en cada show. -->

#### 1.14.1 Conceptos

Banda de sintonía
:   Rango de frecuencias que puede usar un modelo (por ejemplo una banda UHF identificada con una letra y número del fabricante). Dos equipos de la misma familia pueden venir en bandas distintas según el país.
:   **Uso:** antes de comprar o alquilar, confirmar que la banda está permitida en Colombia y libre en la ciudad del evento.

Intermodulación (IMD)
:   Cuando dos o más transmisores conviven, sus frecuencias se mezclan y crean productos nuevos (los más problemáticos son los de tercer orden: 2f₁ − f₂ y 2f₂ − f₁). Si un producto cae sobre otro canal, aparecen ruidos y cortes.
:   **Uso:** por eso las frecuencias no se eligen «separadas por igual»; se calculan con software de coordinación.

Coordinación de frecuencias
:   Escaneo del sitio, cálculo de un plan sin intermodulación y asignación a cada transmisor, con frecuencias de respaldo.
:   **Herramientas:** Shure Wireless Workbench, Sennheiser WSM, y escáneres como RF Explorer.

Lectura RF y lectura AF
:   RF indica cuánta señal de radio llega al receptor; AF, si hay audio. RF alta sin AF suele ser un transmisor en silencio, con el mute activado o con ganancia baja; AF intermitente con RF baja es un problema de antena o distancia.

Diversidad
:   El receptor usa dos antenas y elige o combina la mejor señal, reduciendo cortes por cancelaciones.

Distribución de antenas
:   Divisor activo que alimenta varios receptores desde un par de antenas, evitando un bosque de antenas en el rack.

Antenas direccionales
:   Paddle (log-periódica) o helicoidal: más ganancia hacia el escenario y menos captación del resto de la sala.
:   **Uso:** apuntar hacia la zona de actuación con línea de vista; nunca detrás de pantallas LED o estructuras metálicas.

Potencia de transmisión y cable
:   Más potencia no reemplaza una buena posición de antena. Cada metro de coaxial pierde señal: usar cable de baja pérdida y tiradas cortas.

#### 1.14.2 Procedimiento en el show

1. Escanear el sitio con todo apagado y luego con las pantallas LED, la iluminación y los equipos de video encendidos (generan ruido de RF).
2. Coordinar e incluir frecuencias de respaldo; cargar el plan en todos los equipos.
3. Probar cada canal caminando por el escenario y las zonas de uso, mirando RF y AF.
4. Etiquetar transmisor y receptor con el mismo nombre y canal; pilas nuevas o cargadas en cada función.
5. Durante el show, vigilar en el software o el receptor y tener a mano la frecuencia de respaldo.

#### 1.14.3 Qué guardar

Modelo y banda de cada equipo, escaneo del sitio con fecha y hora, plan de frecuencias y respaldos, posición de antenas y cualquier interferencia encontrada. El uso del espectro en Colombia lo regula la [Agencia Nacional del Espectro](https://www.ane.gov.co/): el escaneo muestra ocupación observada, la autorización se consulta en la regulación. Ver la ficha en [Normas para eventos en Colombia](#ref:12.13).

### 1.15 Fallas frecuentes en eventos

<!-- desc: Síntomas habituales en audio, RF, luces, video y archivos, el primer dato que separa las causas y qué anotar. -->

Antes de cambiar cosas, buscar el dato que separa las causas posibles. Cada fila empieza por la pregunta que más rápido descarta caminos.

| Síntoma | Primer dato que separa las causas | Qué anotar |
|---|---|---|
| Un músico se oye en sala pero no en su monitor | ¿El medidor del auxiliar recibe señal y la salida física corresponde a ese monitor? | Bus, punto pre/post fader, salida y destino |
| El inalámbrico muestra RF pero la consola no recibe audio | ¿El receptor muestra actividad de audio (AF) además de RF? | Lectura RF, lectura AF, mute, nivel de salida y canal físico |
| Una luminaria hace movimientos o colores incorrectos | ¿Coinciden el modo de canales del equipo, el perfil de la consola y la dirección inicial? | Universo, dirección, huella, firmware y revisión del perfil |
| El proyector da imagen pero corta texto | ¿El patrón de prueba pierde los bordes antes o después del procesador? | Resolución de entrada y salida, relación de aspecto, escalado y overscan |
| Sub y top juntos dan menos nivel cerca del cruce | ¿Cómo cambian magnitud y fase al medir cada vía y luego ambas desde el mismo punto? | Posición, referencia temporal, polaridad, filtros y curvas guardadas |
| El WAV pasa el control pero el AAC distorsiona | ¿Qué true peak y qué sonido tiene el AAC decodificado en el pasaje afectado? | Codificador, bitrate, instante, pico y versión del máster |
| El plano importado no coincide con el recinto | ¿Cuánto mide en el archivo una cota conocida, por ejemplo una plataforma de 2 m? | Unidad de origen, escala de importación, eje frontal y revisión |
| El switch tiene enlace y el equipo responde, pero no llega audio de red | ¿El receptor está suscrito al flujo y el reloj PTP está sincronizado? | Suscripción, reloj maestro, dominio, multicast e IGMP; ver [Fallas de red AV](#ref:8.8) |
| Zumbido que aparece al conectar un equipo | ¿Desaparece al levantar la tierra de señal en la DI o al usar una entrada balanceada? | Equipo, alimentación, tipo de conexión y punto donde se corta |
| Clics periódicos entre equipos digitales | ¿Todos siguen al mismo reloj maestro y a la misma frecuencia de muestreo? | Maestro de reloj, frecuencia, fuente de sincronía de cada equipo |

**Ficha para documentar una fuente o herramienta.** Nombre, tarea que resuelve, entradas necesarias, salida obtenida, límites de aplicación, edición o plan, enlace primario y fecha de consulta. Para una cifra, añadir unidad, método, intervalo de medición y si es máximo, objetivo, tolerancia o comportamiento observado.

---
## 2. ACÚSTICA, ELECTROACÚSTICA Y DISEÑO DE ALTAVOCES

### 2.1 Software de medición, calibración y análisis

<!-- desc: REW, Smaart, Open Sound Meter, SysTune y otros programas para medir, calibrar y analizar sistemas y salas. -->

| Nombre | SO | Licencia | Uso principal | Fortalezas | Debilidades | Alternativa |
|---|---|---|---|---|---|---|
| **Room EQ Wizard (REW)** | Mac, Win, Lin | Gratis | Medición de salas (barrido sinusoidal), RT60, cascadas, modos, EQ de sala | Gratis y completísimo, exporta filtros a DSP (miniDSP, Equalizer APO), mide impedancia, generador, RTA | No es ideal para medición en vivo con música (función de transferencia básica) | Open Sound Meter |
| **Smaart** (Rational Acoustics) | Mac, Win | Pago (Suite, RT, SPL) | Alineación de sistemas en vivo con función de transferencia de doble canal, SPL | Estándar de la industria de giras, medición con programa musical | Precio | Open Sound Meter, SysTune |
| **Open Sound Meter** | Mac, Win, Lin, iOS | OSS | Función de transferencia de doble canal, RTA, espectrograma | Gratis, moderno, muy similar a Smaart en flujo | Menos funciones de reporte | — |
| **SysTune** (AFMG) | Win | Pago | Medición en tiempo real | Integración con EASE | Solo Windows | — |
| **ARTA / STEPS / LIMP** | Win | Freemium | Respuesta impulsiva, distorsión, impedancia, T/S (LIMP) | Muy completo para DIY | Interfaz antigua | REW |
| **FuzzMeasure** | Mac | Pago | Medición acústica de alta resolución | Nativo Mac | Menos difundido | REW |
| **SATlive** | Win | Pago | Análisis en vivo | Económico | Solo Windows | Open Sound Meter |
| **Dirac Live / Sonarworks SoundID Reference / IK ARC / Genelec GLM / Trinnov** | Mac, Win | Pago | Corrección de sala/auriculares | Automatizado | Corrección no reemplaza tratamiento físico | REW + EQ |
| **Klippel** | Win | Pago (industrial) | Medición de transductores (no lineal, Xmax, sistemas de producción) | Referencia de la industria | Muy caro | DATS + ARTA |
| **Dayton Audio DATS V3** | Win | Pago (hardware) | Medición de impedancia y parámetros T/S | Sencillo y preciso | Solo Windows | LIMP |
| **Sonómetros (apps)** | iOS | Freemium | SPL de referencia rápida | NIOSH SLM (gratis, buena referencia en iOS) | No reemplaza un sonómetro clase 1/2 | — |

**Micrófonos de medición**: Behringer ECM8000, Dayton EMM-6, miniDSP UMIK-1/UMIK-2 (USB, con archivo de calibración), Earthworks M23/M30, Audix TM1, PCB/GRAS/Brüel & Kjær (laboratorio). **Siempre** usar el archivo de calibración del micrófono y calibrar el SPL con un calibrador (94 dB @ 1 kHz) cuando se necesite nivel absoluto.

### 2.2 Simulación acústica de recintos y predicción de sistemas

<!-- desc: Programas de simulación de recintos y de predicción de line arrays y sistemas para vivo. -->

#### 2.2.1 Acústica arquitectónica

| Nombre | SO | Licencia | Método | Notas |
|---|---|---|---|---|
| **ODEON** | Win | Pago | Trazado de rayos + fuentes imagen | Salas, auralización, ISO 3382 |
| **CATT-Acoustic** | Win | Pago | Trazado de conos (TUCT) | Investigación y consultoría |
| **EASE 5** (AFMG) | Win | Pago | Rayos + modelos de altavoces GLL | Estándar en electroacústica de recintos |
| **I-Simpa** | Win, Lin | OSS | Partículas sonoras / teoría de difusión | Gratis, académico |
| **Treble** | Web | Sub | Simulación basada en ondas + geométrica | Moderno, en la nube |
| **COMSOL Multiphysics** (Acoustics Module) | Mac, Win, Lin | Pago | FEM/BEM | Bajas frecuencias, diseño de transductores, metamateriales |
| **Pachyderm** | Win (plugin Rhino) | OSS | Geométrico + FDTD | Para arquitectos |
| **AKABAK 3** | Win | Gratis | BEM (radiación de altavoces, bocinas) | Diseño de guías de onda |

#### 2.2.2 Predicción de line arrays y sistemas en vivo

| Nombre | Fabricante | SO | Notas |
|---|---|---|---|
| **EASE Focus 3** | AFMG | Win | Gratis, formato GLL multimarca |
| **Soundvision** | L-Acoustics | Mac, Win | Gratis, 3D, mapas SPL, autosplay |
| **ArrayCalc** | d&b audiotechnik | Mac, Win | Gratis, integración R1/ArrayProcessing |
| **Venue Synthesis** | JBL (HARMAN) | Win | Gratis; reemplazó a LAC para VTX y otros JBL |
| **MAPP 3D** | Meyer Sound | Mac, Win | Gratis, predicción basada en mediciones de alta resolución |
| **Display 3** | Martin Audio | Win | Gratis, optimización para MLA/Wavefront |
| **Blueprint AV** | Adamson | Win | Gratis |
| **NS-1** | NEXO | Win, Mac | Gratis |
| **Easy Shape Designer** | RCF | Win | Gratis |

**Mac sin Windows**: usar máquina virtual (Parallels en Apple Silicon con Windows ARM), CrossOver/Wine, o un PC dedicado. Muchas herramientas de fabricantes son solo Windows.

### 2.3 Diseño de altavoces, cajas y crossovers

<!-- desc: WinISD, VituixCAD, Hornresp y otras herramientas para diseñar cajas y crossovers. -->

| Nombre | SO | Licencia | Uso | Notas |
|---|---|---|---|---|
| **WinISD** | Win | Gratis | Cajas selladas, bass-reflex, pasa-banda | Clásico para subwoofers |
| **VituixCAD** | Win | Gratis | Suite completa: caja, difracción, crossovers activos/pasivos, polares, fusión de mediciones | La herramienta DIY más completa |
| **Hornresp** | Win | Gratis | Bocinas, líneas de transmisión, tapped horns | Muy preciso para bocinas |
| **BassBox Pro / X-over Pro** | Win | Pago | Cajas y crossovers | Interfaz amigable |
| **Boxsim** (Visaton) | Win | Gratis | Simulación de cajas y crossovers con drivers Visaton | — |
| **Basta!** | Win | Pago | Cajas y filtros | — |
| **XSim** | Win | Gratis | Simulación rápida de crossovers pasivos | — |
| **Unibox** | Excel | Gratis | Hoja de cálculo de cajas | Multiplataforma vía Excel |
| **REW + miniDSP / DSP de amplificador** | Mac, Win | — | Implementación de crossovers activos | — |

### 2.4 Parámetros Thiele-Small (T/S)

<!-- desc: Fs, Qts, Vas y demás parámetros del altavoz, y cómo se usan para diseñar cajas selladas y bass-reflex. -->

| Parámetro | Significado | Unidad | Uso |
|---|---|---|---|
| **Fs** | Frecuencia de resonancia al aire libre | Hz | Límite inferior aproximado |
| **Qms** | Q mecánico (pérdidas de suspensión) | — | — |
| **Qes** | Q eléctrico (amortiguamiento del motor) | — | — |
| **Qts** | Q total = Qms·Qes / (Qms + Qes) | — | 0,2–0,4: bass-reflex/bocina; 0,4–0,7: sellada; > 0,7: baffle abierto/infinito |
| **Vas** | Volumen de aire equivalente a la compliancia | litros | Tamaño de caja |
| **Re** | Resistencia DC de la bobina | Ω | Típico 0,7·Z nominal |
| **Le** | Inductancia de la bobina | mH | Respuesta en agudos, Zobel |
| **BL** | Factor de fuerza (campo × longitud de bobina) | T·m | Control del cono |
| **Sd** | Área efectiva del cono | cm² | Desplazamiento de volumen |
| **Xmax** | Excursión lineal máxima (pico) | mm | Vd = Sd·Xmax; SPL máximo en graves |
| **Mms** | Masa móvil | g | — |
| **Cms** | Compliancia de la suspensión | mm/N | — |
| **SPL (1 W/1 m) / sensibilidad (2,83 V/1 m)** | Eficiencia | dB | En 8 Ω, 2,83 V = 1 W; en 4 Ω, 2,83 V = 2 W (+3 dB "inflados") |
| **EBP** = Fs/Qes | Efficiency Bandwidth Product | — | < 50: sellada · 50–100: ambas · > 100: bass-reflex |
| **η0** | Eficiencia de referencia = (4π²/c³)·(Fs³·Vas/Qes) | % | SPL ≈ 112 + 10·log10(η0) dB/1W/1m |

**Fórmulas de cajas**:
- **Sellada**: \(Q_{tc}\) objetivo 0,707 (Butterworth, máxima planitud); 0,5 (transitoria, crítica); 1,0+ (más pegada, pico). \(\alpha=V_{as}/V_b\); \(Q_{tc}=Q_{ts}\sqrt{1+\alpha}\); \(f_c=f_s\sqrt{1+\alpha}\).
- **Bass-reflex (Helmholtz)**: \(f_b=\dfrac{c}{2\pi}\sqrt{\dfrac{S_v}{V_b\,L_{ef}}}\).
- **Longitud de puerto (práctica)**: \(L_v[\text{cm}]=\dfrac{23\,562{,}5\,D_v^{2}N_p}{f_b^{2}V_b}-0{,}732\,D_v\) (\(D_v\) en cm, Vb en litros, Np = número de puertos, corrección para un extremo con brida). Velocidad del aire en el puerto < ~17 m/s (≈ 5 % de c) para evitar ruido (chuffing); usar bordes redondeados.
- **Volumen neto**: restar volumen del driver, puertos y refuerzos (≈ 5–10 %).

**Tipos de recinto**: sellada · bass-reflex (puerto/ventilada) · radiador pasivo · pasa-banda (4º/6º orden) · baffle infinito · línea de transmisión · bocina frontal / bocina trasera (folded horn) · tapped horn · cardioide (activo o pasivo) · dipolo.

### 2.5 Crossovers (filtros divisores)

<!-- desc: Butterworth y Linkwitz-Riley por orden, cálculo de componentes, L-pad y red Zobel. -->

| Tipo | Pendiente | Suma en el cruce | Notas |
|---|---|---|---|
| Butterworth 1er orden | 6 dB/oct | Plana en magnitud y fase (en teoría) | Mucha superposición, estrés en tweeter |
| Butterworth 2º orden | 12 dB/oct | +3 dB en el cruce (con polaridad invertida) | — |
| **Linkwitz-Riley 2º (LR12)** | 12 dB/oct | Plana, requiere **invertir polaridad** de una vía | −6 dB por vía en el cruce |
| **Linkwitz-Riley 4º (LR24)** | 24 dB/oct | Plana, vías en fase | Estándar en sonido en vivo |
| LR8 (48 dB/oct) | 48 dB/oct | Plana | Subs/tops con cruce empinado |
| Bessel | Variable | Mejor respuesta de fase/transitoria | — |
| FIR de fase lineal | Muy empinada | Fase lineal | Latencia; procesadores modernos |

**Componentes de crossover pasivo** (R = impedancia nominal en Ω, f en Hz, resultados en H y F):
- 1.er orden: \(L=\dfrac{R}{2\pi f}\) · \(C=\dfrac{1}{2\pi fR}\)
- 2.º orden Butterworth: \(L=\dfrac{\sqrt2\,R}{2\pi f}\approx\dfrac{0{,}2251\,R}{f}\) · \(C=\dfrac{1}{2\sqrt2\,\pi fR}\approx\dfrac{0{,}1125}{Rf}\)
- 2.º orden Linkwitz-Riley: \(L=\dfrac{R}{\pi f}\approx\dfrac{0{,}3183\,R}{f}\) · \(C=\dfrac{1}{4\pi fR}\approx\dfrac{0{,}0796}{Rf}\)
- **L-pad** (atenuación \(A\) dB, impedancia \(R\)): \(k=10^{-A/20}\) · \(R_s=R(1-k)\) (serie) · \(R_p=\dfrac{Rk}{1-k}\) (paralelo)
- **Red Zobel** (compensación de inductancia): \(R_z\approx1{,}25\,R_e\) · \(C_z=L_e/R_z^{2}\)
- En la práctica, la impedancia real varía con la frecuencia: simular con mediciones (VituixCAD/XSim) en lugar de usar R nominal.

### 2.6 Acústica de salas

<!-- desc: Tiempo de reverberación, Sabine y Eyring, modos de sala, parámetros ISO 3382 y criterios por uso. -->

| Parámetro | Definición | Valores de referencia |
|---|---|---|
| **RT60** | Tiempo en que el sonido decae 60 dB | Estudio de control 0,2–0,4 s; sala de grabación 0,4–1,0 s; aula 0,4–0,8 s; teatro 1–1,5 s; sala de concierto sinfónica 1,8–2,2 s; iglesia 2–4+ s |
| **Sabine** | \(T_{60}=\dfrac{0{,}161\,V}{A}\), con \(A=\sum S_i\alpha_i\) (m² Sabine) | Válido para salas "vivas" (ᾱ < 0,2) |
| **Eyring** | \(T_{60}=\dfrac{0{,}161\,V}{-S\ln(1-\bar\alpha)}\) | Mejor para salas absorbentes |
| **Absorción del aire** | Añadir 4·m·V al denominador | Importante en salas grandes y > 2 kHz |
| **EDT** | Early Decay Time (primeros 10 dB × 6) | Percepción de reverberación |
| **T20 / T30** | RT medido con 20 o 30 dB de decaimiento y extrapolado | ISO 3382 |
| **C50** | Claridad para palabra (energía 0–50 ms vs resto) | > 0 dB bueno |
| **C80** | Claridad para música (0–80 ms) | −2 a +2 dB típico en salas de concierto |
| **D50** | Definición (fracción de energía en 50 ms) | > 50 % buena inteligibilidad |
| **STI** | Índice de transmisión del habla (0–1) | < 0,30 malo · 0,30–0,45 pobre · 0,45–0,60 regular · 0,60–0,75 bueno · > 0,75 excelente; evacuación por voz suele exigir ≥ 0,50 |
| **Ruido de fondo (NC/NR/RC)** | Curvas de criterio | Estudio NC 15–20; sala de conciertos NC 15–20; aula ≤ 35 dBA (ANSI S12.60); oficina NC 30–40 |

**Modos propios (resonancias de sala rectangular)**:
$$f=\frac c2\sqrt{\left(\frac{n_x}{L_x}\right)^{2}+\left(\frac{n_y}{L_y}\right)^{2}+\left(\frac{n_z}{L_z}\right)^{2}}$$
- **Axiales** (una dimensión, los más fuertes): \(f=\dfrac{nc}{2L}\). Sala de 5 m → 34,3 Hz, 68,6 Hz, 102,9 Hz…
- **Tangenciales** (dos dimensiones, −3 dB) y **oblicuos** (tres dimensiones, −6 dB).
- **Proporciones recomendadas** (altura:ancho:largo): Sepmeyer 1 : 1,14 : 1,39 · 1 : 1,28 : 1,54 · 1 : 1,60 : 2,33; Louden 1 : 1,4 : 1,9. Verificar con criterio de Bonello o área de Bolt (calculadora AMROC).
- **Frecuencia de Schroeder**: \(f_s\approx2000\sqrt{T_{60}/V}\). Por debajo dominan los modos (tratar con trampas de graves/EQ/posición); por encima, comportamiento estadístico (absorción/difusión).
- **SBIR** (Speaker Boundary Interference Response): cancelaciones por reflexión en la pared trasera/frontal; f = c / (4·d).

### 2.7 Control de ruido y aislamiento

<!-- desc: Diferencia entre aislar y absorber, ley de masa, paredes dobles, puentes acústicos y flanqueo. -->

| Concepto | Detalle |
|---|---|
| **Aislamiento ≠ absorción** | Aislar = impedir que el sonido pase (masa, hermeticidad, desacople). Absorber = reducir reflexiones dentro de la sala. Espuma/paneles **no aíslan**. |
| **Ley de masa** | \(TL\approx20\log_{10}(mf)-47\) dB (incidencia de campo, \(m\) en kg/m², \(f\) en Hz). Duplicar masa o frecuencia ≈ +6 dB (en la práctica +4 a +5 dB). |
| **Frecuencia de coincidencia** | Caída de aislamiento donde la longitud de onda de flexión iguala la del aire: fc = (c²/2π)·√(m/B). Ej. aprox.: placa de yeso de 12,5 mm ≈ 2,5–3 kHz; vidrio de 6 mm ≈ 2 kHz. |
| **Resonancia masa-aire-masa** | Doble pared: \(f_0\approx60\sqrt{\dfrac{m_1+m_2}{m_1m_2\,d}}\) (\(m\) en kg/m², \(d\) en m). Por debajo de f0 la doble pared aísla peor que una simple. |
| **Puentes acústicos** | Cualquier conexión rígida entre hojas anula el desacople; usar perfiles resilientes, clips, montantes independientes, lana en la cámara. |
| **Flanqueo** | Transmisión por estructuras laterales, ductos, puertas y ventanas; una rendija del 1 % puede limitar el aislamiento a ~20 dB. |
| **STC** (ASTM E413) vs **Rw** (ISO 717-1) | Índices de aislamiento ponderado de un número; **C** y **Ctr** corrigen para ruido rosa y tráfico (bajas frecuencias). |
| **NRC** | Promedio de α en 250, 500, 1000 y 2000 Hz, redondeado a 0,05. **SAA** (12 bandas de 200 a 2500 Hz). **αw** (ISO 11654). |
| **TL / NR / D** | Pérdida por transmisión (de un elemento) vs reducción de ruido entre recintos (NR = TL + 10·log(A/S)); **DnT,w** aislamiento in situ normalizado. |
| **Ponderaciones** | **A** (aprox. sensibilidad del oído a nivel bajo; normativa ambiental y ocupacional), **C** (más plana; picos y graves en conciertos), **Z** (plana). |
| **Leq** | Nivel continuo equivalente; **Lmax/Lmin**, **L10/L90** (percentiles; L90 ≈ ruido de fondo), **Ldn/Lden**, **SEL**. |
| **Exposición ocupacional** | NIOSH: 85 dBA durante 8 h con intercambio de 3 dB (88 dBA = 4 h, 91 = 2 h, 94 = 1 h, 100 = 15 min). OSHA: 90 dBA/8 h con intercambio de 5 dB. En Colombia, la Res. 1792 de 1990 fija 85 dBA/8 h con intercambio de 5 dB (algunas compilaciones la consideran derogada por la Res. 2844 de 2007, guía GATI-HNIR, con criterio de 3 dB) y el ruido ambiental se rige por la **Res. 0627 de 2006**. Detalle en [Ruido ocupacional y escucha segura](#ref:12.5). |

### 2.8 Tratamiento acústico (diseño)

<!-- desc: Absorbentes porosos, trampas de graves, resonadores y difusores: cómo elegir y dimensionar cada uno. -->

| Elemento | Funcionamiento | Rango efectivo | Fórmula / regla |
|---|---|---|---|
| **Absorbente poroso** (lana mineral, fibra de vidrio, espuma, poliéster) | Fricción viscosa | Medios y agudos; graves si es grueso o con cámara de aire | Máxima eficacia cuando el espesor (+ cámara) ≈ λ/4. 50 mm efectivo desde ~500 Hz; 100 mm + 100 mm de cámara llega a ~150–200 Hz |
| **Trampa de graves (bass trap) porosa** | Poroso grueso en esquinas | 60–250 Hz | Esquinas = máxima presión de todos los modos |
| **Resonador de Helmholtz** | Masa de aire en cuello + volumen | Banda estrecha en graves | f = (c/2π)·√(S/(V·Leff)), Leff ≈ L + 1,7·r (con brida) |
| **Panel perforado / ranurado** | Helmholtz distribuido | Graves-medios | f = (c/2π)·√(P / ((t + 0,8·d)·D)); P = porcentaje de perforación (fracción), t = espesor del panel, d = diámetro del agujero, D = profundidad de la cámara (m) |
| **Panel de membrana (diafragmático)** | Panel flexible sobre cámara | Graves (40–200 Hz) | f ≈ 60 / √(m·d) (m en kg/m², d en m) |
| **Difusor QRD (Schroeder)** | Pozos de profundidad según residuo cuadrático (n² mod p) | Entre f_min (profundidad máx.) y f_max (ancho del pozo) | Profundidad dn = (n² mod p)·λ0/(2p); ancho de pozo ≈ λ_max/2 |
| **Difusor esquilínico / 2D / binario** | Variantes | — | — |
| **Nubes (cloud)** | Absorbente en techo sobre posición de escucha | Primeras reflexiones | — |

**Coeficientes de absorción típicos (aproximados, varían por fabricante y montaje)**:

| Material | 125 | 250 | 500 | 1k | 2k | 4k Hz |
|---|---|---|---|---|---|---|
| Concreto pintado | 0,01 | 0,01 | 0,02 | 0,02 | 0,02 | 0,03 |
| Ladrillo sin pintar | 0,03 | 0,03 | 0,03 | 0,04 | 0,05 | 0,07 |
| Vidrio de ventana | 0,35 | 0,25 | 0,18 | 0,12 | 0,07 | 0,04 |
| Placa de yeso sobre montantes | 0,29 | 0,10 | 0,05 | 0,04 | 0,07 | 0,09 |
| Alfombra gruesa sobre concreto | 0,02 | 0,06 | 0,14 | 0,37 | 0,60 | 0,65 |
| Cortina pesada plisada | 0,14 | 0,35 | 0,55 | 0,72 | 0,70 | 0,65 |
| Lana mineral 50 mm (contra muro) | 0,15–0,25 | 0,50–0,70 | 0,90+ | 0,95+ | 0,95+ | 0,95+ |
| Público sentado (por persona, m² equivalente) | — | — | ≈ 0,4–0,5 m² | — | — | — |

**Flujo de tratamiento de un home studio**: (1) medir con REW (respuesta, cascada, RT60); (2) ubicar monitores y posición de escucha (triángulo equilátero, ~38 % de la longitud de sala como punto de partida, monitores alejados de paredes o pegados con compensación); (3) trampas de graves en esquinas; (4) puntos de primera reflexión (espejo) en laterales y techo; (5) pared trasera: absorción gruesa o difusión según distancia; (6) re-medir; (7) EQ/corrección solo al final.

### 2.9 Glosario acústico

<!-- desc: Ondas y campos sonoros, acústica de salas, aislamiento, altavoces y psicoacústica, con significado y uso de cada término. -->

Términos de acústica física, de salas, aislamiento, altavoces y percepción. Las fórmulas completas están en [Acústica arquitectónica](#ref:13.13) y [Ondas y acústica física](#ref:13.7).

#### 2.9.1 Ondas y campos sonoros

Longitud de onda (λ)
:   Distancia que recorre una onda en un ciclo: \(\lambda = c/f\). A 343 m/s, 20 Hz ≈ 17,15 m; 100 Hz ≈ 3,43 m; 1 kHz ≈ 34,3 cm; 10 kHz ≈ 3,4 cm.
:   **Uso:** decide si un objeto o un tratamiento afecta una frecuencia: un panel de 5 cm casi no actúa en graves porque es muy pequeño frente a su longitud de onda.

Ley del inverso del cuadrado
:   En campo libre, el nivel de una fuente puntual cae 6 dB cada vez que se duplica la distancia; el de una fuente lineal ideal, 3 dB.

Campo cercano y campo lejano
:   Cerca de una fuente o de un arreglo, el nivel no sigue todavía la ley del inverso del cuadrado y la respuesta cambia con la posición. En campo lejano la fuente se comporta como un punto.
:   **Uso:** medir altavoces a suficiente distancia o con técnicas específicas de campo cercano.

Campo directo y campo reverberante
:   El directo llega sin reflejarse y baja con la distancia; el reverberante es la suma de reflexiones y es casi uniforme en la sala.

Distancia crítica
:   Distancia a la que el campo directo y el reverberante tienen el mismo nivel: \(D_c \approx 0{,}057\sqrt{QV/T_{60}}\).
:   **Uso:** más allá de la distancia crítica, un micrófono capta más sala que fuente y la inteligibilidad del sistema baja.

Difracción
:   Una onda rodea obstáculos y atraviesa aberturas cuando su longitud de onda es grande comparada con ellos. Por eso los graves «doblan esquinas».

Refracción
:   Desviación del sonido al atravesar capas de aire con distinta temperatura o viento. En exteriores cambia el alcance de un sistema a lo largo del día.

Absorción del aire
:   Pérdida adicional de agudos a gran distancia, que depende de humedad y temperatura.
:   **Uso:** en delays lejanos de un festival se compensa con ecualización en agudos.

#### 2.9.2 Acústica de salas

Tiempo de reverberación (T60, RT60)
:   Tiempo que tarda el sonido en caer 60 dB tras apagarse la fuente. Se estima a partir de caídas de 20 o 30 dB (T20, T30). Ver [calculadora RT60](#/calc/rt60).

EDT (early decay time)
:   Tiempo de reverberación calculado con los primeros 10 dB de caída. Se relaciona con la reverberación percibida.

Claridad (C80, C50)
:   Relación entre la energía que llega en los primeros 80 ms (música) o 50 ms (palabra) y la que llega después.

Definición (D50)
:   Porcentaje de la energía total que llega en los primeros 50 ms; se relaciona con la inteligibilidad de la palabra.

STI (índice de transmisión del habla)
:   Índice de 0 a 1 que estima la inteligibilidad considerando reverberación y ruido. Muy usado en sistemas de evacuación por voz.

Modos propios (ondas estacionarias)
:   Resonancias de una sala entre superficies paralelas, que crean zonas con mucho y poco grave. Ver [calculadora de modos](#/calc/modos).

Frecuencia de Schroeder
:   Frontera aproximada por debajo de la cual dominan modos aislados y por encima un campo más difuso: \(f_s \approx 2000\sqrt{T_{60}/V}\).

SBIR
:   Interferencia entre el sonido directo de un altavoz y su reflexión en la pared cercana, que produce cancelaciones en graves.
:   **Uso:** mover el altavoz respecto a la pared cambia la frecuencia de la cancelación.

Eco flotante (flutter echo)
:   Repeticiones rápidas entre dos superficies paralelas reflectantes. Se corrige con absorción o difusión en una de ellas.

Coeficiente de absorción (α) y NRC
:   α es la fracción de energía que absorbe un material en cada banda (0 a 1). El NRC es el promedio de 250, 500, 1000 y 2000 Hz y no describe los graves.

Difusor
:   Superficie que reparte las reflexiones en muchas direcciones sin absorber, para evitar ecos sin secar la sala.

Trampa de graves
:   Absorbente para bajas frecuencias: poroso de gran espesor en esquinas o resonador (membrana o Helmholtz) sintonizado.

#### 2.9.3 Aislamiento

Aislamiento y acondicionamiento
:   Aislar es impedir que el sonido pase entre recintos (masa, hermeticidad, desacople). Acondicionar es controlar cómo suena dentro (absorción, difusión). Una espuma acústica acondiciona pero casi no aísla.

Índice de reducción (R, TL) y STC/Rw
:   R o TL es la pérdida de transmisión de un elemento por banda. STC (norma ASTM) y Rw (ISO 717-1) son un número único que la resume.

Ley de masa
:   Para una pared simple, el aislamiento sube unos 6 dB al duplicar la masa por unidad de área o la frecuencia. Ver la fórmula en [Aislamiento](#ref:13.14).

Frecuencia de coincidencia
:   Frecuencia donde la onda de flexión de la pared coincide con la del aire y el aislamiento cae de forma marcada.

Masa-resorte-masa
:   Pared doble con cámara de aire. Aísla mucho más que una simple de igual masa por encima de su frecuencia de resonancia.

Transmisión por flanqueo
:   Sonido que rodea la pared principal a través de techos, pisos, ductos o estructuras comunes.
:   **Uso:** explica por qué una pared muy buena no rinde si la losa o el cielo raso conectan ambos recintos.

Curvas NC y NR
:   Curvas de ruido de fondo admisible por bandas de octava para recintos según su uso (estudios, aulas, oficinas).

#### 2.9.4 Altavoces y medición

Sensibilidad
:   Nivel que produce un altavoz con 1 W (o 2,83 V) a 1 m. Cada 3 dB más de sensibilidad equivalen a duplicar la potencia del amplificador.

Directividad (Q y DI)
:   Q compara la intensidad en el eje con la de una fuente omnidireccional de igual potencia. DI = 10·log Q.

Ángulo de cobertura
:   Ángulo entre los puntos donde el nivel cae 6 dB respecto al eje, en horizontal y vertical.

Respuesta polar
:   Gráfico del nivel de un altavoz o micrófono según la dirección, para cada frecuencia o banda.

Lóbulos
:   Zonas de radiación fuera del haz principal que aparecen en arreglos y en cruces entre vías.

Power compression
:   Pérdida de sensibilidad cuando la bobina se calienta a potencia alta; el altavoz entrega menos nivel del calculado.

Distorsión armónica total (THD)
:   Energía de los armónicos que no estaban en la señal original, como porcentaje o en dB.

Respuesta al impulso
:   Salida de un sistema ante un impulso ideal. Contiene toda la información de respuesta en frecuencia y fase y permite obtener RT, C80 o ETC.

Función de transferencia
:   Comparación entre la salida medida y la señal de referencia (magnitud, fase y coherencia). Es la base de Smaart y Open Sound Meter.

Coherencia
:   Indicador de 0 a 1 de cuánto de la medición está relacionado linealmente con la referencia. Coherencia baja indica ruido, reverberación o medición poco fiable.

ETC (energy time curve)
:   Envolvente de la energía de la respuesta al impulso en el tiempo; muestra reflexiones y su nivel.

Cascada (waterfall)
:   Representación de cómo decae cada frecuencia con el tiempo. Revela resonancias y modos.

#### 2.9.5 Psicoacústica

Curvas isofónicas
:   Curvas de igual sonoridad percibida (ISO 226). El oído es menos sensible en graves y agudos a niveles bajos.

Fon y sonio
:   El fon es el nivel en dB de un tono de 1 kHz igual de sonoro; el sonio es una escala proporcional: +10 fon ≈ el doble de sonoridad percibida.

Enmascaramiento
:   Un sonido fuerte vuelve inaudibles otros cercanos en frecuencia o en tiempo. Es la base de los códecs con pérdida.

Bandas críticas (Bark, ERB)
:   Anchos de banda en que el oído integra la energía. Dos sonidos dentro de la misma banda crítica se enmascaran más.

Localización (ITD e ILD)
:   El oído ubica fuentes por diferencias de tiempo (graves) y de nivel (agudos) entre ambos oídos, y por el filtrado del pabellón auricular.

Efecto de precedencia
:   Se localiza la fuente en el primer frente de onda que llega, aunque reflexiones o refuerzos posteriores sean algo más fuertes. Ver [efecto Haas](#ref:1.12).

### 2.10 Medición de dos canales y protocolo de medición

<!-- desc: Función de transferencia, referencia temporal, coherencia y promedios; protocolo para medir sistemas y altavoces de forma repetible. -->

#### 2.10.1 Cómo funciona

Una medición de dos canales compara la señal que sale del procesador (**referencia**) con la que capta el micrófono (**medición**). El cociente entre ambas, frecuencia por frecuencia, es la **función de transferencia**: muestra cómo el sistema (altavoz más sala) modifica la señal, sin importar qué música o ruido se use como estímulo. Es la base de Smaart, Open Sound Meter y la medición de transferencia de REW.

| Elemento | Qué es | Error frecuente |
|---|---|---|
| Magnitud | Diferencia de nivel entre medición y referencia por frecuencia | Compararla sin promediar o con poca coherencia |
| Fase | Diferencia temporal entre ambas, expresada en grados por frecuencia | Leerla sin compensar el retardo de vuelo: la fase «enrolla» y no se entiende |
| Referencia temporal (delay finder) | Retardo entre la referencia y la llegada al micrófono, que se compensa antes de leer la fase | Cambiar de posición del micrófono y conservar la compensación anterior |
| Coherencia | De 0 a 1: cuánto de lo medido está relacionado linealmente con la referencia | Confiar en frecuencias con coherencia baja (ruido, reverberación, reflexiones tardías) |
| Promedios | Número de mediciones que se combinan para estabilizar la lectura | Muy pocos promedios en sala ruidosa; demasiados en un sistema que se está ajustando |
| Ventana y resolución | FFT de varias longitudes para tener buena resolución en graves y respuesta rápida en agudos | Juzgar los graves con una ventana corta |

#### 2.10.2 Protocolo de medición

1. **Antes de medir:** anotar sistema, procesador, versión de preset, micrófono de medición y su calibración, interfaz y frecuencia de muestreo.
2. **Lazo de referencia:** la referencia sale del mismo punto que alimenta al sistema (o por loopback de la interfaz). Medir primero el lazo eléctrico: debe dar línea plana y coherencia 1.
3. **Nivel de excitación:** suficiente para superar el ruido de fondo por al menos 10–15 dB en la banda de interés, sin forzar el sistema.
4. **Ruido de fondo:** medir el ruido con el sistema en silencio y guardarlo.
5. **Posiciones:** marcar en el plano la posición y altura del micrófono; usar varias posiciones por zona y no ecualizar por una sola.
6. **Referencia temporal:** buscar el retardo en cada posición y anotarlo; para comparar dos vías, mantener la misma referencia temporal.
7. **Repetibilidad:** repetir una medición tras unos minutos; si cambia más que el ajuste que se piensa hacer, el problema está en la medición.
8. **Guardar:** cada traza con nombre que incluya posición, vía y fecha. Comparar después con la predicción del software de simulación.

#### 2.10.3 Caso típico: caída cerca del cruce

Una caída entre sub y top puede estar en una de las vías, en la suma de ambas o en una medición poco fiable. Medir el sub solo, el top solo y luego ambos desde el mismo punto, con la misma referencia temporal. Si cada vía por separado está bien pero la suma cae, las fases no coinciden en el cruce: se corrige con retardo o polaridad, no con ecualización. Si la coherencia es baja en esa zona, primero mejorar la medición.

#### 2.10.4 Nivel máximo y especificaciones de altavoces

La norma [AES75](https://aes.org/standards/AES75/) define un método para medir el nivel máximo lineal de un altavoz con una señal de prueba que imita contenido real (M-Noise). Una cifra de «SPL máximo» sin método, distancia, banda y criterio de compresión no permite comparar cajas de distintos fabricantes. Ver también [Normas de electroacústica](#ref:12.9).

---
## 3. VIDEO, PANTALLAS LED, PROYECCIÓN E INTERFACES DE IMAGEN

### 3.1 Interfaces de video físicas

<!-- desc: HDMI, DisplayPort, SDI, interfaces heredadas, extensores y fibra. -->

#### 3.1.1 HDMI

| Versión | Ancho de banda | Resolución / Hz máximos típicos | Novedades clave | Cable certificado |
|---|---|---|---|---|
| 1.0–1.2 | 4,95 Gbps | 1080p60 | Audio multicanal | Standard |
| 1.3 / 1.4 | 10,2 Gbps | 1080p120, **4K@30** | Deep Color, ARC (1.4), HEC, 3D | High Speed |
| 2.0 (2.0a/b) | 18 Gbps | **4K@60** (8 bit 4:4:4 o 10 bit 4:2:0/4:2:2) | HDR10 (2.0a), HLG (2.0b), 32 canales de audio | Premium High Speed |
| 2.1 (2.1a/b) | 48 Gbps (FRL, 4 carriles × 12 Gbps) | **4K@120**, **8K@60**, 10K con DSC | eARC, VRR, ALLM, QMS, QFT, DSC 1.2a; 2.1a añade SBTM | Ultra High Speed (48G) |
| **2.2** (publicada jun-2025) | Hasta **96 Gbps** (FRL de nueva generación) | Hasta 12K@120 y 16K@60 (con compresión); 4K@240 / 8K@60 sin comprimir | **LIP** (Latency Indication Protocol) para sincronía A/V con barras/receptores | **Ultra96** |

- **Cuidado**: un producto puede anunciarse como "HDMI 2.1" o "2.2/Ultra96" sin soportar todo (FRL de 64/80/96 Gbps). Revisar la ficha técnica real.
- **HDCP**: 1.4 (HD) · 2.2 (contenido 4K, obligatorio en streaming) · 2.3. Splitters/capturadoras pueden bloquearse con HDCP.
- **ARC vs eARC**: ARC = estéreo PCM o 5.1 comprimido (DD/DTS) vía canal de retorno; **eARC** = hasta 37 Mbps: 7.1 PCM 24/192 y Atmos (TrueHD/DD+ JOC).
- **CEC**: control entre equipos (encender TV, volumen). **EDID**: el monitor informa sus capacidades; emuladores EDID resuelven problemas en matrices/extensores.
- **Conectores**: Tipo A (estándar), Tipo C (Mini), Tipo D (Micro), Tipo E (automotriz).
- **Distancia en cobre**: ~5 m confiable a 48 Gbps (pasivo); 10–15 m a 18 Gbps con buen cable; más allá → **HDMI óptico activo (AOC)** (direccional: fuente→pantalla), extensores HDBaseT o fibra.

#### 3.1.2 DisplayPort

| Versión | Ancho de banda (bruto) | Resolución típica | Novedades |
|---|---|---|---|
| 1.1 | 10,8 Gbps (HBR) | 2560×1600@60 | — |
| 1.2 | 21,6 Gbps (HBR2; 17,28 útiles) | **4K@60** | **MST** (daisy-chain), DP++ |
| 1.3 | 32,4 Gbps (HBR3) | 5K@60, 8K@30 | — |
| 1.4 | 32,4 Gbps + **DSC 1.2** | 4K@120, 8K@60 (DSC), HDR | — |
| 2.0 / **2.1 (2.1a/b)** | Hasta **80 Gbps** (UHBR10 = 40, UHBR13.5 = 54, UHBR20 = 80) | 4K@240, 8K@85+, 16K (DSC) | Cables certificados **DP40 / DP80 / DP80LL** (activo largo) |

- **MST** (Multi-Stream Transport): varios monitores por un puerto (hub o monitores con DP-out). **macOS no soporta MST para extender escritorios**: con hub MST en Mac los monitores se espejan. En Mac usar puertos Thunderbolt separados o docks con DisplayLink.
- **DP Alt Mode** sobre USB-C: video DP nativo por el conector USB-C (no todos los puertos USB-C lo soportan).
- **DP → HDMI**: los adaptadores **pasivos** dependen de que la fuente soporte **DP++** (dual-mode) y suelen limitarse a HDMI 1.4/2.0 básico; para 4K@60 HDR o HDMI 2.1 usar **adaptador activo**. Los adaptadores DP→HDMI **no funcionan al revés** (HDMI→DP requiere conversor activo alimentado).

#### 3.1.3 SDI (broadcast)

| Estándar | Velocidad | Formato típico | Norma SMPTE | Distancia aprox. (coaxial tipo Belden 1694A) |
|---|---|---|---|---|
| SD-SDI | 270 Mbps | 480i/576i | ST 259 | ~300 m |
| HD-SDI | 1,485 Gbps | 720p, 1080i | ST 292 | ~100–140 m |
| **3G-SDI** | 2,97 Gbps | **1080p60** (Level A/B) | ST 424/425 | ~100 m |
| 6G-SDI | 5,94 Gbps | 2160p30 | ST 2081 | ~70–100 m |
| **12G-SDI** | 11,88 Gbps | **2160p60** | ST 2082 | ~70–100 m (depende mucho del cable) |
| 24G-SDI | 23,76 Gbps | 2160p120, 8K | ST 2083 | Corto en cobre; fibra |

- Cable coaxial **75 Ω** con **BNC** (también DIN 1.0/2.3 y HD-BNC en equipos compactos).
- **Audio embebido** (hasta 16 canales en HD/3G; más con varios enlaces), **timecode** (ATC/VITC), metadatos.
- Ventajas frente a HDMI: conector con bloqueo, larga distancia, sin HDCP, estándar en cámaras broadcast y switchers (Blackmagic ATEM, Ross, Roland V-160HD, etc.).
- Conversores: Blackmagic Micro Converter (HDMI↔SDI), AJA, Decimator.

#### 3.1.4 Legado, extensores y fibra

| Interfaz | Detalle |
|---|---|
| **DVI** | DVI-D (digital), DVI-A (analógico), DVI-I (ambos). Single Link (165 MHz → 1920×1200@60 con reduced blanking) vs **Dual Link** (2560×1600@60). Compatible eléctricamente con HDMI (sin audio). |
| **VGA** | Analógico RGBHV (DE-15). Degradación con la distancia; sigue presente en proyectores antiguos. |
| **HDBaseT** | Video + audio + control + Ethernet + alimentación (PoH) por un solo **Cat6/6A** hasta **100 m** (≈ 10,2 Gbps: 4K@30 4:4:4 o 4K@60 4:2:0; HDBaseT 3.0 amplía capacidad). Requiere par transmisor/receptor compatibles. |
| **HDMI/SDI sobre fibra** | Transceptores con **LC/SC**; multimodo (OM3/OM4, cientos de m) o monomodo (OS2, km). Neutrik **opticalCON** para giras. |
| **USB-C / Thunderbolt** | Video DP Alt Mode o túnel DP en TB/USB4. |

#### 3.1.5 Video sobre IP y streaming

| Protocolo | Tipo | Latencia | Uso |
|---|---|---|---|
| **NDI** (Full) | Compresión ligera intra-frame, LAN | ~1 frame | Producción en vivo en LAN (~125 Mbps para 1080p60). NDI 6 añade 10 bit/HDR. |
| **NDI \|HX (HX2/HX3)** | H.264/H.265 | Más que Full | Cámaras PTZ, Wi-Fi, ancho de banda bajo |
| **SRT** | Transporte UDP con ARQ, cifrado AES (abierto, Haivision) | Configurable (≈ 4 × RTT) | Contribución por internet, enlaces remotos |
| **RTMP / RTMPS** | TCP (1935) / TLS (443) | 2–5 s+ | Ingesta a YouTube, Twitch, Facebook |
| **RTSP** | Control de streams (554) | Baja | Cámaras IP, CCTV |
| **WebRTC / WHIP / WHEP** | UDP/SRTP | < 500 ms | Videollamadas, streaming interactivo |
| **HLS / DASH** | HTTP segmentado | 6–30 s (LL-HLS ≈ 2–5 s) | Distribución masiva |
| **SMPTE ST 2110** | Sin comprimir sobre IP | Sub-frame | Broadcast: -20 video, -30 audio, -40 datos auxiliares; reloj PTP (ST 2059) |
| **ST 2022-6 / -7** | SDI sobre IP / redundancia sin cortes | — | Broadcast |
| **IPMX** | Perfil AV-pro de ST 2110 (AIMS) | Baja | Instalaciones ProAV |

**Ancho de banda sin comprimir**: bits/s ≈ ancho × alto × fps × bits por píxel. 1080p60 4:2:2 10 bit ≈ 1920×1080×60×20 ≈ **2,49 Gbps** (por eso 3G-SDI); 2160p60 4:2:2 10 bit ≈ 9,95 Gbps (12G-SDI).

---

### 3.2 Pantallas LED — guía completa

<!-- desc: Pixel pitch, brillo, refresco, escaneo, arquitectura de procesadores y distancias de visión de pantallas LED. -->

#### 3.2.1 Pixel pitch
- **Pitch** = distancia en mm entre centros de píxeles adyacentes. Menor pitch = más resolución, más caro, menor distancia de visión.
- **Distancia mínima de visión** ≈ pitch (mm) × 1 m · **Distancia óptima** ≈ pitch × 2–3 m · **Distancia "retina"** ≈ pitch × 3,44 m.
- **Píxeles por m²** = (1000 / pitch)².
- **Resolución de gabinete** = lado del gabinete (mm) / pitch.

| Pitch | Pitch real típico | Px/m² | Gabinete 500×500 mm | Dist. mínima | Dist. óptima | Uso típico |
|---|---|---|---|---|---|---|
| P1.2 | 1,25 | 640 000 | 400×400 | 1,2 m | 2,5–4 m | Salas de control, broadcast, corporativo premium |
| P1.5 | 1,56 | 409 600 | 320×320 | 1,5 m | 3–5 m | Estudios de TV, producción virtual |
| P1.9 | 1,95 | 262 144 | 256×256 | 2 m | 4–6 m | Corporativo, escenarios cercanos, XR |
| P2.6 | 2,60 | 147 456 | 192×192 | 2,6 m | 5–8 m | Rental indoor, conciertos medianos |
| **P2.9** | 2,976 | 112 896 | **168×168** | 3 m | 6–9 m | El estándar del rental indoor/outdoor ligero |
| **P3.9** | 3,91 | 65 536 | **128×128** | 4 m | 8–12 m | Rental indoor/outdoor, escenarios grandes |
| P4.8 | 4,81 | 43 264 | 104×104 | 5 m | 10–15 m | Outdoor, laterales de festival |
| P5.9 / P6 | 5,95–6,0 | ≈ 28 000 | 84×84 | 6 m | 12–18 m | Outdoor, publicidad |
| P8 | 8,0 | 15 625 | — (gab. 960 mm: 120×120) | 8 m | 16–24 m | Vallas digitales |
| P10 | 10,0 | 10 000 | — (gab. 960 mm: 96×96) | 10 m | 20–30 m | Vallas, estadios lejanos |

**Ejemplo de cálculo de pantalla**: escenario de 6 m × 3,5 m en P2.9 con gabinetes de 500×500 → 12 × 7 = 84 gabinetes → resolución 2016 × 1176 px. Para 16:9 nativo full HD (1920×1080) se necesitarían ~11,4 × 6,4 gabinetes → usar 12×7 y escalar o recortar contenido en el procesador.

#### 3.2.2 Grado de protección IP (no confundir con pixel pitch)
`IP` + **dígito 1** (sólidos 0–6) + **dígito 2** (líquidos 0–9K). Tabla completa en 11.2.
- Indoor: IP20–IP43 · Outdoor: **IP65 frontal / IP54 trasero** (típico rental) o IP65/IP65 · Sumergible/fuentes: IP67/IP68.

#### 3.2.3 Especificaciones críticas

| Parámetro | Valores típicos | Notas |
|---|---|---|
| **Brillo** (nits = cd/m²) | Indoor 600–1500 · Outdoor 4500–6500+ · Sol directo 7000–10 000 | En interiores, demasiado brillo cansa: bajar a 10–30 % y compensar con escala de grises alta |
| **Tasa de refresco** | 1920 Hz (eventos) · **3840 Hz** (cámaras/TV) · 7680 Hz (broadcast/XR) | Bajo refresco = bandas/parpadeo en cámara |
| **Escala de grises** | 14–16 bit (alta gama 18+ bit con procesamiento) | Gradientes suaves a bajo brillo |
| **Scan (multiplexado)** | 1/4, 1/8, 1/16, 1/32 | Scan bajo = más brillo por LED (outdoor); scan alto = menos drivers (indoor fino) |
| **Encapsulado** | **SMD** (3 en 1, estándar) · **GOB** (resina protectora, resiste golpes) · **COB** (chip en placa, muy robusto, pitch fino) · **DIP** (LED individuales, outdoor antiguo de muy alto brillo) · **MIP** (micro LED en paquete) | — |
| **Ángulo de visión** | 140–160° H/V | — |
| **Contraste** | 3000:1 – 10 000:1+ | Máscara negra, LED de cara negra |
| **Peso / gabinete** | Rental 500×500: 6–9 kg; 500×1000: 11–14 kg | Cálculo estructural de truss/colgado |
| **Consumo** | Máx. y promedio (≈ 1/3 del máximo con contenido normal) | Dimensionar circuitos con el **máximo** |
| **Servicio** | Frontal / trasero | Instalación contra muro → frontal |
| **Curvatura** | Bloqueos de ángulo (−10° a +10°) | Pantallas curvas |
| **Tipo de MCU/driver IC** | ICN, Macroblock, Chipone | Calidad de refresco y uniformidad |

#### 3.2.4 Arquitectura de control

`Fuente (PC/servidor de medios/switcher)` → `Procesador de video / escalador` → `Controladora / tarjeta emisora (sending card)` → `Cable Ethernet Cat5e/6 o fibra` → `Tarjeta receptora (receiving card) en cada gabinete` → `Módulos LED`.

| Marca | Procesadores / emisoras | Receptoras | Software | Notas |
|---|---|---|---|---|
| **Novastar** | VX (todo en uno), MCTRL, H-series (videowall), COEX | A-series (A5s, A8s, A10s), Armor | NovaLCT, V-Can, VMP | El más común en rental latinoamericano |
| **Colorlight** | X-series, Z-series | 5A, i5A, E-series | LEDVISION, LEDUpgrade | Económico, muy difundido |
| **Brompton Technology** | Tessera SX40, S8, S4 | R2, R2+ | Tessera | Gama alta, producción virtual, HDR, frame remapping |
| **Megapixel** | HELIOS | — | HELIOS | Gama alta |
| **Linsn** | Varias | RV-series | LEDStudio | Económico |

- **Capacidad por puerto Gigabit**: ≈ 650 000 píxeles a 60 Hz y 8 bit (Novastar especifica 655 360). A mayor bit depth (10/12 bit) o mayor frame rate, menos píxeles por puerto.
- **Mapping**: definir en el software la posición de cada gabinete y el recorrido del cable (serpentina).
- **Redundancia**: segundo lazo de cable desde el último gabinete de vuelta a un puerto de respaldo (backup loop); fuentes redundantes; procesador de respaldo.
- **Calibración**: brillo y color por módulo (calibración con cámara) para uniformidad entre lotes.
- **Genlock**: sincronía con cámaras y proceso XR.

#### 3.2.5 Energía de pantallas (ejemplo de cálculo)
Gabinete 500×500 P2.9 típico: máx. ≈ 150–200 W, promedio ≈ 50–70 W (verificar ficha). 84 gabinetes × 200 W = 16,8 kW máx. En 120/208 V trifásico: I = P / (√3 × 208 × FP) ≈ 16 800 / (1,732 × 208 × 0,95) ≈ 49 A por fase → circuitos de 20 A a 120 V: 16 800 / (120 × 16 A útiles × 0,95) ≈ 9–10 circuitos, balanceados en 3 fases. Ver sección 4.4.

---

### 3.3 Proyección

<!-- desc: Lúmenes, relación de tiro, iluminancia en pantalla, lens shift y tecnologías de proyección. -->
| Concepto | Fórmula / valor |
|---|---|
| **Lúmenes ANSI** | Brillo del proyector; comparar solo ANSI/ISO 21118 |
| **Relación de tiro** (throw ratio) | Distancia / ancho de imagen. Ej.: 1,5:1 y pantalla de 4 m → 6 m de distancia |
| **Iluminancia en pantalla** | lux = lúmenes / área (m²); luminancia (nits) ≈ lux × ganancia / π |
| **Recomendaciones** | Sala oscura: 16–22 fL (≈ 55–75 nits, cine); sala con luz: 3–5× más |
| **Lens shift / keystone** | Preferir lens shift (óptico) al keystone digital (pierde resolución) |
| **Edge blending / warping** | Superposición de varios proyectores (Resolume, MadMapper, Watchout, Pixera, Disguise) |
| **Tecnologías** | DLP (1 chip / 3 chips), 3LCD, LCoS; fuente láser vs lámpara |
| **Pantallas** | Ganancia (1,0 matte; > 1 más brillo con menor ángulo), retroproyección, ALR (rechazo de luz ambiente) |

---

### 3.4 Software de edición, color, VFX, video en vivo y mapping

<!-- desc: Edición, color, efectos visuales, video en vivo y mapping: de DaVinci Resolve a Resolume y TouchDesigner. -->

| Nombre | SO | Licencia | Uso | Notas |
|---|---|---|---|---|
| **DaVinci Resolve** (Gratis / Studio) | Mac, Win, Lin | Gratis / Pago único | Edición, color (referencia de la industria), Fusion (VFX), Fairlight (audio) | Versión gratis muy completa; Studio añade 4K+ 60p, NR, HDR, IA |
| **Final Cut Pro** | Mac (e iPad) | Pago único / Sub (iPad) | Edición | Rendimiento excelente en Apple Silicon |
| **Adobe Premiere Pro** | Mac, Win | Sub | Edición | Integración After Effects/Audition |
| **Avid Media Composer** | Mac, Win | Sub | Edición de cine/TV | Estándar en largometrajes y TV |
| **Kdenlive** | Mac, Win, Lin | OSS | Edición | Libre, completo |
| **Shotcut** | Mac, Win, Lin | OSS | Edición | Ligero |
| **CapCut** | Mac, Win, Web, móvil | Freemium | Redes sociales | Plantillas, subtítulos automáticos |
| **After Effects** | Mac, Win | Sub | Motion graphics, composición | Estándar de motion |
| **Fusion** (en Resolve) | Mac, Win, Lin | Gratis/Pago | Composición nodal | — |
| **Nuke** (Foundry) | Mac, Win, Lin | Pago (Non-commercial gratis) | Composición VFX de cine | Estándar VFX |
| **Natron** | Mac, Win, Lin | OSS | Composición nodal estilo Nuke | Desarrollo lento |
| **Cavalry** | Mac, Win | Freemium | Motion 2D procedural | — |
| **Blender** (VSE + compositor) | Mac, Win, Lin | OSS | 3D, VFX, edición básica | Ver 6.3 |
| **Resolume Arena / Avenue** | Mac, Win | Pago | VJ, video en vivo, mapping (Arena) | Control por MIDI/OSC/DMX, salida a LED |
| **MadMapper** | Mac, Win | Pago / Sub | Mapping, control de LED pixel (MadLight) | Muy usado para mapping arquitectónico |
| **TouchDesigner** | Mac, Win | Gratis (no comercial, hasta 1280×1280) / Pago | Visuales generativos, interactividad, show control | Programación nodal en tiempo real |
| **QLab** (Figure 53) | Mac | Freemium | Show control de teatro: audio, video, luces, OSC/MIDI | Estándar en teatro |
| **OBS Studio** | Mac, Win, Lin | OSS | Streaming y grabación | NDI con plugin, escenas, múltiples salidas |
| **vMix** | Win | Pago | Producción en vivo, streaming, NDI, SRT, replays | — |
| **Watchout / Pixera / Disguise (d3)** | Win / hardware | Pago | Servidores de medios de alta gama | Grandes espectáculos |
| **Blackmagic ATEM Software Control** | Mac, Win | Gratis | Control de switchers ATEM | — |
| **Editores web** | Clipchamp, Runway (IA generativa), Kapwing, Veed, Canva Video | Web | Freemium | Edición rápida |

---

### 3.5 Contenedores, códecs y ciencia del color

<!-- desc: Contenedores, códecs de edición y de entrega, espacios de color y señal, con enlace a las fichas de formatos. -->

Fichas completas de cada formato: [contenedores](#ref:14.6), [códecs de edición](#ref:14.7), [códecs de entrega](#ref:14.8) y [RAW de cámara](#ref:14.9).

#### 3.5.1 Contenedores

| Contenedor | Extensión | Notas |
|---|---|---|
| MPEG-4 Part 14 | `.mp4` | Universal; H.264/H.265/AV1 + AAC |
| QuickTime | `.mov` | ProRes, edición, Apple |
| Matroska | `.mkv` | Abierto; múltiples pistas y subtítulos |
| MXF | `.mxf` | Broadcast, cámaras pro (OP1a, OP-Atom) |
| WebM | `.webm` | Web (VP9/AV1 + Opus) |
| MPEG-TS | `.ts/.m2ts` | Transmisión, Blu-ray (m2ts) |
| AVI | `.avi` | Legado |

#### 3.5.2 Códecs intermedios (edición)

| Códec | Variantes | Bitrate aprox. 1080p29,97 | Notas |
|---|---|---|---|
| **Apple ProRes** | Proxy / LT / 422 / HQ / 4444 / 4444 XQ | 45 / 102 / 147 / 220 / 330 / 500 Mbps | Estándar de edición; 4444 admite alfa |
| **Avid DNxHD / DNxHR** | LB, SQ, HQ, HQX (10 bit), 444 | Similar a ProRes | Equivalente multiplataforma |
| **GoPro CineForm** | — | — | Wavelet, abierto |
| **RAW** | Blackmagic RAW (BRAW), ProRes RAW, REDCODE (R3D), ARRIRAW, Cinema DNG | Variable | Balance de blancos e ISO ajustables en postproducción |

#### 3.5.3 Códecs de entrega

| Códec | Estandarizado | Eficiencia | Notas |
|---|---|---|---|
| **H.264 / AVC** | 2003 | Base | Compatibilidad universal; perfiles Baseline/Main/High |
| **H.265 / HEVC** | 2013 | ~50 % mejor que H.264 | HDR, 4K; licencias complejas |
| **VP9** | Google | ≈ HEVC | YouTube |
| **AV1** | AOMedia (2018), libre de regalías | ~30 % mejor que HEVC | Netflix, YouTube; codificación por hardware en GPUs recientes y Apple M3+ (decodificación) |
| **H.266 / VVC** | 2020 | ~50 % mejor que HEVC | Adopción incipiente |

**Codificación**: CBR (streaming en vivo) vs VBR (archivos) · **GOP / keyframe interval** (2 s para streaming) · Perfil/nivel · **Hardware encoders**: NVENC (NVIDIA), Quick Sync (Intel), AMF (AMD), VideoToolbox (Apple). Herramienta universal: **FFmpeg**; GUI: **HandBrake**, **Shutter Encoder**.

#### 3.5.4 Color y señal

| Concepto | Detalle |
|---|---|
| **Submuestreo de croma** | 4:4:4 (completo) · 4:2:2 (broadcast/edición) · 4:2:0 (entrega/consumo) |
| **Profundidad** | 8 bit (256 niveles/canal) · 10 bit (1024; necesario para HDR y Log) · 12 bit |
| **Rango** | Full (0–255) vs Limited/Legal (16–235) — error típico: imagen lavada o aplastada |
| **Espacios de color** | **Rec.709** (HD, gamma 2.4 BT.1886) · **sRGB** (web, ≈ gamma 2.2) · **DCI-P3** (cine, gamma 2.6) / **Display P3** (Apple, D65) · **Rec.2020** (UHD/HDR) · **ACES** (AP0/AP1, ACEScg, ACEScct) |
| **HDR** | **PQ (ST 2084)** hasta 10 000 nits · **HDR10** (metadatos estáticos MaxCLL/MaxFALL) · **HDR10+** (dinámicos) · **Dolby Vision** (dinámicos, licencia) · **HLG** (broadcast, retrocompatible SDR) |
| **Log** | Curvas logarítmicas de cámara (S-Log3, C-Log3, V-Log, LogC4, BMD Film, N-Log) para máximo rango dinámico; requieren LUT/transformación |
| **LUT** | 1D/3D (`.cube`); técnicas (conversión de espacio) vs creativas (look) |
| **Frame rates** | 23,976 · 24 · 25 (PAL) · 29,97 · 30 · 50 · 59,94 · 60 · 120 |
| **Colombia** | Red eléctrica de **60 Hz** → usar 29,97/59,94 (o 24 con obturación 1/60 o 1/120) para evitar parpadeo con iluminación; TV digital terrestre **DVB-T2** |
| **Regla de obturación de 180°** | Velocidad de obturación = 1 / (2 × fps): 24 fps → 1/48 (1/50) |
| **Timecode** | HH:MM:SS:FF; **drop-frame** (29,97 DF, separador `;`) salta números de cuadro para coincidir con el reloj |
| **Resoluciones** | HD 1280×720 · FHD 1920×1080 · DCI 2K 2048×1080 · UHD 3840×2160 · DCI 4K 4096×2160 · 8K 7680×4320 · Vertical 1080×1920 (9:16) |
| **Relaciones de aspecto** | 16:9 · 4:3 · 1,85:1 (flat) · 2,39:1 (scope) · 9:16 · 1:1 · 4:5 |

**Recomendaciones de bitrate (H.264, referencia YouTube)**: 1080p30 ≈ 8 Mbps · 1080p60 ≈ 12 Mbps · 4K30 ≈ 35–45 Mbps · 4K60 ≈ 53–68 Mbps. Streaming en vivo 1080p60 ≈ 6–9 Mbps (con suficiente subida: ≥ 1,5× el bitrate).

### 3.6 Cadena de señal de video y diagnóstico

<!-- desc: Fuente, escalador, procesador y pantalla; EDID, HDCP, rango de color, submuestreo, sincronía y presupuesto de píxeles de un procesador LED. -->

#### 3.6.1 La cadena y dónde probar

Una señal de video típica pasa por **fuente → (matriz o switcher) → escalador o procesador → extensor → pantalla, proyector o procesador LED → gabinetes**. Para diagnosticar, se inyecta un **patrón de prueba** (rejilla, barras, bordes con texto) en distintos puntos: si el defecto aparece antes de cierto equipo, el problema no está después.

#### 3.6.2 Incompatibilidades frecuentes

| Tema | Qué es | Síntoma típico | Cómo probarlo |
|---|---|---|---|
| EDID | Datos con los que una pantalla le dice a la fuente qué resoluciones y formatos acepta | La fuente envía una resolución que el destino no admite, o cambia de resolución al conectar otro equipo | Fijar el EDID con un gestor o emulador en la entrada; anotar el EDID usado |
| HDCP | Protección contra copia negociada entre fuente y destino | Pantalla negra o aviso de protección al pasar por splitters, capturadoras o extensores | Probar la fuente directa al destino; revisar la versión de HDCP de cada equipo del camino |
| Rango completo y limitado | RGB 0–255 (completo) o 16–235 (limitado, típico de video) | Negros grises y lavados, o negros aplastados sin detalle | Patrón de rampa o *pluge*; igualar el ajuste en fuente y destino |
| Submuestreo de croma | 4:4:4, 4:2:2 o 4:2:0: cuánta información de color se conserva | Texto pequeño de color borroso o con halos | Patrón de texto de colores; preferir 4:4:4 para computadores y gráficos |
| Profundidad de color | 8, 10 o 12 bits por componente | Bandas en degradados | Patrón de degradado; revisar el modo de salida de la fuente |
| Overscan y escalado | La pantalla recorta o amplía la imagen | Se pierden los bordes, los subtítulos quedan fuera | Patrón con marcas de borde; desactivar overscan («Just scan», «1:1») |
| Frecuencia de cuadro | 23,98, 25, 29,97, 50, 59,94, 60 Hz | Saltos, tirones o parpadeo en cámara | Igualar la frecuencia en toda la cadena y con la iluminación |

#### 3.6.3 Sincronía

Genlock
:   Referencia de sincronía (*black burst* o *tri-level*) que hace que cámaras, mezcladores y procesadores generen sus cuadros al mismo tiempo.
:   **Uso:** mezclas entre cámaras sin saltos y pantallas LED sin cortes horizontales al filmarlas.

Sincronizador de cuadro (frame sync)
:   Guarda y reemite cuadros para alinear una fuente que no sigue la referencia. Añade al menos un cuadro de retardo.

Timecode
:   Etiqueta de tiempo (horas:minutos:segundos:cuadros) que identifica cada cuadro; sirve para sincronizar grabaciones y disparar cues, no para sincronizar el reloj de muestras.

Sincronía labial (lip sync)
:   Desfase entre imagen y sonido. Cada escalador, procesador y pantalla agrega retardo al video; el audio se retrasa para igualarlo.
:   **Uso:** medir con un clip de destello y pitido, y compensar en la consola o el procesador de audio.

#### 3.6.4 Presupuesto de píxeles de un procesador LED

Cada puerto de un procesador o tarjeta emisora maneja un número máximo de píxeles (unos 650 000 por puerto Gigabit a 60 Hz y 8 bits en muchas plataformas; varía con la frecuencia de refresco y la profundidad de bits). La resolución de la pantalla se calcula desde los gabinetes (ver la fórmula en [Control, redes y fabricación](#ref:13.20)); luego se reparte por puertos según cómo se encadenan los gabinetes.

Ejemplo: 12 × 6 gabinetes de 128 × 128 píxeles dan 1536 × 768 = 1 179 648 píxeles. Con un límite de 650 000 por puerto se necesitan al menos dos puertos, y cada cadena debe quedar por debajo del límite en el modo elegido. Confirmar siempre la cifra en la hoja del procesador para la frecuencia y profundidad de bits del show.

### 3.7 Video sobre IP, contribución y control de cámaras

<!-- desc: NMOS IS-04 e IS-05, redundancia SMPTE ST 2022-7, SRT frente a RIST, y control PTZ con VISCA. -->

#### 3.7.1 Producción IP: NMOS

En producción con ST 2110 o AES67, los flujos viajan por la red, pero alguien tiene que saber qué equipos existen y conectarlos. Las especificaciones **NMOS** de AMWA resuelven eso de forma abierta:

| Especificación | Qué hace | Ejemplo |
|---|---|---|
| IS-04 | Registro y descubrimiento: cada equipo publica sus emisores (*senders*) y receptores (*receivers*) | El panel de control ve que hay una cámara con dos salidas de video y una de audio |
| IS-05 | Gestión de conexiones: indica a un receptor a qué emisor suscribirse | Conectar la salida 1 de la cámara a la entrada 3 del mezclador sin tocar cables |
| IS-08 | Mapeo de canales de audio dentro de los flujos | Elegir qué canales de un flujo de 16 llegan a cada entrada |

Referencia: [AMWA NMOS](https://specs.amwa.tv/is-05/latest/Overview/).

#### 3.7.2 Redundancia: SMPTE ST 2022-7

El emisor envía el mismo flujo RTP por dos redes independientes. El receptor reconstruye la señal tomando cada paquete de la red que lo entregue: si falla un camino, la imagen o el audio siguen sin corte. Requiere caminos realmente independientes (switches, fuentes de alimentación y cables distintos) y que la diferencia de llegada entre ambos esté dentro de lo que tolera el receptor.

#### 3.7.3 Contribución por Internet: SRT y RIST

| | SRT | RIST |
|---|---|---|
| Origen | Haivision, hoy código abierto (SRT Alliance) | Especificación de la Video Services Forum (RIST Forum) |
| Cómo protege | Retransmisión de paquetes perdidos con búfer de latencia configurable; cifrado AES | Retransmisión (ARQ) sobre RTP, con perfiles Simple, Main y Advanced; cifrado en Main |
| Cuándo pensarlo | Envío desde OBS, vMix o codificadores a plataformas y estudios | Contribución entre emisoras y equipos de broadcast que ya usan RTP |
| Qué anotar | Latencia configurada, pérdida observada, ancho de banda y extremos (caller, listener) | Perfil, búfer, pérdida y extremos |

En ambos, el búfer de latencia debe ser varias veces mayor que el tiempo de ida y vuelta de la red para que dé tiempo a recuperar paquetes.

#### 3.7.4 Control de cámaras PTZ: VISCA

VISCA es el protocolo de control de Sony para cámaras PTZ (paneo, inclinación, zoom, enfoque y presets), adoptado por muchos fabricantes. Viaja por RS-232/RS-422 o, en **VISCA over IP**, por UDP (puerto 52381 habitual). En el diagrama se separan tres caminos: **control** (VISCA, NDI o la app del fabricante), **video** (SDI, HDMI, NDI o SRT) y **alimentación** (fuente o PoE). Confirmar en el manual de cada modelo qué variante y puerto admite.

### 3.8 Glosario de video y pantallas

<!-- desc: Resolución, cuadros, color, compresión, pantallas LED y proyección, con significado y uso de cada término. -->

#### 3.8.1 Imagen y señal

Resolución
:   Número de píxeles en ancho por alto (1920 × 1080, 3840 × 2160). La resolución útil de una pantalla LED la fija su número de módulos, no el contenido.

Frecuencia de cuadro (fps)
:   Imágenes por segundo. 23,976 y 24 en cine; 25 y 50 en sistemas PAL; 29,97, 30, 59,94 y 60 en sistemas NTSC y en Colombia.

Entrelazado y progresivo
:   Progresivo (p) dibuja el cuadro completo; entrelazado (i) alterna líneas pares e impares. 1080i50 son 25 cuadros por segundo en 50 campos.

Relación de aspecto
:   Proporción entre ancho y alto: 16:9 en video, 4:3 en proyección antigua, 32:9 o formatos libres en pantallas LED.

Espacio de color
:   Conjunto de colores representables: Rec.709 (HD), Rec.2020 (UHD y HDR), DCI-P3 (cine), sRGB (computadores).

HDR (alto rango dinámico)
:   Video con más rango entre negros y altas luces; se transmite con curvas PQ (HDR10, Dolby Vision) o HLG (broadcast).

Submuestreo de croma
:   Reducción de la información de color: 4:4:4 la conserva completa; 4:2:2 la reduce a la mitad en horizontal; 4:2:0 a un cuarto. Ver [Cadena de señal de video](#ref:3.6).

Bitrate
:   Datos por segundo del video comprimido (Mb/s). Más bitrate no siempre es más calidad: depende del códec.

GOP
:   Grupo de imágenes entre dos cuadros completos (I). GOP largo comprime más pero es más pesado para editar; intra-frame (cada cuadro es I) edita con fluidez.

#### 3.8.2 Pantallas LED

Pixel pitch
:   Distancia entre centros de píxeles en milímetros (P2,6, P3,9). Define resolución y distancia mínima de visión. Ver [Pantallas LED](#ref:3.2).

Gabinete y módulo
:   El módulo es la placa de LED; el gabinete agrupa módulos con su tarjeta receptora y fuente, y es la unidad que se monta y se cablea.

Tarjeta emisora y receptora
:   La emisora (en el procesador) convierte la señal de video en datos por Ethernet; cada gabinete tiene una receptora que muestra su parte de la imagen.

Mapeo (mapping)
:   Configuración que indica al procesador qué parte de la imagen va a cada gabinete y en qué orden están cableados.

Frecuencia de refresco
:   Veces por segundo que los LED se actualizan (≥ 3840 Hz para cámara). Distinta de la frecuencia de cuadro del contenido.

Escaneo (scan)
:   Cuántas filas de LED comparten el controlador (1/8, 1/16…). Escaneos bajos dan más brillo y suavidad en cámara.

Nits (cd/m²)
:   Unidad de luminancia. Interior 800–1500 nits; exterior a pleno sol 4500 nits o más.

Calibración
:   Ajuste de brillo y color por módulo o por píxel para que toda la pantalla sea uniforme.

Moiré
:   Patrón de interferencia que aparece al filmar una pantalla LED cuando la rejilla de píxeles choca con la del sensor de la cámara. Se reduce cambiando distancia, enfoque o ángulo.

#### 3.8.3 Proyección

Relación de tiro
:   Distancia de proyección dividida entre el ancho de la imagen. Un lente 1,5:1 da 2 m de ancho a 3 m.

Lumens ANSI
:   Flujo luminoso del proyector según un método normalizado. Lo que importa en sala es la iluminancia sobre la pantalla y el contraste con la luz ambiente.

Lens shift y keystone
:   El lens shift desplaza la imagen moviendo el lente, sin perder resolución; el keystone la corrige digitalmente y sí la degrada.

Blending y warping
:   Blending funde los bordes de varios proyectores en una sola imagen; warping la deforma para ajustarse a superficies curvas o irregulares (mapping).

Ganancia de pantalla
:   Cuánto refleja la superficie hacia el frente comparada con una referencia blanca mate. Más ganancia, más brillo al centro y menos ángulo de visión.

---
## 4. ILUMINACIÓN ESCÉNICA, SHOW CONTROL, ENERGÍA ELÉCTRICA Y RIGGING

### 4.1 Software de control de iluminación

<!-- desc: Consolas en software y visualizadores 3D para programar iluminación. -->

| Nombre | SO | Licencia | Salida sin hardware | Fortalezas | Debilidades |
|---|---|---|---|---|---|
| **QLC+** | Mac, Win, Lin, Raspberry Pi | OSS | Ilimitada (Art-Net, sACN, OSC, USB-DMX: Enttec, DMXKing, etc.) | Gratis, multiplataforma, Virtual Console, RGB Matrix, Show Manager (línea de tiempo), web access, perfiles Open Fixture Library | Interfaz menos ágil que consolas pro para busking |
| **ChamSys MagicQ PC** | Mac, Win, Lin | Gratis | **64 universos** Art-Net/sACN/Pathport en modo Demo | Funciones de consola completa, visualizador MagicVis, media server, pixel mapping, apps remotas | Algunas funciones avanzadas requieren hardware ChamSys |
| **Obsidian ONYX** | Win | Freemium | **1 universo** Art-Net/sACN (FREE); 4 con nodo NETRON/NX-DMX; 8–128 con ONYX Key | DyLOS (pixel/media), consola profesional | Solo Windows; MIDI/OSC/timecode limitados en FREE |
| **Freestyler DMX** | Win | Gratis | Interfaces USB varias | Clásico para DJs/pequeños eventos | Sin desarrollo activo |
| **Lightkey** | Mac | Freemium | Según plan | Nativo Mac, muy intuitivo, Live mode | Solo Mac |
| **Daslight / Sunlite** (Nicolaudie) | Mac, Win | Con hardware | Requiere interfaz propia | Fácil, standalone | Ecosistema cerrado |
| **grandMA3 onPC** (MA Lighting) | Win, Mac | Gratis | Salida real requiere hardware MA (command wing, nodos, procesadores) | Estándar de giras y TV | Curva de aprendizaje alta |
| **Avolites Titan (PC/Mobile)** | Win | Gratis + hardware | Limitada sin hardware/licencia Avolites | Excelente para busking, Synergy (video) | — |
| **ETC Eos (Nomad)** | Mac, Win | Gratis offline; salida por licencias de salida | Requiere licencia Nomad/Gadget | Estándar en teatro (cue lists, tracking) | — |
| **Hog 4 PC** (High End/ETC) | Win | Gratis + hardware | Limitada sin hardware | Gran potencia de programación | — |
| **Luminair / apps iPad** | iOS | Pago | Art-Net/sACN | Control táctil | — |

#### Previsualizadores 3D

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **Capture** | Mac, Win | Pago (varias ediciones) | Muy usado, rápido, librería enorme, Art-Net/sACN/MA-Net |
| **Depence** (Syncronorm) | Win | Pago | Fotorrealista, también video/lasers/pirotecnia |
| **WYSIWYG** (CAST) | Win | Pago | Planos + previz, estándar histórico |
| **Vectorworks Spotlight + Vision** | Mac, Win | Sub | Diseño CAD de iluminación (planos, paperwork) + previz |
| **MagicVis** | Mac, Win, Lin | Gratis (con MagicQ) | — |
| **Visualizador de grandMA3 / ONYX 3D** | — | Incluido | — |

### 4.2 Protocolos de iluminación y sincronización

<!-- desc: DMX512-A, RDM, Art-Net, sACN, RDMnet, timecode y otros protocolos de control y sincronía. -->

| Protocolo | Capa / medio | Datos | Velocidad / límites | Puerto / detalles |
|---|---|---|---|---|
| **DMX512-A** (ANSI E1.11) | RS-485 diferencial, par trenzado 120 Ω | 512 canales (slots) de 8 bit por universo | 250 kbps; ~44 actualizaciones/s con 512 canales; máx. 32 cargas unitarias por segmento; ~300 m como guía | Break ≥ 92 µs (TX), MAB ≥ 12 µs, start code 0x00. **Terminador de 120 Ω** entre Data+ y Data− en el último equipo. No hacer "Y": usar splitter optoaislado |
| **RDM** (ANSI E1.20) | Sobre DMX (bidireccional) | Configuración remota: dirección, modo, sensores, horas de lámpara | Start code 0xCC | Requiere splitters compatibles con RDM |
| **Art-Net** (Artistic Licence; v3/v4) | UDP/IP | DMX sobre Ethernet | Art-Net 4: hasta 32 768 universos (Net 7 bits + Sub-Net 4 + Universo 4) | **UDP 6454**. Redes por defecto 2.x.x.x/8 (primaria) o 10.x.x.x/8; también funciona en 192.168.x.x/24. Broadcast (v1/2) o unicast (v3/v4); ArtPoll para descubrimiento |
| **sACN** (ANSI E1.31) | UDP/IP **multicast** | DMX sobre Ethernet | Universos 1–63 999; **prioridad** 0–200 (por defecto 100) para merge/backup | **UDP 5568**; multicast 239.255.{universo alto}.{universo bajo} → usar IGMP snooping |
| **RDMnet** (E1.33) | IP | RDM sobre red | — | — |
| **KiNET** | UDP | Color Kinetics (Signify) | — | — |
| **OSC** (Open Sound Control) | UDP (o TCP) | Mensajes con dirección tipo `/canal/1/fader 0.75` | Puertos configurables | Integración QLab, TouchDesigner, consolas de audio, apps |
| **MIDI / MSC** | MIDI | Notas/CC para disparo; MSC para cues | 31 250 baud | — |
| **SMPTE LTC** | Audio | Timecode | 24/25/29,97DF/30 fps | Sincronía de luces/video con pistas de audio |
| **MTC** | MIDI | Timecode en MIDI | — | — |
| **PSN / BlackTrax / Stage Precision** | IP | Tracking de posición | — | Seguimiento automático de artistas |
| **CITP** | IP | Intercambio de miniaturas/medios entre consolas y servidores | — | — |

**Nodo Art-Net/sACN → DMX (DIY)**: microcontrolador (ESP32/ESP32-S3) + Ethernet por una de dos vías: **W5500 por SPI** (chip que integra MAC, PHY y la pila TCP/IP por hardware; sirve para ESP32-S3, que no tiene MAC Ethernet) o **PHY LAN8720 por RMII** conectado a la MAC interna del ESP32 clásico; más un transceptor RS-485. Con MCU a 3,3 V usar **MAX3485 / SP3485 / THVD1450** (3,3 V) o, si se usa MAX485 a 5 V, adaptar el nivel de la salida RO hacia el pin RX del MCU. Generar el break de DMX con el UART (cambio de baudrate o librerías como `esp_dmx`). Añadir aislamiento (ISO3082/ADM2587E) en entornos de escenario.

### 4.3 Luminarias y fotometría

<!-- desc: Tipos de luminarias, sus usos y conceptos de fotometría. -->
| Tipo | Uso |
|---|---|
| **PAR LED** | Bañado general, wash de color |
| **Wash (cabeza móvil)** | Bañado con zoom |
| **Spot / Profile (cabeza móvil)** | Gobos, prismas, iris, cuchillas (framing) |
| **Beam** | Haz muy cerrado, aéreos |
| **Híbrida** | Spot + beam + wash |
| **Elipsoidal / perfil fijo (ETC Source Four)** | Teatro, recorte preciso con cuchillas y gobos |
| **Fresnel / PC** | Teatro y TV, bordes suaves (Fresnel) o definidos (PC) |
| **Strobe / blinder** | Efectos, público |
| **Barras de píxeles / tubos LED** | Pixel mapping |
| **Cañón seguidor (followspot)** | Seguimiento de artistas |
| **Máquinas de humo/haze** | Hacer visible el haz (haze base aceite o agua) |

| Concepto | Detalle |
|---|---|
| **Lumen (lm)** | Flujo luminoso total |
| **Candela (cd)** | Intensidad en una dirección |
| **Lux (lx)** | Iluminancia = lm/m². Ley del cuadrado inverso: **E = I / d²** |
| **Ángulo de haz / campo** | Haz: 50 % de la intensidad máxima; campo: 10 % |
| **Diámetro del haz** | D = 2·d·tan(θ/2) |
| **Temperatura de color** | 2700–3200 K (cálida/tungsteno) · 5600 K (luz día) · 6500 K (D65) |
| **CRI / TLCI / TM-30** | Fidelidad de color; para cámara usar **TLCI ≥ 90** |
| **Modos DMX** | Una luminaria ocupa N canales según modo (8 bit vs 16 bit "fine" para pan/tilt/dimmer) |
| **Mezcla de color** | RGB, RGBW, RGBA, RGBAL; CMY (sustractiva) en móviles de descarga |
| **Curvas de dimmer** | Lineal, cuadrática, S-curve; frecuencia PWM alta para cámara |

### 4.4 Conectores, cableado y energía para eventos

<!-- desc: Conectores de señal y de energía, cálculo de cargas y tensiones y normativa eléctrica en Colombia. -->

#### 4.4.1 Señal
- **XLR-5 es el estándar DMX**; XLR-3 es común en equipos económicos. Adaptadores 3↔5 pines: pines 1-2-3 directos.
- **Cable DMX real**: 110–120 Ω, baja capacitancia. El cable de micrófono (≈ 45–75 Ω) funciona en tramos cortos pero causa reflexiones y errores en tramos largos o con muchos equipos.
- **EtherCON + Cat5e/6 S/FTP** para Art-Net/sACN; **splitters optoaislados** (protegen de picos y permiten topología en estrella).

#### 4.4.2 Conectores de energía

| Conector | Tensión / corriente | Uso |
|---|---|---|
| **NEMA 5-15** | 125 V / 15 A | Toma doméstica estándar (Colombia, EE. UU.) |
| **NEMA 5-20** | 125 V / 20 A (ranura en T) | Circuitos de 20 A |
| **NEMA L5-20 / L5-30** | 125 V / 20–30 A, bloqueo por giro | Distribución en eventos |
| **NEMA L6-20 / L6-30** | 250 V / 20–30 A (2 polos + tierra) | Equipos a 208/240 V |
| **NEMA L14-20 / L14-30** | 125/250 V / 20–30 A (2 fases + neutro + tierra) | Generadores, distribución bifásica |
| **NEMA L21-30** | 120/208 V Y trifásico / 30 A (3 fases + N + T) | Distribución trifásica |
| **CS8365 ("California")** | 250 V / 50 A | Generadores |
| **powerCON (NAC3)** | 20 A / 250 V. **Azul = entrada** (alimenta al equipo), **gris/blanco = salida** (link) | NO se debe conectar/desconectar bajo carga |
| **powerCON TRUE1 / TRUE1 TOP** | 16 A (IEC) / 20 A (UL) / 250 V; conectable/desconectable bajo carga; TOP = IP65 | Estándar actual en equipos de giras |
| **powerCON 32 A** | 32 A / 250 V | Amplificadores, dimmers |
| **IEC 60320 C13/C14** | 10 A (IEC) / 15 A (UL) | Cable de "computador"; C19/C20 para 16–20 A |
| **CEE / IEC 60309** | Colores: **amarillo** 100–130 V · **azul** 200–250 V · **rojo** 380–480 V. Corrientes 16/32/63/125 A. Configuraciones 2P+T, 3P+N+T | Distribución industrial y de eventos (internacional) |
| **Camlock (serie 16)** | Hasta ~400 A por conductor | Alimentación desde generador/acometida a distros grandes. En EE. UU. código de colores: tierra **verde**, neutro **blanco**, fases negro/rojo/azul; **conectar primero tierra, luego neutro, luego fases; desconectar en orden inverso** |
| **Socapex (19 pines)** | 6 circuitos de 20 A en un solo multicable | Truss de iluminación |
| **Schuko (CEE 7/4)** | 230 V / 16 A | Europa |

#### 4.4.3 Fundamentos eléctricos de montaje

| Concepto | Fórmula / detalle |
|---|---|
| **Ley de Ohm** | V = I·R · P = V·I = I²·R = V²/R |
| **Potencia monofásica (AC)** | P (W) = V · I · FP |
| **Potencia trifásica** | P (W) = √3 · V_LL · I · FP (V_LL = tensión entre fases) |
| **Potencia aparente** | S (VA) = V · I; FP = P / S (cos φ en cargas lineales) |
| **Factor de potencia** | Cargas resistivas ≈ 1; fuentes conmutadas con PFC ≈ 0,95–0,99; motores 0,7–0,9 |
| **Monofásico 120 V** | Fase + neutro + tierra |
| **Bifásico / Split-phase 120/240 V** | 2 fases a 180° + neutro: 120 V fase-neutro, 240 V entre fases |
| **Trifásico estrella (Y) 120/208 V** | 3 fases a 120° + neutro: 120 V fase-neutro, **208 V** entre fases (208 = 120 × √3) |
| **Trifásico delta** | Sin neutro (o delta de pata alta); cuidado con la "pata salvaje" (≈ 208 V a neutro en delta 240 V con toma central) |
| **Balanceo de fases** | Repartir la carga lo más igual posible entre fases; en estrella, el neutro lleva la corriente de desbalance y los **armónicos de 3er orden** (fuentes conmutadas, dimmers) se suman en el neutro → dimensionar neutro igual o mayor que las fases |
| **Caída de tensión** | Monofásica: ΔV = 2·L·I·R_km / 1000 · Trifásica: ΔV = √3·L·I·R_km / 1000 (L en m, R en Ω/km). Objetivo ≤ 3 % en ramales y ≤ 5 % total |
| **Protecciones** | Breakers termomagnéticos (curvas B: resistivo/iluminación, **C**: uso general, D: motores/inrush alto). **Diferencial / RCD / GFCI**: 30 mA (protección de personas; GFCI norteamericano ≈ 5 mA). Dimensionar breaker ≤ ampacidad del cable |
| **Carga continua** | Cargas de ≥ 3 h: no superar el 80 % del breaker (20 A → 16 A útiles) |
| **Puesta a tierra** | Tierra de protección siempre continua desde la fuente; **nunca** usar adaptadores que "eliminan" la tierra ("lifters") para resolver zumbidos; resolver en audio (DI con ground lift, aisladores de línea) |
| **Generadores** | Dimensionar con 20–25 % de reserva; cargas no lineales (LED, fuentes) requieren generadores inverter/con buena regulación; verificar frecuencia estable (60 Hz) y tensión |

#### 4.4.4 Colombia: tensiones y normativa
- **Frecuencia**: 60 Hz.
- **Baja tensión típica**: **120/208 V trifásico 4 hilos (estrella)** en edificios y comercio; **120/240 V monofásico trifilar** en muchas viviendas; en algunas zonas e industrias otras tensiones (p. ej. 440/254 V, 220/127 V) — **medir siempre** antes de conectar.
- **Tomas**: NEMA 5-15 (15 A) y 5-20; para 208/220 V aparatos con NEMA 6-xx o L6-xx.
- **RETIE** (Reglamento Técnico de Instalaciones Eléctricas, MinEnergía; actualizado mediante la Res. 40117 de 2024) es de **obligatorio cumplimiento**; la norma técnica de diseño es la **NTC 2050** (basada en el NEC estadounidense).
- **Código de colores RETIE (referencia común en 120/208 V)**: fases **amarillo, azul y rojo**; neutro **blanco**; tierra **verde** (o verde-amarillo, o desnudo). Verificar la tabla vigente del RETIE para cada nivel de tensión.
- Para eventos: exigir punto de conexión con tierra verificada, tablero con protecciones adecuadas y, si aplica, certificación de la instalación provisional por personal competente.

#### 4.4.5 Calibres AWG ↔ mm² (cobre) y capacidad de corriente
Ver tabla completa en **11.5** (incluye resistencia por km y ampacidad a 60/75/90 °C según NEC/NTC 2050).

### 4.5 Rigging básico

<!-- desc: Conceptos de rigging, cargas y equipos de elevación, solo como referencia para personal certificado. -->
> El rigging debe ser ejecutado por personal certificado. Esta sección es solo de referencia conceptual.

| Concepto | Detalle |
|---|---|
| **WLL / CMU** | Carga de trabajo límite (Working Load Limit / Carga Máxima de Utilización) |
| **Factor de seguridad** | Relación entre carga de rotura y WLL. Elementos de elevación de personas/sobre personas: factores altos (ej. 10:1 en polipastos D8+) |
| **Polipastos (motores de cadena)** | **D8**: factor 8:1, sobre personas requiere freno/seguridad secundaria · **D8+**: factor 10:1 con doble freno, uso sobre personas · **C1** (BGV-C1): estándar alemán para escenarios con personas debajo |
| **Truss** | Tipos: F14 (escalera), F23 (triangular), F24/F34 (cuadrado), F33 (triangular grande), F44. **Siempre** consultar tablas de carga del fabricante (carga puntual central, puntos tercios, cuartos, carga uniformemente distribuida) y deflexión |
| **Eslingas redondas (EN 1492-2)** | Código de colores por WLL vertical: violeta 1 t · verde 2 t · amarillo 3 t · gris 4 t · rojo 5 t · café 6 t · azul 8 t · naranja 10 t+ |
| **Ángulo de eslinga** | La tensión aumenta con el ángulo: con 2 ramales a 60° del vertical (120° entre ramales) cada ramal soporta el 100 % de la carga. Mantener ángulos entre ramales ≤ 90° (factor 0,71 por ramal) |
| **Accesorios** | Grilletes (shackles) con pasador roscado asegurado, cable de acero con prensacables (regla: montura sobre el ramal "muerto"), **cables de seguridad (safety)** en toda luminaria colgada |
| **Ground support / torres** | Bases, outriggers, contrapesos, viento (descolgar pantallas LED y lonas con vientos fuertes; el fabricante indica velocidad máxima) |
| **Andamio multidireccional** | Requiere cálculo estructural, arriostramiento y anclaje; las cargas colgadas de sistemas de sonido/LED deben verificarse con el fabricante del andamio |

### 4.6 RDM, Art-Net, sACN y perfiles de luminarias en la práctica

<!-- desc: Descubrimiento y lectura con RDM, mensajes Art-Net (ArtPoll, ArtDmx, ArtSync), prioridad y sincronía en sACN, y perfiles GDTF y escenas MVR. -->

#### 4.6.1 RDM (ANSI E1.20)

RDM agrega comunicación de ida y vuelta sobre el mismo cable DMX: la consola puede encontrar equipos, leer su estado y cambiar su configuración sin subir a la estructura.

| Concepto | Qué es | Ejemplo |
|---|---|---|
| UID | Identificador único de cada equipo RDM (fabricante + número de serie) | 4C55:0001A2F3 |
| Descubrimiento | La consola busca qué UID hay en la línea | Aparecen 12 cabezas móviles en el universo 3 |
| PID | Parámetro que se consulta o se cambia | DMX_START_ADDRESS, DMX_PERSONALITY (modo), DEVICE_LABEL, LAMP_HOURS, SENSOR_VALUE |
| GET y SET | Leer o escribir un parámetro | GET de temperatura; SET de dirección inicial 101 |
| NACK | Respuesta negativa con motivo | El equipo no admite ese PID o el valor está fuera de rango |

**Requisitos del recorrido.** Todo lo que está en la línea debe dejar pasar RDM en ambos sentidos: splitters y nodos «RDM compatibles», terminación de 120 Ω al final y sin equipos que solo repitan DMX en un sentido. Si los canales responden pero RDM no descubre la luminaria, sospechar primero de un splitter o nodo sin RDM.

**RDMnet (ANSI E1.33)** lleva esas funciones a la red IP: un *broker* centraliza los mensajes, los *gateways* traducen a líneas RDM físicas y LLRP permite encontrar equipos aunque no tengan una IP válida.

#### 4.6.2 Art-Net

| Mensaje | Para qué sirve |
|---|---|
| ArtPoll y ArtPollReply | Descubrimiento: la consola pregunta y cada nodo responde con su nombre, IP y puertos |
| ArtDmx | Transporta un universo DMX (512 canales) |
| ArtSync | Indica a todos los nodos que muestren a la vez los universos recibidos, evitando que una pantalla de píxeles se actualice por partes |
| ArtAddress | Cambia remotamente nombre y universo de un nodo |
| ArtTodRequest, ArtRdm | Transportan RDM a través de Art-Net |

**Numeración de universos.** Art-Net usa *net*, *subnet* y *universe* (15 bits en total) y algunos programas cuentan desde 0 y otros desde 1. Anotar en la hoja del show el universo tal como lo muestra cada programa para evitar el error de «uno corrido».

Referencia: [especificación Art-Net](https://art-net.org.uk/downloads/art-net.pdf).

#### 4.6.3 sACN (ANSI E1.31)

sACN transmite universos por multicast (un grupo por universo) o unicast. Cada fuente tiene un **nombre** y una **prioridad** de 0 a 200 (100 por defecto): si dos consolas envían el mismo universo, el receptor toma la de mayor prioridad; si empatan, el comportamiento lo define el receptor (muchos combinan por HTP). Incluye un mecanismo de **sincronización** de universos y detecta la **pérdida de fuente** (tras unos 2,5 s sin datos) para pasar a la siguiente o mantener el último estado, según el equipo.

**Escenarios a probar antes del show:** una sola consola; consola principal y de respaldo con prioridades distintas; desconexión de la principal y recuperación.

#### 4.6.4 Perfiles GDTF y escenas MVR

GDTF
:   Archivo abierto que describe una luminaria: modos de canales, geometría, ruedas de color y gobos, y modelo 3D. Lo publica el fabricante en [GDTF Share](https://gdtf-share.com/).
:   **Uso:** la misma descripción sirve en la consola, el visualizador y el CAD; comprobar siempre fabricante, revisión del perfil y modo frente a la tabla DMX del manual.

MVR
:   Archivo de escena que lleva posiciones, direccionamiento, capas y los GDTF de los equipos, para pasar un diseño entre CAD (Vectorworks), consola y visualizador.
:   **Uso:** dos luminarias iguales con posición y dirección distintas viajan en el MVR sin redefinir el equipo. Al importar, comprobar unidades, orientación, modos y conteo de equipos.

Ver las fichas en [Datos de equipos y escenas](#ref:14.11) y el directorio [Open Fixture Library](https://open-fixture-library.org/).

### 4.7 Glosario de iluminación y show control

<!-- desc: Control DMX, programación de consolas, luminarias, fotometría y energía, con significado y uso de cada término. -->

#### 4.7.1 Control

Universo
:   Paquete de 512 canales DMX. Cada línea física DMX transporta un universo.

Dirección inicial y huella
:   La dirección es el primer canal que ocupa un equipo; la huella (*footprint*), cuántos canales usa en el modo elegido. Una luminaria de 16 canales en la dirección 101 ocupa 101–116.

Modo (personalidad)
:   Configuración de canales de una luminaria: modos cortos (menos canales, menos funciones) o extendidos (más resolución, más control).

8 y 16 bits
:   Un canal da 256 pasos. Pan y tilt usan dos canales (grueso y fino) para 65 536 pasos y movimientos suaves.

HTP y LTP
:   HTP (*highest takes precedence*): manda el valor más alto entre varias fuentes, típico de intensidad. LTP (*latest takes precedence*): manda el último cambio, típico de color y posición.

Patch
:   Asignación en la consola de cada equipo a su tipo, modo, universo y dirección.

Nodo
:   Equipo que convierte Art-Net o sACN en líneas DMX físicas.

Splitter (distribuidor DMX)
:   Repite una línea DMX en varias salidas aisladas. No es lo mismo que una «Y» de cable, que nunca debe usarse.

Terminador
:   Resistencia de 120 Ω en el último equipo de la línea para evitar reflexiones. Ver [pinout DMX](#/pin/1).

#### 4.7.2 Programación

Cue y cuelist
:   Un cue es un estado guardado de la iluminación; la cuelist es la secuencia de cues que se ejecuta con GO, con tiempos de entrada, salida y espera.

Preset y paleta
:   Valores guardados de color, posición o gobo que se usan al construir cues. Si se modifica la paleta, cambian todos los cues que la usan.

Efecto (FX)
:   Movimiento o cambio automático (círculo, pulso, arco iris) aplicado a un grupo.

Tracking
:   Modo en que los valores no cambiados se mantienen de un cue al siguiente. Facilita editar, pero exige cuidado al insertar cues.

Timecode (LTC, MTC)
:   Señal de tiempo que dispara cues sincronizados con música o video. Ver [Protocolos de iluminación y sincronización](#ref:4.2).

#### 4.7.3 Luminarias y fotometría

Wash, spot, beam y profile
:   Wash: luz amplia y suave. Spot y profile: haz definido con gobos y cuchillas. Beam: haz muy cerrado e intenso para efectos aéreos.

Temperatura de color (CCT)
:   Tono de la luz blanca en kelvin: 3200 K cálida (tungsteno), 5600 K fría (luz día).

CRI y TLCI
:   Fidelidad de color de una fuente frente a una referencia. TLCI está pensado para cámaras de televisión; valores de 90 o más son adecuados para transmisión.

Ángulo de haz y de campo
:   Haz: donde la intensidad cae al 50 % del centro. Campo: donde cae al 10 %.

Lux y candela
:   El lux mide la luz que llega a una superficie; la candela, la intensidad en una dirección. Con fuente puntual, \(E = I/d^{2}\).

Parpadeo (flicker)
:   Variación de la luz visible en cámara cuando el PWM de los LED o el obturador no coinciden. Se corrige con frecuencias PWM altas o modos «cámara».

#### 4.7.4 Energía

Fase, neutro y tierra
:   La fase lleva la corriente, el neutro la regresa y la tierra protege a las personas. Nunca se interrumpe la tierra ni se usan adaptadores que la eliminen.

Distribución trifásica y balance de fases
:   Repartir las cargas entre las tres fases para que ninguna se sobrecargue y el neutro no conduzca de más. Ver [Conectores, cableado y energía](#ref:4.4).

Corriente de arranque (inrush)
:   Pico de corriente al encender fuentes conmutadas; muchas luminarias LED a la vez pueden disparar el breaker. Se encienden por grupos.

Factor de potencia
:   Relación entre potencia activa (W) y aparente (VA). La hoja de consumos debe incluir ambas para dimensionar cables y generadores.

---
## 5. ELECTRÓNICA, SIMULACIÓN DE CIRCUITOS, PCB Y SISTEMAS EMBEBIDOS

### 5.1 Software de simulación de circuitos

<!-- desc: LTspice, QSPICE, ngspice, Multisim y otros simuladores de circuitos. -->

| Nombre | SO | Licencia | Uso | Fortalezas | Debilidades |
|---|---|---|---|---|---|
| **LTspice** (Analog Devices) | Mac, Win | Gratis | SPICE analógico, fuentes conmutadas | Estándar profesional, rápido, librerías ADI | Interfaz de Mac más limitada |
| **QSPICE** (Qorvo) | Win | Gratis | SPICE moderno de alto rendimiento | Simulación mixta, bloques en C++/Verilog | Solo Windows |
| **ngspice** | Mac, Win, Lin | OSS | Motor SPICE | Integrado en KiCad | Sin GUI propia |
| **NI Multisim** | Win | Pago / académico | Educativo, instrumentos virtuales | Didáctico | Caro |
| **TINA-TI** | Win | Gratis | SPICE con modelos de Texas Instruments | — | — |
| **Micro-Cap** | Win | Gratis (abandonado) | SPICE | Completo | Sin soporte |
| **Proteus** (Labcenter) | Win | Pago | Simulación de microcontroladores en tiempo real + PCB | Simula firmware real | Caro |
| **SimulIDE** | Mac, Win, Lin | OSS | Simulación mixta con MCUs (AVR, PIC, Arduino) | Ligero | Básico |
| **Falstad Circuit Simulator** | Web | Gratis | Visualización animada de corriente/voltaje | Didáctico, instantáneo | No es SPICE de precisión |
| **Wokwi** | Web (+ VS Code) | Freemium | Simulación de ESP32, Arduino, RP2040/Pico, STM32, displays, sensores, Wi-Fi | Simula firmware real (Arduino, ESP-IDF, MicroPython, Rust) | Periféricos limitados a su catálogo |
| **Tinkercad Circuits** | Web | Gratis | Arduino y electrónica básica | Educativo | Básico |
| **CircuitLab** | Web | Freemium | Esquemas + simulación | Buena UX | Limitado gratis |
| **EveryCircuit** | Web, And, iOS | Freemium | Simulación animada | Móvil | — |
| **Qucs-S** | Mac, Win, Lin | OSS | Simulación con ngspice/Xyce, RF | — | — |

### 5.2 Diseño de PCB y esquemas (EDA)

<!-- desc: KiCad, EasyEDA, Altium y otras herramientas para esquemas y diseño de PCB. -->

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **KiCad** | Mac, Win, Lin | OSS | Estándar libre profesional: esquemático, PCB, 3D, router interactivo, simulación (ngspice), exporta Gerber/ODB++/IPC-2581; plugins para JLCPCB |
| **EasyEDA** (Std/Pro) | Web, Mac, Win, Lin | Gratis | Integrado con LCSC (componentes) y JLCPCB (fabricación y ensamblaje) |
| **Flux** (flux.ai) | Web | Freemium | EDA colaborativo con asistente de IA |
| **Altium Designer** | Win | Sub | Estándar industrial |
| **Autodesk Fusion Electronics** | Mac, Win | Sub / personal gratis limitado | Heredero de **EAGLE** (EAGLE finalizado el 7-jun-2026); integración ECAD-MCAD |
| **OrCAD / Allegro** (Cadence) | Win | Pago | Industrial, alta velocidad |
| **DipTrace** | Win, Mac | Freemium | Económico |
| **Fritzing** | Mac, Win, Lin | Pago simbólico | Diagramas de protoboard didácticos |
| **Cirkit Designer** | Web, Desktop | Freemium | Diagramas de conexión con IA |

**Formatos de fabricación**: Gerber RS-274X / X2 (capas de cobre, máscara, serigrafía), Excellon (taladros), ODB++, IPC-2581, BOM (lista de materiales), CPL/Pick-and-Place (centroides para ensamblaje).

**Reglas de diseño útiles**:
- 1 oz de cobre = 35 µm.
- **Ancho de pista (IPC-2221)**: I = k · ΔT^0,44 · A^0,725 (A en mil², k = 0,048 externa / 0,024 interna). Para 1 oz, capa externa, ΔT = 10 °C: 0,5 A ≈ 0,12 mm · 1 A ≈ 0,30 mm · 2 A ≈ 0,78 mm · 3 A ≈ 1,37 mm · 5 A ≈ 2,8 mm. (Pistas internas: ~2,6× más anchas.)
- Plano de tierra continuo; retornos cortos; separar tierra analógica/digital solo cuando haya criterio (preferir un plano único bien particionado).
- Condensador de desacople de 100 nF lo más cerca posible de cada pin de alimentación + bulk de 10 µF.
- Separación por tensión: consultar IPC-2221 (≥ 2,5–3 mm para 120/240 V de red en externas; mayor en zonas de seguridad).
- Fabricantes económicos: JLCPCB, PCBWay, OSHPark, Aisler; componentes: LCSC, Digi-Key, Mouser, Octopart (buscador), SnapMagic/Ultra Librarian (símbolos y footprints).

### 5.3 Protocolos de comunicación digital (bajo nivel)

<!-- desc: UART, I²C, SPI, RS-485, CAN e I²S: líneas, velocidades, distancias y topologías. -->

| Protocolo | Líneas | Tipo | Velocidad típica | Distancia | Topología | Notas |
|---|---|---|---|---|---|---|
| **UART (TTL)** | TX, RX, GND | Asíncrono | 9600–115 200 baud (hasta Mbps) | < 1 m | Punto a punto | Formato 8N1; niveles 3,3 V o 5 V; TX↔RX cruzados |
| **RS-232** | TX, RX (+ control) | Asíncrono | ≤ 115 200 baud | ~15 m | Punto a punto | ±3 a ±15 V, lógica invertida; MAX232/MAX3232 |
| **RS-485** | A/B (D+/D−) diferencial | Asíncrono, half/full duplex | Hasta 10 Mbps (corto) / 100 kbps a 1200 m | **1200 m** | Multipunto (32 cargas unitarias) | Terminación 120 Ω en ambos extremos; base de DMX512 y Modbus RTU |
| **I²C** | SDA, SCL (+ pull-ups) | Síncrono, half duplex | 100 kHz (Standard), 400 kHz (Fast), 1 MHz (Fast+), 3,4 MHz (HS) | < 1 m | Bus multi-dispositivo | Direcciones de 7 bit (≈ 112 utilizables) o 10 bit; pull-ups típicos 4,7 kΩ (100 kHz), 2,2 kΩ (400 kHz); escáner I²C para encontrar direcciones |
| **SPI** | SCLK, MOSI (COPI/SDO), MISO (CIPO/SDI), CS/SS | Síncrono, full duplex | 1–80+ MHz | < 30 cm | Maestro + varios esclavos (un CS por esclavo) | Modos 0–3 (CPOL/CPHA); usado por W5500, SD, displays, flash |
| **I²S** | BCLK (SCK), LRCLK/WS, SD (DATA), (MCLK) | Síncrono para audio | BCLK = fs × bits × canales (48 kHz × 32 × 2 = 3,072 MHz); MCLK típ. 256·fs | Corto | Punto a punto | Codecs/DAC/ADC (PCM5102A, PCM1808, WM8731, SGTL5000); variantes TDM para multicanal |
| **CAN / CAN FD** | CANH, CANL | Diferencial, multimaestro | CAN clásico 1 Mbps; CAN FD datos hasta 5–8 Mbps | 40 m a 1 Mbps; km a baja velocidad | Bus | 120 Ω en ambos extremos; automotriz/industrial; transceptor (TJA1050, SN65HVD230) |
| **1-Wire** | DQ + GND (alimentación parásita posible) | Asíncrono | 16 kbps (overdrive 142 kbps) | Decenas de m | Bus | Sensores DS18B20, ID únicos de 64 bit |
| **PWM** | 1 línea | Modulación de ancho de pulso | Frecuencia y duty variables | — | — | Servos (50 Hz, 1–2 ms), LEDs, motores, audio clase D |
| **SWD** | SWDIO, SWCLK (+ GND, VTref) | Depuración ARM | MHz | Corto | — | ST-Link, J-Link, CMSIS-DAP, Raspberry Pi Debug Probe |
| **JTAG** | TCK, TMS, TDI, TDO (+ TRST) | Depuración / boundary scan | MHz | Corto | Cadena | ESP32 (JTAG integrado vía USB en S3/C3/C6) |
| **MIDI** | UART 31 250 baud optoacoplado | Asíncrono | 31,25 kbps | 15 m | Punto a punto (THRU) | Ver 1.11.6 |
| **USB** | D+/D− (+ SuperSpeed) | Diferencial | Ver 5.4 | 5 m (2.0) | Estrella con hubs | — |
| **Ethernet para MCUs** | SPI (W5500, ENC28J60) o RMII (LAN8720) | — | 10/100 Mbps | 100 m | — | Dos arquitecturas: MCU → SPI → W5500 (MAC, PHY y pila TCP/IP por hardware, 8 sockets) o MCU con MAC Ethernet propia → RMII → PHY externo (LAN8720). ENC28J60 integra MAC y PHY sin pila TCP/IP |
| **Modbus RTU / TCP** | RS-485 / Ethernet | Protocolo de aplicación | — | — | Maestro-esclavo | Industrial |

### 5.4 Buses de periféricos, almacenamiento y conectividad

<!-- desc: USB, Thunderbolt, buses internos, almacenamiento e interfaces inalámbricas. -->

#### 5.4.1 USB

| Nombre comercial / técnico | Velocidad | Conector | Notas |
|---|---|---|---|
| USB 1.1 Low/Full Speed | 1,5 / 12 Mbps | A/B | Teclados, MIDI |
| **USB 2.0 High Speed** | 480 Mbps | A, B, Mini, Micro, C | La mayoría de interfaces de audio |
| **USB 3.2 Gen 1** ("USB 5Gbps", antes USB 3.0) | 5 Gbps | A (azul), B, Micro-B SS, C | — |
| **USB 3.2 Gen 2** ("USB 10Gbps") | 10 Gbps | A, C | — |
| **USB 3.2 Gen 2×2** ("USB 20Gbps") | 20 Gbps | Solo C | Poco soporte en Mac |
| **USB4 v1** ("USB 40Gbps") | 20/40 Gbps | C | Túnel PCIe y DisplayPort; base de TB4 |
| **USB4 v2** ("USB 80Gbps") | 80 Gbps (hasta 120 asimétrico) | C | Base de TB5 |

**Energía USB**:
- USB 2.0: 5 V / 500 mA · USB 3.x: 900 mA · BC 1.2: 1,5 A · **Type-C Current**: 5 V a 1,5 A o 3 A (anunciado por resistencias en CC).
- **USB Power Delivery (PD)**: SPR (rango estándar) hasta **100 W** (5/9/15/20 V; 20 V × 5 A requiere cable con **E-Marker** de 5 A). **PD 3.1 EPR** (rango extendido): 28/36/48 V hasta **240 W** (48 V × 5 A, cable EPR certificado).
- **PPS** (Programmable Power Supply): 3,3–21 V en pasos de 20 mV (carga rápida de teléfonos).
- **DIY con USB-C**: un dispositivo que solo quiera 5 V necesita **resistencias de 5,1 kΩ de CC1 y CC2 a GND**; sin ellas, los cargadores C-a-C no entregan energía (error muy común en placas baratas).
- **Cables**: "solo carga" (sin pares de datos), USB 2.0 (480 Mbps, aunque soporte 60/240 W), full-featured (10/20/40/80 Gbps), activos/pasivos. Etiqueta de USB-IF: velocidad + potencia.

**Pinout USB-C (resumen)**: A1/B1/A12/B12 GND · A4/B4/A9/B9 VBUS · A5 CC1 / B5 CC2 · A6/A7 D+/D− (y B6/B7 reversos) · A2/A3, B10/B11 TX/RX SuperSpeed · A8/B8 SBU1/SBU2.

#### 5.4.2 Thunderbolt

| Versión | Velocidad | Conector | Detalles |
|---|---|---|---|
| TB1 | 10 Gbps | Mini DisplayPort | Legado |
| TB2 | 20 Gbps | Mini DisplayPort | Legado |
| **TB3** | 40 Gbps | USB-C | PCIe (mín. 16 Gbps garantizados), 1–2 pantallas 4K |
| **TB4** | 40 Gbps | USB-C | Requisitos mínimos: PCIe 32 Gbps, 2 × 4K o 1 × 8K, carga ≥ 15 W de bus, hubs de 4 puertos, cable pasivo universal de 2 m |
| **TB5** | 80 Gbps bidireccional / 120 Gbps (Bandwidth Boost) | USB-C | PCIe 64 Gbps, hasta 3 pantallas 4K@144, carga hasta 240 W, base USB4 v2 |

#### 5.4.3 Buses internos y almacenamiento

| Bus | Velocidad por carril | Notas |
|---|---|---|
| PCIe 3.0 | 8 GT/s ≈ 0,985 GB/s | x4 ≈ 3,9 GB/s (NVMe Gen3 ≈ 3,5 GB/s real) |
| PCIe 4.0 | 16 GT/s ≈ 1,97 GB/s | NVMe Gen4 ≈ 7 GB/s |
| PCIe 5.0 | 32 GT/s ≈ 3,94 GB/s | NVMe Gen5 ≈ 12–14 GB/s |
| PCIe 6.0 | 64 GT/s (PAM4, FLIT) ≈ 7,56 GB/s | Servidores |
| PCIe 7.0 | 128 GT/s | Especificación publicada en 2025 |
| **SATA III** | 6 Gbps (≈ 550 MB/s reales) | SSD 2,5" y M.2 SATA |
| **NVMe** | Protocolo sobre PCIe | Baja latencia, colas paralelas |

**M.2**: llave **B** (SATA o PCIe ×2), llave **M** (PCIe ×4 o SATA), **B+M** (encaja en ambas ranuras; casi siempre SATA o PCIe ×2), llave **E** (Wi-Fi/BT). Tamaños 2230, 2242, 2260, **2280** (estándar), 22110 (ancho 22 mm × largo en mm).

**Sistemas de archivos**: **APFS** (macOS) · **HFS+** (Mac antiguo) · **NTFS** (Windows; Mac lee pero no escribe de forma nativa) · **exFAT** (multiplataforma, sin límite práctico de 4 GB; ideal para discos de intercambio Mac/Win) · **FAT32** (límite 4 GB por archivo; consolas/cámaras antiguas) · **ext4** (Linux).

#### 5.4.4 Inalámbricos

| Tecnología | Banda | Velocidad / alcance | Notas |
|---|---|---|---|
| **Wi-Fi 4** (802.11n) | 2,4 / 5 GHz | Hasta 600 Mbps | — |
| **Wi-Fi 5** (802.11ac) | 5 GHz | Hasta ~3,5 Gbps teóricos | MU-MIMO descendente |
| **Wi-Fi 6** (802.11ax) | 2,4 / 5 GHz | Hasta 9,6 Gbps teóricos | OFDMA, TWT, mejor en ambientes densos |
| **Wi-Fi 6E** | + 6 GHz | Igual a 6 | Canales limpios (si la regulación local lo permite) |
| **Wi-Fi 7** (802.11be) | 2,4/5/6 GHz | Hasta ~46 Gbps teóricos | Canales de 320 MHz, 4096-QAM, **MLO** (multi-link) |
| **Wi-Fi 8** (802.11bn, UHR) | — | En desarrollo | Enfoque en confiabilidad y latencia |
| 2,4 GHz | — | — | Canales sin solapamiento: **1, 6, 11** (20 MHz) |
| **Bluetooth Classic (BR/EDR)** | 2,4 GHz | 1–3 Mbps | Audio A2DP, HFP, AVRCP |
| **Bluetooth Low Energy (BLE)** | 2,4 GHz | 1–2 Mbps (Coded PHY largo alcance) | GATT (servicios/características); BLE-MIDI |
| **LE Audio** (desde BT 5.2) | 2,4 GHz | — | Códec **LC3**, **Auracast** (difusión a muchos oyentes), audífonos |
| **Versiones Bluetooth** | — | — | 4.0 (BLE, 2010) · 5.0 (2M PHY, Coded PHY) · 5.1 (direccionamiento AoA/AoD) · 5.2 (isócrono/LE Audio) · 5.3 · 5.4 (PAwR) · **6.0** (Channel Sounding, medición de distancia, 2024) · **6.1** (may-2025) · **6.2** (nov-2025, intervalos de conexión de 375 µs) · 6.3 (adoptada) |
| **Códecs de audio BT** | — | — | **SBC** (≤ 328 kbps, obligatorio) · **AAC** (~256 kbps, Apple) · **aptX** (352–384 kbps) · **aptX HD** (576 kbps, 24 bit) · **aptX Adaptive** (279–420 kbps; modo lossless en Snapdragon Sound) · **LDAC** (330/660/990 kbps, Sony) · **LC3/LC3plus** (LE Audio). Latencia típica 100–300 ms: **no apto para monitoreo en vivo** |
| **ESP-NOW** | 2,4 GHz | Sin conexión, ~1 Mbps, 250 bytes por paquete (v1; v2 hasta ~1470) | Comunicación directa entre ESP32/ESP8266 sin router |
| **LoRa / LoRaWAN** | Sub-GHz (Américas 915 MHz; verificar plan regional) | 0,3–50 kbps, km de alcance | Telemetría de muy bajo consumo |
| **Zigbee** | 2,4 GHz (802.15.4) | 250 kbps, malla | Domótica |
| **Thread / Matter** | 802.15.4 (Thread) + IP | Malla IPv6 | Matter = capa de aplicación sobre Thread/Wi-Fi/Ethernet (Apple, Google, Amazon) |
| **NFC** | 13,56 MHz | ~4 cm | Pagos, tags NTAG |
| **RFID** | LF 125 kHz · HF 13,56 MHz · UHF 860–960 MHz | cm a m | Control de acceso, inventario |
| **DMX inalámbrico** | 2,4 GHz (W-DMX de Wireless Solution, LumenRadio CRMX, marcas genéricas) | Cientos de m (pro) | CRMX/W-DMX = profesional; genéricos de bajo costo (p. ej. Donner/receptores chinos) funcionan en distancias cortas y con menos robustez |

### 5.5 Plataformas embebidas

<!-- desc: Familias ESP32, Arduino, Raspberry Pi y otras plataformas, con sus capacidades. -->

| Plataforma | Núcleo / reloj | Conectividad | Fortalezas | Cuidados |
|---|---|---|---|---|
| **ESP32 (clásico)** | 2× Xtensa LX6 @ 240 MHz | Wi-Fi 4, BT Classic + BLE, Ethernet MAC (RMII) | Barato, enorme comunidad, I²S, DAC 8 bit | GPIO34–39 solo entrada; ADC2 no usable con Wi-Fi activo; pines de arranque (strapping) GPIO0, 2, 5, 12, 15 |
| **ESP32-S2** | 1× LX7 | Wi-Fi, USB OTG | USB nativo | Sin Bluetooth |
| **ESP32-S3** | 2× LX7 @ 240 MHz + instrucciones vectoriales (IA) | Wi-Fi 4, BLE 5 (sin Classic), **USB OTG nativo (GPIO19/20)** | Ideal para audio/IA ligera, HID/MIDI USB | En módulos con **PSRAM octal (N8R8, N16R8)** los GPIO35–37 están ocupados; pines de arranque GPIO0, 3, 45, 46 |
| **ESP32-C3** | 1× RISC-V @ 160 MHz | Wi-Fi 4, BLE 5 | Bajo costo, USB-JTAG integrado | Menos GPIO |
| **ESP32-C6** | RISC-V @ 160 MHz | **Wi-Fi 6**, BLE 5, **802.15.4 (Thread/Zigbee)** | Matter | — |
| **ESP32-C5** | RISC-V | **Wi-Fi 6 doble banda (2,4 + 5 GHz)**, BLE, 802.15.4 | 5 GHz | Nuevo |
| **ESP32-H2** | RISC-V | BLE + 802.15.4 (sin Wi-Fi) | Nodos Thread/Zigbee | — |
| **ESP32-P4** | 2× RISC-V @ 400 MHz | Sin radio (se combina con C6) | MIPI-CSI/DSI, multimedia | — |
| **STM32** (F0/F1/F4/G4/H7…) | ARM Cortex-M0 a M7 (hasta 480+ MHz) | Según familia | Industrial, DSP (F4/H7 con FPU), STM32CubeIDE | Curva de aprendizaje mayor |
| **RP2040** (Raspberry Pi) | 2× Cortex-M0+ @ 133 MHz (validado a 200 MHz) | — (Pico W con Wi-Fi/BT) | **PIO** (máquinas de estado programables para protocolos personalizados: DMX, WS2812, I²S) | Sin FPU |
| **RP2350** (Pico 2) | 2× Cortex-M33 (FPU, DSP) o 2× RISC-V Hazard3 @ 150 MHz | Pico 2 W con Wi-Fi/BT | PIO mejorado, seguridad | — |
| **Arduino Uno R3** | ATmega328P @ 16 MHz, 5 V | — | Didáctico, robusto (5 V) | 2 KB RAM |
| **Arduino Uno R4 (Minima/WiFi)** | Renesas RA4M1 (Cortex-M4) @ 48 MHz | WiFi con ESP32-S3 | Compatible con shields | — |
| **Arduino Mega / Nano / Nano ESP32** | Varios | — | — | — |
| **Teensy 4.0 / 4.1** | NXP i.MX RT1062 Cortex-M7 @ 600 MHz | USB (audio/MIDI nativos), Ethernet (4.1) | **Teensy Audio Library** + Audio Shield (SGTL5000): excelente para DSP de audio | — |
| **Daisy Seed** (Electrosmith) | STM32H750 @ 480 MHz | — | Códec de audio 24 bit/96 kHz integrado; Arduino, C++, Pure Data (vía plugdata/Heavy), Max gen~ | Plataforma para pedales y sintes |
| **Bela** | BeagleBone + cape de audio | — | Latencia de audio de ~1 ms, Pure Data/SuperCollider/C++ | — |
| **Raspberry Pi 5 / 500 / Zero 2 W** | Pi 5: 4× Cortex-A76 @ 2,4 GHz | Wi-Fi 5, BT 5, Gigabit, PCIe 2.0 ×1 | Linux completo (SBC); servidores QLC+, Node-RED, OSC bridges | Tiempos no deterministas (no es MCU) |

**Entornos de desarrollo**: Arduino IDE 2 · **PlatformIO** (VS Code) · **ESP-IDF** (oficial Espressif, FreeRTOS) · STM32CubeIDE · Raspberry Pi Pico SDK · **MicroPython / CircuitPython** · Rust embebido (esp-hal, embassy) · Zephyr RTOS.

### 5.6 Componentes y conceptos clave

<!-- desc: Resistencias, condensadores, inductores, diodos, transistores y reguladores, con criterios de selección. -->

| Componente | Claves |
|---|---|
| **Resistencias** | Código de colores (negro 0, café 1, rojo 2, naranja 3, amarillo 4, verde 5, azul 6, violeta 7, gris 8, blanco 9; oro ±5 % / ×0,1, plata ±10 % / ×0,01). SMD: 3 dígitos (103 = 10 kΩ), 4 dígitos (1002 = 10 kΩ), **EIA-96** (01C = 10 kΩ). Series E12/E24/E96. Potencia: tamaños 0402 (1/16 W), 0603 (1/10 W), 0805 (1/8 W), 1206 (1/4 W) |
| **Capacitores** | Código 104 = 10 × 10⁴ pF = 100 nF. **Cerámicos** (C0G/NP0 estables para audio y filtros; X7R/X5R pierden capacidad con tensión DC), **electrolíticos** (polarizados, bulk), **tantalio** (cuidado con sobretensión), **película** (polipropileno/poliéster, ideales en señal de audio y crossovers), supercondensadores |
| **Inductores** | Núcleo de aire (crossovers, sin saturación), ferrita (fuentes conmutadas; vigilar corriente de saturación) |
| **Diodos** | Rectificador (1N4007), **Schottky** (baja caída ~0,3 V, rápida: 1N5819, SS34), **Zener** (referencia de tensión), **TVS** (protección contra transitorios/ESD), LED (Vf: rojo ~2 V, azul/blanco ~3 V) |
| **Resistencia para LED** | R = (Vs − Vf) / I. Ej.: 5 V, LED rojo 2 V, 10 mA → 300 Ω (usar 330 Ω) |
| **BJT vs MOSFET** | BJT controlado por corriente (2N3904/2N2222 NPN, 2N3906 PNP). **MOSFET** controlado por tensión: **canal N** en lado bajo (low-side), **canal P** en lado alto. Para 3,3 V usar MOSFET de **nivel lógico** con Rds(on) especificada a Vgs = 2,5–4,5 V (AO3400, IRLZ44N, IRLML6344); resistencia de gate (100 Ω) + pull-down (10–100 kΩ). **Diodo flyback** en cargas inductivas (relés, motores) |
| **Reguladores** | **Lineales/LDO** (AMS1117, MCP1700, LM7805): simples y silenciosos, disipan (Vin − Vout) × I como calor. **Conmutados**: **Buck** (reductor, ej. MP1584, LM2596), **Boost** (elevador, MT3608), Buck-Boost; eficiencia 85–95 % pero introducen ruido de conmutación (filtrar con LC en audio) |
| **Optoacopladores** | Aislamiento galvánico (6N137 rápido, PC817); obligatorio en entrada MIDI (6N138/H11L1) |
| **Op-amps** | Ganancia inversora = −Rf/Rin · no inversora = 1 + Rf/Rg · seguidor (buffer) = 1. Parámetros: GBW, slew rate, ruido (nV/√Hz), rail-to-rail. Audio: **NE5532**, **TL072** (JFET, alta impedancia), **OPA2134**, **OPA1612/OPA1656**, **LM4562** |
| **Audio profesional (ICs)** | Preamplificadores de micrófono: **THAT1510/1512**, INA1620 · Receptores de línea balanceada: THAT1240/1246, INA134/2134 · Drivers balanceados: **THAT1646 (OutSmarts)**, DRV134 · VCAs: THAT2180/2181 · Conversores: PCM1808 (ADC), PCM5102A (DAC), PCM3060 (códec), WM8731, SGTL5000, CS4272 |
| **Timer 555** | **Astable**: f = 1,44 / ((R1 + 2·R2)·C); duty = (R1 + R2)/(R1 + 2·R2) · **Monostable**: t = 1,1·R·C |
| **Filtros RC** | fc = 1/(2π·R·C) · τ = R·C (63 % en 1τ, ~99 % en 5τ) |
| **Reactancias** | Xc = 1/(2π·f·C) · XL = 2π·f·L · Resonancia LC: f0 = 1/(2π·√(L·C)) · Q = f0/BW |
| **Divisor de tensión** | Vout = Vin · R2/(R1 + R2) (ej. 5 V → 3,3 V con 1 kΩ/2 kΩ) |
| **Impedancia AC** | Z = √(R² + (XL − Xc)²); fasores; potencia activa/reactiva/aparente |
| **Niveles lógicos** | 3,3 V vs 5 V: el ESP32 **no es tolerante a 5 V**. Usar divisores, conversores bidireccionales (BSS138/TXS0108) o buffers (74AHCT125 para 3,3→5 V) |

### 5.7 Audio serial: I²S, TDM y PDM

<!-- desc: Señales, tramas y relojes de I²S, TDM y PDM, cálculo del reloj de bits y por qué un micrófono PDM no entrega PCM directamente. -->

#### 5.7.1 Comparación

| Interfaz | Líneas | Qué transporta | Reloj de bits (BCLK) | Uso típico |
|---|---|---|---|---|
| I²S | BCLK, LRCLK (WS), SD (datos) y a veces MCLK | 2 canales PCM por trama (izquierdo y derecho) | \(f_s \times 2 \times\) bits por ranura | Códecs, DAC y ADC de audio, ESP32, Raspberry Pi |
| TDM | BCLK, FSYNC (pulso de trama), datos | Varias ranuras (4, 8, 16) de PCM en la misma línea | \(f_s \times\) ranuras \(\times\) bits por ranura | Convertidores multicanal, DSP, arreglos de micrófonos |
| PDM | CLK y DATA | Flujo de 1 bit a alta frecuencia (modulación delta-sigma), no PCM | 1–3,2 MHz típicos | Micrófonos MEMS digitales |

#### 5.7.2 Trama y reloj

En I²S, **LRCLK** cambia de estado en cada mitad de trama (izquierda y derecha) a la frecuencia de muestreo, y el dato se lee en un flanco de **BCLK**, con el bit más significativo un ciclo después del cambio de LRCLK. Otras variantes alinean el dato a la izquierda o a la derecha de la ranura: el modo debe coincidir en emisor y receptor.

Ejemplo TDM: 8 ranuras de 32 bits a 48 kHz dan \(48\,000 \times 8 \times 32 = 12{,}288\ \text{MHz}\) de BCLK. Si el convertidor solo usa 24 bits útiles, la ranura sigue midiendo 32: el reloj lo fijan las ranuras físicas, no los bits útiles. Documentar flanco de captura, alineación del dato y formato que espera cada convertidor. Fórmula en [Control, redes y fabricación](#ref:13.20).

**MCLK** (reloj maestro) suele ser 256 o 512 veces \(f_s\) (12,288 MHz a 48 kHz) y alimenta los moduladores del convertidor; no todos los chips lo necesitan.

#### 5.7.3 Por qué PDM no es PCM

Un micrófono PDM entrega un bit por ciclo de reloj: la densidad de unos representa la amplitud. Para obtener muestras PCM hay que **filtrar y diezmar** (filtro pasa-bajos y reducción de frecuencia, por ejemplo de 3,072 MHz a 48 kHz con factor 64). Algunos microcontroladores (ESP32, nRF52, STM32 con DFSDM) lo hacen por hardware; si no, se requiere un códec o un filtro en software. Por eso un micrófono PDM conectado a la entrada de datos I²S no produce audio utilizable.

Referencia: [Analog Devices, interfaz de micrófonos PDM](https://www.analog.com/en/resources/faqs/faq_can_digital_microphone_pdm_output_be_interface.html).

### 5.8 Instrumentación y medición de circuitos

<!-- desc: Qué mide el multímetro, el osciloscopio y el analizador lógico; métricas de convertidores (THD+N, SINAD, ENOB) y cómo leer una hoja de datos. -->

#### 5.8.1 Instrumentos

| Instrumento | Qué entrega | Cuándo usarlo | Error frecuente |
|---|---|---|---|
| Multímetro | Valores en reposo o promedio: tensión DC y AC (RMS), corriente, resistencia, continuidad | Alimentaciones, continuidad de cables, resistencias | Medir AC no senoidal con un equipo que no es *true RMS*; medir corriente con las puntas en el borne de tensión |
| Osciloscopio | Tensión en el tiempo: forma de onda, amplitud, frecuencia, flancos, ruido | Señales analógicas, rizado de fuentes, tiempos de flancos, buses lentos | Sonda en 1× con ancho de banda bajo; pinza de tierra larga que agrega oscilaciones; tierra del osciloscopio a un punto que no es tierra |
| Analizador lógico | Estados digitales (0 y 1) de muchas líneas y su decodificación (I²C, SPI, UART, I²S) | Depurar protocolos y temporización entre señales | Frecuencia de muestreo menor a 4–10 veces la del bus; umbral lógico incorrecto (1,8, 3,3 o 5 V) |
| Analizador de audio o interfaz con software | Respuesta en frecuencia, THD+N, ruido, diafonía | Preamplificadores, convertidores, amplificadores | Medir sin carga correcta o sin filtro de banda (20 Hz–20 kHz) declarado |

#### 5.8.2 Métricas de convertidores y amplificadores

THD+N
:   Energía de armónicos más ruido respecto a la señal, en % o dB. Siempre con frecuencia, nivel y ancho de banda de medición.

SINAD
:   Relación entre la señal y todo lo demás (ruido y distorsión), en dB. Medidos en la misma banda, equivale a THD+N en dB con el signo cambiado.

ENOB (bits efectivos)
:   Resolución real de un convertidor deducida de su SINAD: \(ENOB \approx (SINAD - 1{,}76)/6{,}02\). Un ADC de 24 bits con 110 dB de SINAD rinde unos 18 bits efectivos.

Rango dinámico
:   Diferencia entre el máximo sin recorte y el ruido, medida con una señal a −60 dBFS para que la distorsión no cuente.

Diafonía (crosstalk)
:   Señal de un canal que aparece en otro, en dB por debajo del nivel original.

Referencia: [Analog Devices MT-003](https://www.analog.com/media/en/training-seminars/tutorials/MT-003.pdf).

#### 5.8.3 Cómo leer una hoja de datos

- **Máximos absolutos**: valores que no se deben superar nunca, ni siquiera un instante. No son condiciones de trabajo.
- **Condiciones de operación recomendadas**: el rango donde el fabricante garantiza el comportamiento.
- **Características eléctricas**: valores típicos y garantizados (mín. y máx.) bajo condiciones de ensayo concretas; comparar dos chips solo con las mismas condiciones.
- **Curvas típicas**: orientan, no garantizan.
- **Notas de aplicación y layout recomendado**: desacople, plano de tierra y ubicación de componentes críticos.

#### 5.8.4 Alimentación y retorno

Desacople
:   Condensadores cerca de cada pin de alimentación (100 nF cerámico más uno mayor por rail) que entregan corriente rápida y filtran ruido.

Dominios aislados
:   Separar alimentación y tierra analógica y digital o aislar etapas (optoacopladores, aisladores digitales, convertidores aislados) cuando hay grandes corrientes o equipos lejanos, como en un nodo DMX.

Caída en reguladores
:   Un regulador lineal disipa \((V_{in} - V_{out}) \times I\). De 12 V a 3,3 V con 300 mA son unos 2,6 W de calor: conviene un regulador conmutado.

Consumo por estado
:   Medir el consumo en reposo, en funcionamiento y en picos (Wi-Fi al transmitir) para dimensionar la fuente y la batería.

---
## 6. CAD, PLANOS TÉCNICOS, MODELADO 3D Y FABRICACIÓN DIGITAL

### 6.1 CAD 2D, planos técnicos y BIM

<!-- desc: AutoCAD, Vectorworks, LibreCAD, BIM y otras herramientas de planos técnicos. -->

| Nombre | SO | Licencia | Uso | Notas |
|---|---|---|---|---|
| **AutoCAD** (y AutoCAD LT) | Mac, Win, Web | Sub | Planos 2D/3D | Estándar; formato DWG nativo |
| **BricsCAD** | Mac, Win, Lin | Pago / Sub | Alternativa a AutoCAD | DWG nativo, licencia perpetua |
| **DraftSight** (Dassault) | Mac, Win | Sub | 2D tipo AutoCAD | — |
| **Vectorworks** (Architect / **Spotlight** / Landmark) | Mac, Win | Sub | Arquitectura y **diseño de espectáculos** (Spotlight: luminarias, truss, rigging, paperwork de iluminación) | Muy usado en eventos; exporta a Vision/Capture/MA3 |
| **LibreCAD** | Mac, Win, Lin | OSS | 2D | Ligero, DXF |
| **QCAD** | Mac, Win, Lin | OSS (Pro de pago) | 2D | DWG en versión Pro |
| **nanoCAD** | Win | Freemium | 2D | — |
| **Autodesk Revit** | Win | Sub | BIM (modelado de información de construcción) | Estándar BIM |
| **Graphisoft ArchiCAD** | Mac, Win | Sub | BIM | Muy usado en arquitectura |
| **FreeCAD BIM** | Mac, Win, Lin | OSS | BIM libre | Módulo BIM/IFC |
| **SketchUp** | Mac, Win, Web | Sub (Web gratis) | Modelado arquitectónico rápido | Ver 6.3 |

**Normas de dibujo técnico**: ISO 128 (líneas y representaciones), ISO 5455 (escalas), proyección **ISO-E** (primer diedro, Europa/Latinoamérica) vs **ISO-A** (tercer diedro, EE. UU.); en Colombia, las NTC de dibujo técnico de ICONTEC (adopciones de ISO 128 y relacionadas). Escalas comunes: 1:1, 1:2, 1:5, 1:10, 1:20, 1:50 (planta de escenario), 1:100 (planta de edificio), 1:200.

**Plano de evento típico**: planta (escenario, FOH, torres de delay, distribución eléctrica), vista frontal (alturas de truss, pantallas, line arrays), corte lateral (ángulos de arreglos, líneas de visión), plano de rigging (puntos y cargas), plano de cableado (multicables, fibra, energía).

### 6.2 CAD paramétrico 3D (ingeniería, piezas, gabinetes, mecánica)

<!-- desc: Fusion, Onshape, FreeCAD, SolidWorks y el modelado paramétrico de piezas y gabinetes. -->

**Conceptos**: árbol de historial (features), **bocetos con restricciones** geométricas (coincidente, paralelo, tangente) y dimensionales, **parámetros/variables** (tablas de diseño, configuraciones), ensamblajes con uniones (joints/mates), **tolerancias y ajustes** (ISO 286: H7/g6 ajuste deslizante, H7/p6 apriete), chapa metálica (factor K), planos 2D derivados.

| Nombre | SO | Licencia | Fortalezas | Debilidades |
|---|---|---|---|---|
| **Autodesk Fusion** | Mac, Win | Sub · **uso personal gratis** (limitado en documentos editables y funciones) | CAD + CAM + simulación + electrónica en uno, nube | Dependencia de la nube |
| **SolidWorks** | Win | Pago/Sub (Makers barato) | Estándar industrial de piezas y ensamblajes | Solo Windows |
| **Autodesk Inventor** | Win | Sub | Industrial | Solo Windows |
| **Onshape** | **Web**, iOS, And | Sub · plan gratuito (documentos públicos) | 100 % navegador, colaboración en tiempo real, control de versiones tipo Git | Plan gratis = proyectos públicos |
| **Shapr3D** | Mac, iPad, Win | Freemium | Modelado con lápiz en iPad, motor Parasolid | — |
| **Rhino 3D + Grasshopper** | Mac, Win | Pago perpetuo | NURBS de forma libre + diseño algorítmico (Grasshopper) | No paramétrico por historial (salvo Grasshopper) |
| **Plasticity** | Mac, Win, Lin | Pago económico | Modelado NURBS rápido para artistas | — |
| **FreeCAD** | Mac, Win, Lin | OSS | Paramétrico completo (Part Design, Sketcher, Assembly, FEM, CAM, TechDraw); versión 1.0 (2024) corrigió el problema de "nombres topológicos" | Curva de aprendizaje |
| **OpenSCAD** | Mac, Win, Lin | OSS | Modelado 3D por código (CSG); ideal para piezas paramétricas imprimibles | Sin interacción gráfica directa |
| **CadQuery / build123d** | Python | OSS | CAD por código en Python | — |
| **SolveSpace** | Mac, Win, Lin | OSS | Paramétrico ligero con restricciones | Básico |
| **Tinkercad** | Web | Gratis | Iniciación, educativo | Básico |

### 6.3 Modelado 3D no paramétrico (mallas, render, escultura)

<!-- desc: Blender, SketchUp, Cinema 4D y otros programas de modelado por mallas y render. -->

| Nombre | SO | Licencia | Uso |
|---|---|---|---|
| **Blender** | Mac, Win, Lin | OSS | Modelado, animación, rig, render **Cycles** (trazado de rayos) y **EEVEE** (tiempo real), escultura, geometry nodes, VFX, edición de video |
| **SketchUp** | Mac, Win, Web | Sub (Web gratis) | Arquitectura, interiores, escenarios |
| **Cinema 4D** (Maxon) | Mac, Win | Sub | Motion graphics 3D (MoGraph), integración After Effects |
| **Autodesk Maya** | Mac, Win, Lin | Sub | Animación de personajes, cine/VFX |
| **3ds Max** | Win | Sub | Visualización arquitectónica, juegos |
| **ZBrush** (Maxon) | Mac, Win, iPad | Sub | Escultura digital de alto detalle |
| **Nomad Sculpt** | iOS, And | Pago | Escultura en tableta |
| **Unreal Engine / Unity** | Mac, Win, Lin | Gratis con condiciones | Tiempo real, producción virtual (con pantallas LED), visualización de escenarios |
| **Spline** | Web | Freemium | 3D interactivo para web |
| **SculptGL** | Web | Gratis | Escultura básica en navegador |
| **Meshmixer / MeshLab** | Win, Mac / OSS | Gratis | Reparación y edición de mallas |
| **Photogrammetry** (RealityScan, Polycam, Meshroom) | Varios | Freemium / OSS | Escanear objetos a 3D |

### 6.4 Slicers, impresión 3D, CAM, CNC y corte láser

<!-- desc: Slicers, materiales de impresión 3D, CAM, corte láser, CNC y G-code básico. -->

#### 6.4.1 Slicers

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **OrcaSlicer** | Mac, Win, Lin | OSS | Fork de Bambu Studio/PrusaSlicer; calibraciones integradas; multimarca |
| **PrusaSlicer** | Mac, Win, Lin | OSS | Muy refinado; soportes orgánicos |
| **Bambu Studio** | Mac, Win, Lin | OSS | Para impresoras Bambu Lab |
| **UltiMaker Cura** | Mac, Win, Lin | OSS | Muy popular, plugins |
| **Creality Print** | Mac, Win | Gratis | Impresoras Creality |
| **Chitubox / Lychee Slicer** | Mac, Win, Lin | Freemium | Resina (MSLA) |

#### 6.4.2 Materiales FDM (valores orientativos; seguir la ficha del fabricante)

| Material | Boquilla (°C) | Cama (°C) | Características |
|---|---|---|---|
| **PLA** | 190–220 | 50–60 | Fácil, rígido; se deforma ~55–60 °C (no dejar en carro al sol) |
| **PETG** | 230–250 | 70–85 | Resistente, algo flexible, buena resistencia química |
| **ABS** | 230–260 | 90–110 | Requiere cámara cerrada, emite vapores |
| **ASA** | 240–260 | 90–110 | Como ABS pero resistente a UV (exteriores) |
| **TPU** (95A) | 210–230 | 40–60 | Flexible (patas, protectores) |
| **Nylon (PA)** | 250–280 | 70–90 | Muy resistente, higroscópico (secar) |
| **PC** | 260–300 | 100–120 | Alta resistencia térmica |
| **Variantes CF/GF** | +10 °C | — | Requieren boquilla endurecida |

**Parámetros clave**: altura de capa (0,1–0,3 mm con boquilla de 0,4), paredes/perímetros, relleno (patrón y %), soportes, adhesión (brim/raft), retracción, velocidad, enfriamiento, **flow/extrusión** y calibración de **pressure advance/linear advance**. Orientación de la pieza según los esfuerzos (las capas son el punto débil).

#### 6.4.3 Corte láser y CNC

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **LightBurn** | Mac, Win, Lin | Pago | Estándar para láser (GRBL, Ruida, Galvo) |
| **LaserGRBL** | Win | OSS | Láseres de diodo con GRBL |
| **Fusion CAM** | Mac, Win | Sub / personal | CAM 2,5D/3D/5 ejes |
| **Easel** (Inventables) | Web | Freemium | CNC sencillo |
| **Carbide Create / Vectric VCarve / Aspire** | Mac, Win | Gratis/Pago | CNC de router |
| **Estlcam, CNCjs, Universal G-code Sender (UGS), bCNC** | Varios | Varios | Emisores de G-code |

**Tipos de láser**: **CO₂ (10,6 µm)**: madera, acrílico (corte limpio), cuero, papel, tela. **Diodo (~450 nm)**: madera, cuero, materiales oscuros; no corta acrílico transparente. **Fibra (1064 nm)**: grabado de metales.
**Seguridad**: **nunca cortar PVC/vinilo** (libera cloro/ácido clorhídrico), ni policarbonato (se quema), ni ABS (vapores); extracción de humos, gafas para la longitud de onda específica, nunca dejar el láser desatendido.

**CNC**: avance por diente (*chip load*) = avance (mm/min) / (RPM × número de filos). Fresas: up-cut (evacúa viruta), down-cut (acabado superior limpio), compresión (ambas caras limpias en tableros). Sujeción firme; pasadas de profundidad ≤ diámetro de la fresa en madera.

#### 6.4.4 G-code esencial

| Código | Función |
|---|---|
| G0 / G1 | Movimiento rápido / lineal con avance |
| G2 / G3 | Arco horario / antihorario |
| G20 / G21 | Pulgadas / milímetros |
| G28 | Ir a home |
| G90 / G91 | Coordenadas absolutas / relativas |
| G92 | Establecer posición actual |
| M3 / M4 / M5 | Husillo (o láser) encendido horario / antihorario / apagado |
| M82 / M83 | Extrusión absoluta / relativa |
| M104 / M109 | Temperatura de boquilla (sin esperar / esperando) |
| M140 / M190 | Temperatura de cama (sin esperar / esperando) |
| M106 / M107 | Ventilador encendido / apagado |
| M84 | Desactivar motores |

### 6.5 Formatos de archivo 2D, 3D y manufactura

<!-- desc: STEP, IGES, DXF, STL, 3MF, Gerber y demás formatos de intercambio y fabricación. -->

| Formato | Tipo | Notas |
|---|---|---|
| **STEP (.step/.stp)** | Sólido B-rep exacto (ISO 10303) | **Estándar universal de intercambio CAD**; AP203/AP214/AP242 |
| **IGES (.iges/.igs)** | Superficies/sólidos | Antiguo, aún usado |
| **Parasolid (.x_t/.x_b)** | Sólido (núcleo de SolidWorks, Onshape, Shapr3D) | Muy fiel entre programas basados en Parasolid |
| **ACIS (.sat)** | Sólido | Núcleo de AutoCAD/Spatial |
| **.F3D / .F3Z** | Fusion | Nativo |
| **.SLDPRT / .SLDASM / .SLDDRW** | SolidWorks | Pieza / ensamblaje / plano |
| **.3DM** | Rhino | NURBS |
| **.FCStd** | FreeCAD | ZIP con datos |
| **.DWG** | 2D/3D AutoCAD | Propietario (Autodesk); versiones por año |
| **.DXF** | Intercambio 2D | **Universal para CNC y láser** (exportar como polilíneas cerradas, en mm, versión R12/2000 para máxima compatibilidad) |
| **.SVG** | Vectorial web | También para láser/Cricut/vinilo |
| **.PDF vectorial** | Planos | Impresión de planos |
| **.STL** | Malla de triángulos | Sin unidades, sin color; "agua" (manifold) para imprimir |
| **.3MF** | Malla moderna | Unidades, color, materiales, múltiples objetos, configuración del slicer |
| **.OBJ (+ .MTL)** | Malla + materiales | Render, intercambio |
| **.FBX** | Malla + animación + rig | Autodesk; juegos/animación |
| **.glTF / .GLB** | Malla para tiempo real | "JPEG del 3D", web, PBR |
| **.USD / .USDZ** | Escenas (Pixar/Apple) | USDZ = AR en iOS; USD = pipelines de VFX |
| **.PLY** | Malla/nube de puntos | Escaneo 3D |
| **.IFC** | BIM abierto | Intercambio BIM |
| **.GCODE** | Instrucciones de máquina | Impresoras 3D, CNC, láser |
| **.bgcode** | G-code binario (Prusa) | Más compacto |
| **Gerber / Excellon / ODB++ / IPC-2581** | Fabricación de PCB | Ver 5.2 |

### 6.6 Tarimas, escenarios modulares y planos de evento

<!-- desc: Vistas que documenta un plano de evento, errores que cada una descubre, un ejercicio de tarima modular y herramientas para dibujarla. -->

#### 6.6.1 Vistas y archivos

| Vista o archivo | Qué documenta | Error que permite descubrir |
|---|---|---|
| Planta acotada | Ancho, profundidad, origen de coordenadas, módulos, artistas, escaleras, equipos y circulación | Un monitor invade una escalera, o dos proveedores usaron orígenes distintos |
| Elevación frontal | Alturas de piso, tarima, pantallas, escenografía y posición relativa del PA | Una pantalla queda oculta detrás de un músico o de la escenografía |
| Corte lateral | Línea de visión del público sentado o de pie y posición de pantallas y obstáculos | La primera fila pierde la franja inferior de los subtítulos |
| Despiece | Referencia y cantidad de módulos y accesorios, sistema y sustituciones pendientes | El modelo dibuja una pieza que el proveedor no tiene |
| Plano de conexiones | Recorridos, extremos, tipos de señal y puntos de conexión | La longitud prevista termina en el borde de la tarima y nunca llega al rack |
| Archivo de intercambio | Unidades, escala, capas, ejes, revisión y al menos una cota de control | Una importación en pulgadas se lee como milímetros |

#### 6.6.2 Ejercicio: tarima modular

Una superficie libre de 8 × 6 m tiene 48 m². Con módulos de 2 × 1 m, orientados con el lado de 2 m paralelo al frente, caben cuatro a lo ancho y seis en profundidad: **24 módulos de superficie**. Después se dibuja un riser sobre la planta y se representa también en elevación.

El inventario de patas, escaleras, barandas y uniones depende del sistema elegido. La división de áreas resuelve la geometría; la capacidad de carga y la aprobación del montaje requieren la documentación del fabricante y una revisión técnica propia. Referencias: [sistemas modulares Prolyte StageDex](https://www.prolyte.com/products/stagedex) y [ANSI E1.21 sobre estructuras temporales](https://tsp.esta.org/tsp/documents/docs/ANSI%20E1.21-2023.pdf).

#### 6.6.3 Herramientas

| Necesidad | Herramienta | Qué comprobar |
|---|---|---|
| Explorar una tarima plana o escalonada por módulos | [StageDeck 3D](https://stagedeck.com/en/build/) | Es el configurador de un fabricante: confirmar dimensiones y referencias contra el sistema realmente disponible |
| Modelar en 3D un recinto o un riser para estudiar | [SketchUp Free](https://help.sketchup.com/es/admin/sketchup-free) | Gratis solo para uso personal no comercial; medir cada componente importado de 3D Warehouse |
| Planta, elevación y documentación técnica | [Vectorworks Spotlight](https://app-help.vectorworks.net/2026/eng/VW2026_Guide/EventDesign1/Designing_events.htm) | Un solo modelo genera todas las vistas; herramientas de plataformas y geometrías a medida |
| Documentar sistemas de suspensión | [Braceworks](https://app-help.vectorworks.net/2026/spa/VW2026_Guide/Braceworks/Concept_Braceworks_structural_analysis.htm) | Analiza lo modelado dentro de su alcance; el resultado depende de los datos del fabricante y las condiciones reales |
| Distribución de salón, mesas y público | [Cvent Event Diagramming](https://www.socialtables.com/product/floor-plan-app/) | El plano operativo debe distinguir accesos, producción y circulación |
| Previsualizar luces y escenografía | [Capture](https://www.capture.se/Products/Capture/Overview) | Revisar la escena desde FOH, primera fila y laterales |

### 6.7 Tolerancias, kerf y piezas fabricables

<!-- desc: Tolerancias y ajustes, acumulación de cotas, compensación de kerf y cupones de prueba, y cómo preparar un panel de rack o una PCB para fabricar. -->

#### 6.7.1 Tolerancias y ajustes

Tolerancia
:   Variación admisible de una medida: 50 ± 0,1 mm admite piezas entre 49,9 y 50,1 mm.

Ajuste
:   Relación entre un agujero y un eje (o una ranura y una pestaña): con juego (entra libre), de transición o de apriete (a presión).
:   **Uso:** en impresión 3D, un agujero para un tornillo M3 suele dibujarse de 3,2–3,4 mm según la impresora; se ajusta con una pieza de prueba.

Cota de referencia (datum)
:   Origen desde el que se miden las demás cotas. Acotar todo desde un mismo origen evita que los errores se sumen.

Acumulación de tolerancias
:   En una cadena de cotas, el peor caso suma los valores absolutos de cada tolerancia: tres piezas de ±0,2 mm pueden sumar ±0,6 mm. La combinación estadística (raíz de la suma de cuadrados) requiere hipótesis adicionales. Fórmula en [Control, redes y fabricación](#ref:13.20).

#### 6.7.2 Kerf y compensación

El **kerf** es el material que se lleva el corte (láser 0,1–0,3 mm; fresa: su diámetro; chorro de agua alrededor de 1 mm). Si no se compensa, los contornos exteriores salen más pequeños y los agujeros más grandes. El CAM compensa desplazando la trayectoria medio kerf hacia afuera en contornos y hacia adentro en agujeros.

**Cupón de prueba.** Antes de cortar la pieza final, cortar un peine con ranuras de distintos anchos (por ejemplo 2,9 a 3,2 mm para material de 3 mm) y elegir la que ajusta como se necesita. Anotar material, espesor real medido, máquina, potencia, velocidad y resultado.

#### 6.7.3 Panel de rack fabricable

1. Medir el conector real y su hoja de datos: dibujar el **recorte del panel** que indica el fabricante (Neutrik D-size, por ejemplo), no el contorno del conector.
2. Panel de 19": 482,6 mm de ancho; 1U = 44,45 mm de alto (el panel se fabrica algo menor, unos 43,7 mm, para dejar holgura).
3. Indicar espesor y material, vista desde el frente, tolerancias de los recortes y revisión.
4. Antes de enviar el DXF: comprobar unidades y escala con una cota conocida, que no haya líneas duplicadas ni contornos abiertos y que el texto esté convertido a curvas.

#### 6.7.4 Paquete para fabricar una PCB

| Archivo | Qué contiene |
|---|---|
| Gerber (RS-274X o X2) | Una capa por archivo: cobre, máscara de soldadura, serigrafía y contorno |
| Excellon | Taladros y su diámetro |
| BOM | Lista de componentes con referencia, valor, encapsulado y número de parte |
| Pick and place (CPL) | Posición y rotación de cada componente para ensamblado |
| Plano de ensamble y stack-up | Capas, espesor y notas de fabricación |

Revisar siempre en un visor de Gerber (el del fabricante o KiCad) antes de pagar: contorno cerrado, taladros alineados con los pads, serigrafía fuera de los pads y polaridad de los componentes. Ver [Formatos de manufactura](#ref:6.5).

---
## 7. PROGRAMACIÓN, CIENCIA DE DATOS, DESARROLLO WEB E IDEs

### 7.1 Lenguajes

<!-- desc: Lenguajes de uso general y específicos de audio, con su campo de aplicación. -->

| Lenguaje | Paradigma / tipo | Uso principal | Fortalezas | Debilidades |
|---|---|---|---|---|
| **Python** | Interpretado, dinámico | Ciencia de datos, DSP, automatización, backend, IA, apps de escritorio | Ecosistema enorme (NumPy, SciPy, PyTorch), legible | Lento en bucles puros (usar NumPy/Numba/Cython); GIL (Python 3.13+ tiene modo sin GIL experimental) |
| **MATLAB** | Interpretado, matricial | Ingeniería, control, DSP, academia | Toolboxes (Signal Processing, Audio, Simulink) | Licencia cara (alternativas: GNU Octave, Python) |
| **R** | Estadística | Análisis estadístico, bioestadística | ggplot2, tidyverse, CRAN | Menos general |
| **Julia** | Compilado JIT | Cómputo científico de alto rendimiento | Velocidad tipo C con sintaxis alta | Comunidad menor |
| **C** | Compilado, bajo nivel | Firmware, sistemas, drivers | Control total, portable | Gestión manual de memoria |
| **C++** | Compilado, multiparadigma | Plugins de audio (JUCE), juegos, sistemas en tiempo real | Rendimiento + abstracción | Complejo |
| **Rust** | Compilado, seguro en memoria | Sistemas, embebidos, herramientas CLI, WebAssembly | Seguridad sin recolector de basura | Curva de aprendizaje |
| **MicroPython / CircuitPython** | Python para MCUs | Prototipado embebido (ESP32, RP2040) | Rápido de iterar | Menos rendimiento que C |
| **HTML5 / CSS3** | Marcado / estilos | Estructura y diseño web | Universal | — |
| **JavaScript (ES6+)** | Interpretado/JIT | Web frontend y backend (Node.js), Web Audio API, Web MIDI, Web Serial | Corre en todo navegador | Tipado débil |
| **TypeScript** | JS con tipos | Aplicaciones web grandes | Seguridad de tipos | Paso de compilación |
| **Google Apps Script** | JS en la nube de Google | Automatizar Sheets, Docs, Gmail, Forms | Gratis, integrado | Cuotas de ejecución |
| **SQL** | Declarativo | Consultas a bases de datos (PostgreSQL, MySQL/MariaDB, SQL Server, SQLite, DuckDB) | Estándar universal | Dialectos distintos |
| **Bash / Zsh** | Shell | Automatización en macOS/Linux (Zsh es el shell por defecto en macOS) | — | Sintaxis frágil |
| **PowerShell** | Shell orientado a objetos | Automatización Windows (también Mac/Linux) | Objetos, no texto | — |
| **Lua** | Scripting embebido | Scripts en REAPER, grandMA3, juegos, Neovim | Ligero | — |
| **Swift** | Compilado | Apps Apple (macOS/iOS), AUv3 | Rendimiento nativo | Solo Apple en la práctica |

#### 7.1.1 Lenguajes y entornos específicos de audio
| Entorno | Tipo | Uso |
|---|---|---|
| **Pure Data (Pd) / plugdata** | Programación visual de audio (OSS) | Síntesis, procesamiento, interactividad; plugdata = Pd moderno como app y plugin |
| **Max/MSP** (Cycling '74) | Visual (pago) | Interactividad, Max for Live, gen~ |
| **SuperCollider** | Lenguaje de síntesis (OSS) | Síntesis algorítmica, live coding |
| **Csound** | Lenguaje de síntesis (OSS) | Síntesis clásica, académica |
| **ChucK** | Lenguaje "strongly-timed" (OSS) | Live coding |
| **Faust** | DSP funcional (OSS) | Compila a C++, plugins VST/AU, Web Audio, Daisy, Teensy |
| **JUCE** | Framework C++ | Plugins VST3/AU/AAX/LV2 y apps de audio (licencia gratuita con condiciones) |
| **iPlug2** | Framework C++ (OSS) | Plugins |
| **Cmajor** | Lenguaje DSP | Plugins y web |
| **Web Audio API / Tone.js** | JavaScript | Audio en el navegador |
| **Sonic Pi / TidalCycles / Strudel** | Live coding | Educación y performance |

### 7.2 IDEs, editores y entornos en la nube

<!-- desc: VS Code, Cursor, JetBrains, entornos en la nube y asistentes de programación. -->

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **VS Code** | Mac, Win, Lin, Web | Gratis (OSS base) | Editor universal; extensiones: Python, Pylance, Jupyter, PlatformIO, ESP-IDF, Wokwi, GitLens, Remote-SSH |
| **Cursor** | Mac, Win, Lin | Freemium | Fork de VS Code con IA integrada (agentes) |
| **Google Antigravity** | Mac, Win, Lin | Freemium | IDE con agentes de IA de Google (Gemini) |
| **Windsurf / Zed** | Varios | Freemium | Editores con IA; Zed muy rápido (Rust) |
| **Claude Code / GitHub Copilot / Gemini CLI** | Terminal, IDE | Sub/Freemium | Asistentes/agentes de programación |
| **PyCharm** (JetBrains) | Mac, Win, Lin | Freemium (gratis unificado con funciones Pro de pago) | IDE Python completo |
| **JupyterLab / Notebook** | Navegador local | OSS | Notebooks interactivos |
| **Spyder** | Mac, Win, Lin | OSS | Estilo MATLAB para Python |
| **RStudio / Positron** | Mac, Win, Lin | Gratis | R y Python (Positron, de Posit) |
| **Arduino IDE 2** | Mac, Win, Lin | OSS | Placas Arduino, ESP32, RP2040 |
| **PlatformIO** | Extensión VS Code | OSS | Gestión profesional de proyectos embebidos (múltiples placas, librerías, depuración) |
| **Thonny** | Mac, Win, Lin | OSS | MicroPython para principiantes |
| **Xcode** | Mac | Gratis | Apps Apple, AUv3, Swift |
| **MATLAB IDE / MATLAB Online** | Mac, Win, Lin, Web | Pago / campus | — |
| **Neovim / Vim / Emacs** | Todos | OSS | Editores de terminal |
| **Sublime Text** | Mac, Win, Lin | Pago (evaluación ilimitada) | Rápido |
| **Google Colab** | Web | Freemium | Jupyter en la nube con GPU/TPU |
| **Kaggle Notebooks** | Web | Gratis | Datasets + GPU |
| **GitHub Codespaces** | Web | Freemium | VS Code completo en la nube |
| **CodePen / JSFiddle** | Web | Freemium | HTML/CSS/JS rápido |
| **StackBlitz / CodeSandbox** | Web | Freemium | Proyectos Node/frontend en navegador |
| **Replit** | Web | Freemium | Multi-lenguaje con IA |
| **Observable** | Web | Freemium | Notebooks de visualización de datos (JS) |
| **Hugging Face Spaces** | Web | Freemium | Desplegar demos Gradio/Streamlit |

### 7.3 Stack Python (por categoría)

<!-- desc: Bibliotecas de Python por tarea: cálculo numérico, datos, gráficos, aprendizaje automático y audio. -->

| Categoría | Librerías |
|---|---|
| **Núcleo numérico** | NumPy, SciPy (signal, fft, optimize, stats), SymPy (simbólico), Numba (JIT) |
| **Datos tabulares** | Pandas, **Polars** (rápido, Rust), **DuckDB** (SQL analítico en proceso), PyArrow |
| **Visualización** | Matplotlib, Seaborn, Plotly, Altair, Bokeh, **PyQtGraph** (tiempo real) |
| **Machine learning** | Scikit-learn, XGBoost, LightGBM, CatBoost, statsmodels |
| **Deep learning** | PyTorch, TensorFlow/Keras, JAX, torchaudio, Hugging Face Transformers |
| **Audio** | **librosa** (análisis MIR), **soundfile** (lectura/escritura WAV/FLAC), **sounddevice** / PyAudio (E/S en tiempo real), **pedalboard** (efectos y plugins VST3/AU, Spotify), **pyloudnorm** (LUFS), scipy.signal (filtros, espectrogramas), Essentia, madmom, **mido / python-rtmidi** (MIDI), **python-osc** (OSC), pydub, audiomentations, Demucs (separación de fuentes), Whisper (transcripción) |
| **Interfaz gráfica de escritorio** | **PyQt6 / PySide6** (Qt), Tkinter (incluido), Dear PyGui, Kivy, Flet, wxPython |
| **Apps web de datos** | **Streamlit**, **Gradio**, Dash, Panel, NiceGUI, FastAPI (APIs), Flask, Django |
| **Hardware / comunicación** | pyserial, pymodbus, paho-mqtt, bleak (BLE), sacn / stupidArtnet (iluminación), opencv-python |
| **Empaquetado** | **PyInstaller**, Nuitka, cx_Freeze, Briefcase (BeeWare), py2app (Mac) |
| **Entornos y dependencias** | **uv** (Astral, muy rápido), venv, pip, Poetry, conda/mamba, pyenv |
| **Calidad de código** | **Ruff** (lint + formato), Black, mypy / pyright (tipos), pytest |

**Comandos de entorno**:
```bash
python3 -m venv .venv && source .venv/bin/activate   # macOS/Linux
.venv\Scripts\activate                               # Windows
pip install -r requirements.txt
uv init && uv add numpy librosa && uv run main.py     # flujo con uv
```

### 7.4 Analítica, BI y no-code

<!-- desc: Power BI, Tableau, Looker Studio y otras herramientas de análisis y tableros. -->

| Nombre | SO | Licencia | Notas |
|---|---|---|---|
| **Power BI Desktop** | **Solo Windows** (en Mac: VM o Power BI Service web) | Freemium/Sub | DAX, Power Query (M) |
| **Tableau** (Desktop/Public) | Mac, Win, Web | Sub / Public gratis | Visualización interactiva |
| **Looker Studio** | Web | Gratis | Conectores Google (Sheets, GA4, BigQuery) |
| **Metabase / Apache Superset / Grafana** | Web (autoalojable) | OSS | Dashboards; Grafana para series de tiempo/monitoreo |
| **Excel / Google Sheets** | Todos | — | Tablas dinámicas, Power Query (Excel), QUERY/ARRAYFORMULA (Sheets) |
| **AppSheet** | Web | Freemium | Apps sin código sobre Sheets |
| **Airtable / Notion databases** | Web | Freemium | Bases de datos ligeras |
| **n8n / Make / Zapier** | Web | Freemium (n8n OSS autoalojable) | Automatización de flujos |
| **KNIME / Orange** | Mac, Win, Lin | OSS | Ciencia de datos visual |

### 7.5 Control de versiones, despliegue e infraestructura

<!-- desc: Git, plataformas de repositorios, despliegue de sitios y servicios de infraestructura. -->

| Herramienta | Uso |
|---|---|
| **Git** | Control de versiones distribuido |
| **GitHub / GitLab / Bitbucket** | Repositorios remotos, issues, Actions/CI |
| **GitHub Pages / Cloudflare Pages / Netlify / Vercel** | Hosting estático (ideal para esta enciclopedia HTML) |
| **Firebase / Supabase** | Backend como servicio (auth, base de datos, hosting) |
| **Render / Railway / Fly.io** | Despliegue de apps y APIs |
| **Docker / Docker Compose** | Contenedores reproducibles |
| **Git LFS** | Archivos grandes (audio, modelos) en Git |

**Git esencial**:
```bash
git init / git clone <url>
git status · git add . · git commit -m "mensaje"
git branch nombre · git switch nombre (o checkout) · git merge nombre
git pull · git push -u origin main
git log --oneline --graph · git diff · git stash / git stash pop
git restore archivo (descartar cambios) · git revert <hash> (deshacer commit publicado)
git reset --soft HEAD~1 (deshacer último commit local, conserva cambios)
.gitignore → excluir .venv/, __pycache__/, *.wav pesados, .DS_Store
```
**Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

### 7.6 Terminal: referencia rápida (macOS/Linux y Windows)

<!-- desc: Comandos de terminal más usados en macOS, Linux y Windows. -->

| Tarea | macOS / Linux (Zsh/Bash) | Windows (PowerShell) |
|---|---|---|
| Directorio actual / listar | `pwd` · `ls -la` | `pwd` · `ls` / `dir` |
| Cambiar / crear / borrar | `cd` · `mkdir -p` · `rm -r` | `cd` · `mkdir` · `Remove-Item -Recurse` |
| Copiar / mover | `cp -r` · `mv` | `Copy-Item` · `Move-Item` |
| Buscar texto | `grep -rn "texto" .` | `Select-String -Path *.txt "texto"` |
| Buscar archivos | `find . -name "*.wav"` | `Get-ChildItem -Recurse -Filter *.wav` |
| Procesos | `ps aux` · `top`/`htop` · `kill PID` | `Get-Process` · `Stop-Process -Id` |
| Permisos | `chmod +x script.sh` | — |
| Variables de entorno | `export VAR=valor` · `echo $VAR` | `$env:VAR="valor"` |
| Redirección / tuberías | `>` `>>` `\|` | `>` `>>` `\|` |
| Red | ver 8.6 | ver 8.6 |
| Específicos Mac | `open .` · `pbcopy`/`pbpaste` · `caffeinate` · `brew install` (Homebrew) · `defaults write` · `diskutil list` | — |
| Audio/video | `ffmpeg -i in.wav -ar 48000 -ac 2 out.wav` · `ffmpeg -i in.mov -c:v libx264 -crf 18 out.mp4` · `sox` | Igual con ffmpeg.exe |

### 7.7 Expresiones regulares (cheat sheet)

<!-- desc: Sintaxis de expresiones regulares con ejemplos listos para copiar. -->

| Patrón | Significado |
|---|---|
| `.` | Cualquier carácter |
| `\d` `\w` `\s` | Dígito · alfanumérico/guion bajo · espacio en blanco (mayúscula = negación) |
| `[abc]` `[^abc]` `[a-z]` | Conjunto · negado · rango |
| `*` `+` `?` `{n,m}` | 0+ · 1+ · 0 o 1 · entre n y m |
| `*?` `+?` | Cuantificadores perezosos |
| `^` `$` `\b` | Inicio · fin · límite de palabra |
| `( )` `(?: )` `(?<nombre> )` | Grupo capturador · no capturador · con nombre |
| `a\|b` | Alternativa |
| `(?= )` `(?! )` `(?<= )` `(?<! )` | Lookahead / lookbehind positivos y negativos |
| Ejemplos | Email simple `^[\w.+-]+@[\w-]+\.[\w.]+$` · IPv4 `\b(?:\d{1,3}\.){3}\d{1,3}\b` · timecode `\d{2}:\d{2}:\d{2}[:;]\d{2}` |

### 7.8 SQL esencial

<!-- desc: Consultas, filtros, uniones y agregaciones en SQL. -->

```sql
SELECT columna, COUNT(*) AS n
FROM tabla t
JOIN otra o ON o.id = t.otra_id          -- INNER / LEFT / RIGHT / FULL JOIN
WHERE fecha >= '2026-01-01'
GROUP BY columna
HAVING COUNT(*) > 5
ORDER BY n DESC
LIMIT 10;

-- Funciones de ventana
SELECT *, ROW_NUMBER() OVER (PARTITION BY grupo ORDER BY valor DESC) AS rk FROM t;
-- CTE
WITH resumen AS (SELECT ...) SELECT * FROM resumen;
-- DDL/DML
CREATE TABLE ...; INSERT INTO ... VALUES (...); UPDATE ... SET ... WHERE ...; DELETE FROM ... WHERE ...;
```

### 7.9 Desarrollo web: referencia rápida

<!-- desc: HTML, CSS y JavaScript esenciales, accesibilidad y publicación de sitios. -->

- **HTML semántico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `details/summary` (acordeones nativos, útil para la enciclopedia), `dialog`, `template`.
- **CSS moderno**: Flexbox, **Grid**, variables (`--color`), `clamp()`, media queries y **container queries**, `:has()`, modo oscuro con `prefers-color-scheme`, `position: sticky` (sidebar).
- **JavaScript para la enciclopedia**: `fetch`/import de módulos de datos, búsqueda con índice (**Fuse.js** para búsqueda difusa, **MiniSearch/Lunr**), filtros combinados con `Array.filter`, enrutado por `location.hash`, `localStorage` para favoritos (con try/catch), **Service Worker + manifest** para que funcione offline como **PWA** en celular/iPad.
- **APIs del navegador útiles para un técnico**: Web Audio (generador de tonos, analizador), Web MIDI, Web Serial (hablar con un ESP32 desde el navegador), Web Bluetooth, Clipboard.
- **Códigos de estado HTTP**: **1xx** informativo · **2xx** éxito (200 OK, 201 Created, 204 No Content) · **3xx** redirección (301 permanente, 302/307 temporal, 304 Not Modified) · **4xx** error del cliente (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 405, 409 Conflict, 429 Too Many Requests) · **5xx** error del servidor (500, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).
- **Métodos HTTP**: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS. **REST** vs **GraphQL** vs **WebSockets** (bidireccional, tiempo real) vs **SSE**.
- **Formatos**: JSON, YAML, TOML, CSV (ver 9.2).

---
## 8. REDES, CONECTIVIDAD E INFRAESTRUCTURA AV/IT

### 8.1 Direccionamiento IP y subnetting práctico

<!-- desc: Direcciones IPv4, máscaras, CIDR, subredes y rangos privados con ejemplos. -->

| Concepto | Detalle |
|---|---|
| **IPv4** | 32 bits, 4 octetos decimales (192.168.1.10) |
| **IPv6** | 128 bits, 8 grupos hexadecimales (2001:db8::1); `::` abrevia ceros |
| **Privadas (RFC 1918)** | **10.0.0.0/8** · **172.16.0.0/12** (172.16–172.31) · **192.168.0.0/16** |
| **APIPA / Link-local** | **169.254.0.0/16** — autoasignada cuando no hay DHCP. Muy común al conectar consolas, Dante o un Mac directo a un equipo sin router: ambos terminan en 169.254.x.x y se ven |
| **Loopback** | 127.0.0.1 (IPv6 ::1) — el propio equipo |
| **CGNAT** | 100.64.0.0/10 — si tu "IP pública" del router está aquí, el ISP usa NAT de operador (no podrás abrir puertos) |
| **Multicast** | 224.0.0.0/4; 239.0.0.0/8 de alcance administrativo (sACN, AES67, Dante multicast) |
| **Art-Net por defecto** | 2.0.0.0/8 o 10.0.0.0/8 (muchos equipos aceptan cualquier subred) |
| **IPv6 especiales** | fe80::/10 (link-local) · fc00::/7 (ULA, privadas) · 2000::/3 (globales) |
| **Máscara de subred / CIDR** | /24 = 255.255.255.0 = 254 hosts |
| **Gateway (puerta de enlace)** | Router que conecta la subred con otras redes/internet. En redes de show aisladas puede quedar vacío |
| **DNS** | Traduce nombres a IPs (8.8.8.8 Google, 1.1.1.1 Cloudflare) |
| **DHCP** | Asigna IP, máscara, gateway y DNS automáticamente |
| **IP estática** | Configurada manualmente; recomendada para consolas, procesadores, nodos DMX, NAS |
| **Reserva DHCP** | El router entrega siempre la misma IP a una MAC: lo mejor de ambos mundos |
| **MAC address** | Dirección física de 48 bits (AA:BB:CC:DD:EE:FF) |
| **ARP** | Resuelve IP → MAC en la red local |
| **NAT / Port forwarding** | Traducción de direcciones; abrir puertos para acceso remoto (preferir VPN: **Tailscale**, WireGuard, ZeroTier) |

#### 8.1.1 Tabla de subredes IPv4

| CIDR | Máscara | Direcciones | Hosts utilizables | Uso típico |
|---|---|---|---|---|
| /8 | 255.0.0.0 | 16 777 216 | 16 777 214 | Art-Net 2.x / 10.x |
| /12 | 255.240.0.0 | 1 048 576 | 1 048 574 | 172.16.0.0/12 |
| /16 | 255.255.0.0 | 65 536 | 65 534 | 169.254.0.0/16, redes grandes |
| /20 | 255.255.240.0 | 4096 | 4094 | — |
| /22 | 255.255.252.0 | 1024 | 1022 | Wi-Fi de eventos |
| /23 | 255.255.254.0 | 512 | 510 | — |
| **/24** | **255.255.255.0** | **256** | **254** | **Red doméstica/de show típica** |
| /25 | 255.255.255.128 | 128 | 126 | Dividir una /24 en 2 |
| /26 | 255.255.255.192 | 64 | 62 | — |
| /27 | 255.255.255.224 | 32 | 30 | — |
| /28 | 255.255.255.240 | 16 | 14 | — |
| /29 | 255.255.255.248 | 8 | 6 | — |
| /30 | 255.255.255.252 | 4 | 2 | Enlace punto a punto |
| /31 | 255.255.255.254 | 2 | 2 (RFC 3021) | Enlaces punto a punto |
| /32 | 255.255.255.255 | 1 | 1 | Host único |

**Ejemplo**: 192.168.1.0/24 → red 192.168.1.0, hosts .1–.254, broadcast 192.168.1.255. 192.168.1.130/25 → red 192.168.1.128, hosts .129–.254, broadcast .255.
**Plan de IP sugerido para un show** (192.168.1.0/24): .1 router · .10–.19 consolas de audio · .20–.39 stageboxes/Dante · .40–.59 procesadores y amplificadores · .60–.79 iluminación (consolas, nodos) · .80–.99 video/LED · .100–.199 DHCP (portátiles, tablets) · .200–.250 infraestructura (switches, APs).

### 8.2 Modelo OSI / TCP-IP y protocolos

<!-- desc: Capas OSI y TCP/IP, protocolos y puertos comunes en redes AV. -->

| Capa OSI | Nombre | Ejemplos |
|---|---|---|
| 7 | Aplicación | HTTP, DNS, OSC, Art-Net, sACN (contenido), SSH |
| 6 | Presentación | TLS, codificación |
| 5 | Sesión | — |
| 4 | **Transporte** | **TCP**, **UDP** |
| 3 | **Red** | **IP**, ICMP, IGMP |
| 2 | **Enlace** | **Ethernet (MAC)**, VLAN 802.1Q, AVB, Wi-Fi MAC |
| 1 | Física | Cobre (Cat), fibra, radio |

| Concepto | Detalle |
|---|---|
| **TCP** | Orientado a conexión, confirmaciones, retransmisión, control de flujo/congestión. Web, SSH, archivos |
| **UDP** | Sin conexión, sin confirmación, baja latencia. **Art-Net, sACN, Dante, AES67, OSC, NDI, streaming, DNS, DHCP** |
| **Unicast** | 1 → 1 |
| **Broadcast** | 1 → todos los de la subred (Art-Net v1/v2; puede saturar redes Wi-Fi) |
| **Multicast** | 1 → grupo suscrito (IGMP). Clave en redes de audio/iluminación grandes; requiere **IGMP snooping** + **querier** en el switch para no inundar todos los puertos |
| **ICMP** | Ping, traceroute |
| **mDNS / Bonjour / DNS-SD** | Descubrimiento de servicios en la red local (`nombre.local`), usado por Dante Controller, AirPlay, impresoras |
| **NTP** | Sincronización de reloj general (ms) |
| **PTP (IEEE 1588)** | Sincronización de precisión (µs/ns): PTPv1 en Dante, PTPv2 en AES67/ST 2110, gPTP en AVB |
| **VLAN (802.1Q)** | Segmenta una red física en varias lógicas (audio, video, control, internet) |
| **QoS / DSCP** | Prioriza tráfico (PTP y audio primero) |
| **STP / RSTP** | Evita bucles en redes con enlaces redundantes (cuidado: puede interrumpir Dante al converger; usar con criterio) |
| **LACP** | Agregación de enlaces |

#### 8.2.1 Puertos comunes

| Puerto | Protocolo | Uso |
|---|---|---|
| 20/21 | FTP | Transferencia de archivos (inseguro) |
| 22 | SSH / SFTP / SCP | Acceso remoto seguro |
| 23 | Telnet | Control de equipos AV antiguos (inseguro) |
| 25 / 465 / 587 | SMTP | Correo saliente |
| 53 | DNS | Resolución de nombres (UDP/TCP) |
| 67 / 68 | DHCP | Servidor / cliente |
| 69 | TFTP | Firmware de equipos |
| 80 / 443 | HTTP / HTTPS | Web; interfaces de configuración de equipos |
| 123 | NTP | Hora |
| 161 / 162 | SNMP | Monitoreo |
| 319 / 320 | PTP | Eventos / general (Dante, AES67) |
| 445 | SMB | Carpetas compartidas Windows/Mac |
| 554 | RTSP | Cámaras IP |
| 1883 / 8883 | MQTT / MQTTS | IoT |
| 1935 | RTMP | Streaming |
| 3389 | RDP | Escritorio remoto Windows |
| 5004 / 5005 | RTP / RTCP | AES67 (por defecto) |
| 5353 | mDNS | Bonjour |
| 5568 | sACN | Iluminación |
| 5900 | VNC | Escritorio remoto |
| 6454 | Art-Net | Iluminación |
| 8000 / 8080 | HTTP alternativo | Servidores locales, APIs |
| 10023 / 10024 | OSC | Behringer X32 / X-Air |
| Variable | OSC | Configurable (QLab 53000, TouchDesigner, etc.) |
| Dante | Varios UDP | Consultar la lista oficial de Audinate para firewalls |

### 8.3 Hardware de red

<!-- desc: Módems, routers, switches no gestionables y gestionables, y cuándo usar cada uno. -->

| Equipo | Función |
|---|---|
| **Módem / ONT** | Convierte la señal del ISP (fibra/coaxial/DSL) a Ethernet |
| **Router** | Enruta entre redes, NAT, DHCP, firewall |
| **Switch no gestionable** | Conmuta tramas; sin configuración. Muchos "green" activan **EEE** (problema para Dante) |
| **Switch gestionable (L2)** | VLAN, QoS, IGMP snooping, monitoreo, desactivar EEE |
| **Switch L3** | Además enruta entre VLANs |
| **Access Point (AP)** | Wi-Fi; en eventos: 5 GHz, canales separados, SSID dedicado para control (tablets de mezcla), sin compartir con el público |
| **Switches AV recomendados** | Netgear **M4250/M4350** (perfiles AV para Dante/NDI/AVB), **Luminex GigaCore** (giras), **Yamaha SWP/SWR**, Cisco CBS350, Ubiquiti (configurar EEE/IGMP manualmente) |

**Checklist de switch para Dante/AES67**: EEE desactivado · QoS DSCP con cola estricta (CS7/56 PTP, EF/46 audio) · IGMP snooping activo con querier (si hay multicast) · sin limitación de broadcast agresiva · puertos Gigabit · firmware actualizado · redes primaria y secundaria **físicamente separadas** (nunca interconectadas).

### 8.4 Power over Ethernet (PoE)

<!-- desc: Clases PoE, potencia por puerto y presupuesto del switch. -->

| Estándar | Nombre | Potencia en PSE (switch) | Potencia en PD (equipo) | Pares |
|---|---|---|---|---|
| 802.3af (Tipo 1) | PoE | 15,4 W | 12,95 W | 2 pares |
| 802.3at (Tipo 2) | PoE+ | 30 W | 25,5 W | 2 pares |
| 802.3bt (Tipo 3) | PoE++ / 4PPoE | 60 W | 51 W | 4 pares |
| 802.3bt (Tipo 4) | PoE++ | 90 W (≈ 100 W según fabricante) | 71,3 W | 4 pares |
| **PoE pasivo** | — | 24 V o 48 V fijos, sin negociación | — | Riesgo de dañar equipos no compatibles; usar solo con equipos que lo especifiquen (p. ej. ciertos Ubiquiti/MikroTik) |

- Modo A: alimentación en pares de datos (1-2 / 3-6). Modo B: pares libres (4-5 / 7-8).
- **Presupuesto PoE**: el switch tiene un total (p. ej. 120 W) además del máximo por puerto.
- **Splitter PoE**: separa datos y alimentación (5/9/12 V) para equipos sin PoE.
- **PoH** (HDBaseT) es distinto: hasta 100 W en sistemas HDBaseT.

### 8.5 Cableado Ethernet y fibra

<!-- desc: Categorías de cable, tipos de fibra, conectores y distancias. -->

| Categoría | Ancho de banda | Velocidad / distancia | Notas |
|---|---|---|---|
| **Cat5e** | 100 MHz | 1 Gbps a 100 m; 2,5 Gbps a 100 m | Mínimo aceptable |
| **Cat6** | 250 MHz | 1 Gbps a 100 m; **10 Gbps hasta ~55 m** | — |
| **Cat6A** | 500 MHz | **10 Gbps a 100 m** | Recomendado para instalaciones nuevas y HDBaseT |
| Cat7 / Cat7A | 600/1000 MHz | 10 Gbps | No es estándar TIA; conectores GG45/TERA en teoría |
| **Cat8** | 2000 MHz | 25/40 Gbps a 30 m | Centros de datos |

- **100 m de canal** = 90 m de cable permanente + 10 m de patch cords.
- **Blindajes (ISO/IEC 11801)**: U/UTP (sin blindaje) · F/UTP (lámina general) · U/FTP (lámina por par) · **S/FTP** (malla general + lámina por par; recomendado en escenario con dimmers y cables de potencia).
- **Sólido vs multifilar (stranded)**: sólido para instalación fija (mejor atenuación); multifilar/flexible para patch y uso en giras.
- **Cable de gira**: Cat5e/6 con chaqueta de PUR/TPE, conectores EtherCON.
- **T568A vs T568B**: ver 11.6. Ambos extremos iguales = cable directo; A en un extremo y B en el otro = cruzado (innecesario hoy por **Auto-MDIX**).
- **Velocidades Ethernet**: 10BASE-T · 100BASE-TX (2 pares) · 1000BASE-T (4 pares) · 2.5G/5GBASE-T (sobre Cat5e/6) · 10GBASE-T.

**Fibra óptica**:

| Tipo | Núcleo | Color de chaqueta | Distancia a 10 Gbps |
|---|---|---|---|
| **OS1/OS2** (monomodo) | 9/125 µm | **Amarillo** | km (10–40 km+) |
| OM1 (multimodo) | 62,5/125 µm | Naranja | ~33 m |
| OM2 | 50/125 µm | Naranja | ~82 m |
| **OM3** | 50/125 µm (láser optimizado) | **Aqua** | ~300 m |
| **OM4** | 50/125 µm | Aqua (violeta en Europa) | ~400 m |
| OM5 | 50/125 µm (banda ancha) | Verde lima | ~400 m (SWDM) |

- **Conectores**: LC (pequeño, el más común en SFP), SC, ST (bayoneta), MPO/MTP (multifibra); pulido **UPC (azul)** vs **APC (verde, en ángulo)** — **no mezclar** UPC con APC.
- **Neutrik opticalCON DUO/QUAD** y **ST/LC tácticos** para giras.
- **Módulos SFP**: SFP (1G), SFP+ (10G), SFP28 (25G), QSFP+ (40G). Deben coincidir tipo de fibra, longitud de onda (850 nm MM, 1310/1550 nm SM) y a veces la marca del switch.
- **Limpieza**: siempre limpiar conectores antes de conectar (lápiz limpiador); nunca mirar dentro de una fibra activa.

### 8.6 Diagnóstico de red (comandos)

<!-- desc: Comandos para ver la IP, hacer ping, rutas, ARP y DNS en cada sistema operativo. -->

| Tarea | macOS | Windows | Linux |
|---|---|---|---|
| Ver IP | `ifconfig` / `ipconfig getifaddr en0` | `ipconfig /all` | `ip a` |
| Ping | `ping 192.168.1.1` | `ping` | `ping` |
| Ruta | `traceroute` | `tracert` | `traceroute` / `mtr` |
| Tabla ARP | `arp -a` | `arp -a` | `ip neigh` |
| DNS | `dig` / `nslookup` | `nslookup` / `Resolve-DnsName` | `dig` |
| Tabla de rutas | `netstat -rn` | `route print` | `ip route` |
| Puertos abiertos | `lsof -i -P` / `netstat -an` | `netstat -ano` | `ss -tulpn` |
| Probar puerto | `nc -vz host 443` | `Test-NetConnection host -Port 443` | `nc -vz` |
| Escaneo de red | `nmap -sn 192.168.1.0/24` (Homebrew) / app **LanScan** | Advanced IP Scanner, Angry IP Scanner | `nmap` |
| Bonjour/mDNS | `dns-sd -B _services._dns-sd._udp` | Bonjour Browser | `avahi-browse -a` |
| Configurar IP | Ajustes del Sistema → Red, o `networksetup -setmanual "Ethernet" IP máscara gateway` | `netsh` / Configuración | `nmcli` |
| Captura de tráfico | **Wireshark** (filtros: `artnet`, `udp.port==5568`, `ptp`, `igmp`) | Wireshark | Wireshark / `tcpdump` |

**Problemas típicos en shows**: dos interfaces del portátil en la misma subred (Wi-Fi + Ethernet) → desactivar Wi-Fi o usar subredes distintas · IP en 169.254 inesperada → no hay DHCP · Art-Net "no llega" → revisar subred/máscara y firewall de macOS (permitir la app) · Dante pierde reloj → EEE o switch no apto · tablet de mezcla se desconecta → AP lejano, canal congestionado o ahorro de energía del iPad.

### 8.7 Glosario de redes

<!-- desc: Direccionamiento, conmutación, multicast, sincronía, inalámbricas y diagnóstico, con significado y uso en redes de audio, video y control. -->

Términos de red con su aplicación en audio sobre IP, video y control de iluminación. Ver también [Diagnóstico de red](#ref:8.6).

#### 8.7.1 Direccionamiento

Dirección MAC
:   Identificador de 48 bits de la interfaz de red física. Se usa dentro del mismo segmento.

Dirección IP
:   Identificador lógico del equipo en la red (IPv4: cuatro números de 0 a 255).
:   **Uso:** dos equipos con la misma IP generan fallas intermitentes; anotar cada IP fija en la hoja de red del show.

Máscara de subred y CIDR
:   Define qué parte de la IP corresponde a la red. /24 equivale a 255.255.255.0 y admite 254 equipos. Ver [calculadora de subredes](#/calc/subred).

Gateway (puerta de enlace)
:   Equipo que conecta la red local con otras redes. Una red cerrada de show puede no tener gateway.

DHCP
:   Servicio que asigna IP automáticamente. Sin servidor DHCP, muchos equipos se asignan una dirección link-local 169.254.x.x.

DNS
:   Traduce nombres en direcciones IP.

ARP
:   Protocolo que relaciona una IP con su MAC dentro de la red local.

NAT
:   Traducción de direcciones entre una red privada y otra (típicamente Internet) en el router.

#### 8.7.2 Conmutación y tráfico

Switch gestionable y no gestionable
:   El no gestionable solo reenvía tramas; el gestionable permite VLAN, IGMP, QoS, monitoreo de puertos y LLDP.
:   **Uso:** Dante con multicast, AES67 o video IP requieren switch gestionable configurado.

VLAN
:   Red lógica separada dentro del mismo switch. Puerto de acceso (*access*) pertenece a una VLAN; puerto troncal (*trunk*) transporta varias etiquetadas (802.1Q).

Unicast, multicast y broadcast
:   Unicast va de un equipo a otro; multicast, de uno a un grupo suscrito; broadcast, a todos los equipos del segmento.

IGMP snooping y querier
:   Con snooping, el switch envía cada flujo multicast solo a los puertos suscritos. El querier pregunta periódicamente por las suscripciones; sin querier, el snooping puede fallar.

QoS y DSCP
:   Prioridad de tráfico. DSCP marca cada paquete; el switch atiende primero las colas de mayor prioridad (reloj PTP y audio antes que datos).

Spanning Tree (STP, RSTP)
:   Protocolo que bloquea caminos redundantes para evitar bucles. Mal configurado puede tardar segundos en restablecer un enlace.

Tormenta de broadcast
:   Bucle de red que multiplica las tramas hasta saturarla. Sucede al conectar dos puertos del mismo switch sin protección.

Agregación de enlaces (LACP)
:   Une varios puertos físicos como un enlace lógico de mayor capacidad y con respaldo.

LLDP
:   Protocolo con el que cada equipo anuncia a su vecino nombre, puerto y capacidades.
:   **Uso:** en el switch gestionable, la tabla de vecinos LLDP muestra en qué puerto está cada equipo de escenario.

MTU y jumbo frames
:   Tamaño máximo de trama: 1500 bytes estándar; jumbo, alrededor de 9000. Todos los equipos del camino deben aceptar el mismo tamaño.

Full y half duplex, autonegociación
:   Full duplex transmite y recibe a la vez. La autonegociación acuerda velocidad y dúplex; un desajuste produce errores y pérdidas.

#### 8.7.3 Tiempo, sincronía y rendimiento

Latencia
:   Tiempo que tarda un paquete desde el origen hasta el destino. En audio sobre IP se fija un margen de latencia del receptor.

Jitter de red
:   Variación de la latencia entre paquetes. El buffer del receptor debe absorberla.

Ancho de banda y throughput
:   Ancho de banda es la capacidad nominal del enlace; throughput es lo que realmente pasa después de encabezados, pérdidas y retransmisiones.

PTP (IEEE 1588)
:   Protocolo de reloj de precisión. Un *grandmaster* distribuye la hora y los equipos ajustan su reloj de muestras. Dante usa PTPv1 y AES67/ST 2110, PTPv2.

Dominio PTP
:   Número que agrupa equipos que se sincronizan entre sí. Equipos en dominios distintos no comparten reloj.

Redundancia primaria y secundaria
:   Dos redes físicamente separadas que transportan los mismos flujos. Si una falla, el audio sigue por la otra (Dante redundante, SMPTE ST 2022-7).

#### 8.7.4 Alimentación y medios físicos

PoE y presupuesto PoE
:   Alimentación por el mismo cable Ethernet (802.3af, at, bt). El presupuesto es la potencia total que el switch puede entregar entre todos sus puertos.

SFP y fibra
:   Módulo enchufable para fibra o cobre. Monomodo para largas distancias; multimodo para tramos cortos. Transmisor y receptor deben coincidir en tipo y longitud de onda.

Categorías de cable (Cat5e, Cat6, Cat6A)
:   Clases de cable de par trenzado. Cat5e basta para 1 Gb/s hasta 100 m; Cat6A permite 10 Gb/s a 100 m.

#### 8.7.5 Inalámbricas y seguridad

SSID
:   Nombre de una red Wi-Fi.

WPA2 y WPA3
:   Cifrado de redes Wi-Fi. WPA3 es el más reciente.

Banda, canal y ancho de canal
:   Wi-Fi opera en 2,4, 5 y 6 GHz. Canales más anchos dan más velocidad pero más riesgo de interferencia.
:   **Uso:** para control de consolas desde tablet, 5 GHz con canal fijo y sin vecinos cercanos.

Roaming y mesh
:   Roaming es el paso de un cliente entre puntos de acceso; mesh, puntos de acceso que se enlazan entre sí sin cable.

Firewall y VPN
:   El firewall filtra tráfico según reglas; la VPN crea un túnel cifrado para acceder a una red a distancia.

#### 8.7.6 Diagnóstico

Ping
:   Comprueba si un equipo responde y mide el tiempo de ida y vuelta.

Traceroute
:   Muestra los saltos que sigue un paquete hasta su destino.

Topología: estrella, anillo y cadena
:   Estrella: todos a un switch central. Anillo: los equipos forman un lazo con protección contra bucles. Cadena (daisy-chain): uno tras otro; si se corta un tramo, cae todo lo que sigue.

### 8.8 Fallas de red AV y presupuestos de enlace

<!-- desc: Matriz de fallas por capa (enlace, IP, suscripción, reloj y audio), presupuesto de ancho de banda y presupuesto óptico de un enlace de fibra. -->

#### 8.8.1 Matriz de fallas

Separar lo que se observa en cada capa evita cambiar cables cuando el problema es una suscripción.

| Capa | Qué se observa | Qué comprobar | Herramienta |
|---|---|---|---|
| Enlace físico | Luz de enlace apagada, velocidad negociada distinta (100 en vez de 1000) | Cable, conector, puerto, autonegociación, PoE suficiente | LED del puerto, tabla de puertos del switch, probador de cable |
| Vecino | No se sabe a qué puerto está conectado un equipo | Tabla de vecinos LLDP del switch | Interfaz web del switch |
| Dirección IP | El equipo no aparece o aparece en 169.254.x.x | Subred, máscara, IP duplicada, DHCP | Ping, `arp -a`, Dante Controller |
| Suscripción | El equipo aparece pero el receptor no recibe el flujo | Ruteo de canales, flujo unicast o multicast, IGMP snooping y querier | Dante Controller, controlador NMOS |
| Reloj | Clics, cortes o estado «no sincronizado» | Un solo maestro PTP, mismo dominio, QoS para PTP, frecuencia de muestreo | Pestaña de reloj del controlador |
| Audio | Todo lo anterior está bien y aun así no hay sonido | Mute, nivel, canal correcto en la consola, latencia configurada vs real | Medidores de la consola y del controlador |

#### 8.8.2 Presupuesto de ancho de banda

El ancho de banda de audio sobre IP crece con canales, frecuencia de muestreo, bits y encabezados de paquete. Como orden de magnitud, un flujo AES67 o Dante de 2 canales a 48 kHz y 24 bits ocupa alrededor de 2–3 Mb/s con encabezados, y un enlace Gigabit transporta con holgura cientos de canales. Lo que suele saturar no es el audio sino el multicast sin IGMP (llega a todos los puertos) o el video IP compartiendo enlace. Para dimensionar: sumar los flujos que pasan por cada enlace en el peor momento, contar si son unicast o multicast y dejar margen (no pasar del 50–70 % del enlace).

#### 8.8.3 Presupuesto óptico

El margen de un enlace de fibra es la potencia mínima del transmisor menos la sensibilidad del receptor menos todas las pérdidas (fibra por kilómetro, conectores, empalmes, divisores). Ejemplo ilustrativo: transmisor −5 dBm, sensibilidad −17 dBm y 7 dB de pérdidas dejan 5 dB de margen. Revisar también que la potencia no supere el máximo admisible del receptor en tramos muy cortos. Fórmula en [Control, redes y fabricación](#ref:13.20); referencia: [Fiber Optic Association](https://www.foa.org/tech/loss-est.htm).

---
## 9. DOCUMENTOS, TEXTO, IMÁGENES, DISEÑO GRÁFICO Y FORMATOS DE DATOS

### 9.1 Formatos de texto y documentos

<!-- desc: PDF, DOCX, Markdown, LaTeX, normas de citación y tamaños de papel. -->

| Formato | Tipo | Notas |
|---|---|---|
| **.TXT** | Texto plano | Codificación: **UTF-8** (universal; usar siempre) vs ASCII (solo inglés) vs Latin-1/Windows-1252 (causa "Ã±" en vez de "ñ" al mezclarse). Finales de línea: **LF** (Mac/Linux) vs **CRLF** (Windows) |
| **.MD (Markdown)** | Marcado ligero | Legible como texto, convertible a HTML/PDF (Pandoc, Obsidian, Typora). Variantes: CommonMark, GFM (GitHub: tablas, checklists) |
| **.RTF** | Texto enriquecido | Compatible con casi todo, obsoleto |
| **.DOCX** | Office Open XML (ZIP con XML) | Word; estándar de facto en oficinas |
| **.ODT** | OpenDocument (ISO/IEC 26300) | LibreOffice; estándar abierto |
| **.PAGES** | Apple Pages | Exportar a DOCX/PDF para compartir |
| **.PDF** | Documento de diseño fijo | Universal; variantes: **PDF/A** (archivo a largo plazo, fuentes incrustadas, sin dependencias externas), **PDF/X** (preimpresión), **PDF/UA** (accesibilidad) |
| **.TEX** | LaTeX | Documentos científicos, ecuaciones, tesis (Overleaf) |
| **.EPUB** | Libro electrónico adaptable (HTML+CSS en ZIP) | Lectores e-book |
| **.HTML** | Página web | Esta enciclopedia |
| **Typst (.typ)** | Composición moderna tipo LaTeX | Más simple y rápido que LaTeX |

#### 9.1.1 Markdown en 30 segundos
```markdown
# Título 1 / ## Título 2
**negrita** · *cursiva* · ~~tachado~~ · `código`
- lista · 1. numerada · - [ ] tarea
[enlace](https://...) · ![imagen](ruta.png)
> cita
| Col A | Col B |
|---|---|
| 1 | 2 |
```

#### 9.1.2 LaTeX en 30 segundos
```latex
\documentclass{article}
\usepackage[spanish]{babel} \usepackage{amsmath,graphicx}
\begin{document}
\section{Introducción}
La ecuación $E = mc^2$ y en bloque:
\begin{equation} RT_{60} = \frac{0.161\,V}{A} \end{equation}
\end{document}
```

#### 9.1.3 Normas de citación y gestión de referencias
- **APA 7** (ciencias sociales, muy usada en universidades colombianas) · **IEEE** (ingeniería: referencias numeradas [1]) · **ICONTEC (NTC 1486 y relacionadas)** para presentación de trabajos de grado en Colombia · **Chicago** · **Vancouver** (salud).
- **Gestores**: **Zotero** (OSS, extensión de navegador, plugin para Word/LibreOffice/Google Docs), Mendeley, EndNote, JabRef/BibTeX (LaTeX).
- **Buscadores académicos**: Google Scholar, Scopus, IEEE Xplore, AES E-Library (Audio Engineering Society), JASA (Acoustical Society of America), arXiv, Semantic Scholar, ResearchGate; bases de datos de la biblioteca universitaria.

#### 9.1.4 Tamaños de papel
A4 = 210 × 297 mm · A3 = 297 × 420 mm · A5 = 148 × 210 mm · Carta (US Letter) = 216 × 279 mm (8,5 × 11 in) · Legal = 216 × 356 mm (8,5 × 14 in) · Tabloide = 279 × 432 mm. ("Oficio" varía según el país: verificar.) Serie A: cada tamaño es la mitad del anterior, relación √2.

### 9.2 Formatos de datos estructurados y tabulares

<!-- desc: CSV, XLSX, JSON, YAML, Parquet y otros formatos de datos. -->

| Formato | Tipo | Ventajas | Cuidados |
|---|---|---|---|
| **CSV / TSV** | Texto tabular | Universal | Separador (coma vs punto y coma en configuraciones regionales de Latinoamérica), comillas, codificación, decimales (coma vs punto) |
| **XLSX** | Libro de Excel (OOXML) | Fórmulas, formatos, varias hojas | Propietario (abierto como estándar) |
| **ODS** | Hoja OpenDocument | Abierto | — |
| **JSON** | Objetos clave-valor anidados | APIs, web, configuraciones, **datos de esta enciclopedia** | Sin comentarios; comillas dobles obligatorias |
| **YAML** | Configuración legible | Comentarios, legible | La indentación importa |
| **TOML** | Configuración | Claro (pyproject.toml) | — |
| **XML** | Marcado jerárquico | Estándares (MusicXML, SVG, DOCX interno) | Verboso |
| **SQLite (.sqlite/.db)** | Base de datos en un solo archivo | Portátil, SQL completo, sin servidor | Una escritura a la vez |
| **Parquet** | Columnar binario | Muy compacto y rápido para analítica (Pandas, Polars, DuckDB, Spark) | No editable a mano |
| **Feather / Arrow** | Columnar en memoria | Intercambio rápido Python/R | — |
| **HDF5 / NetCDF** | Arreglos científicos | Grandes volúmenes numéricos | — |
| **NumPy (.npy/.npz)** | Arreglos | Rápido en Python | Solo Python |
| **Pickle** | Objetos Python | Cómodo | **Inseguro** con archivos de terceros |

### 9.3 Formatos de imagen

<!-- desc: PNG, JPEG, TIFF, RAW, SVG y otros formatos de imagen, con su uso. -->

| Formato | Tipo | Transparencia | Notas |
|---|---|---|---|
| **PNG** | Raster sin pérdida | Sí (alfa) | Capturas, gráficos, logos raster |
| **TIFF** | Raster sin pérdida (o con LZW/ZIP) | Sí | Impresión profesional, escaneo, archivo |
| **PSD / PSB** | Photoshop (capas) | Sí | Edición |
| **XCF** | GIMP | Sí | Edición |
| **RAW (DNG, CR3, NEF, ARW, RAF, ORF)** | Datos del sensor sin revelar | — | Máxima latitud; DNG = RAW abierto de Adobe |
| **JPEG / JPG** | Raster con pérdida | No | Fotos; evitar guardar repetidamente (pérdida generacional) |
| **WebP** | Con o sin pérdida | Sí | Web moderna (~25–35 % más ligero que JPEG) |
| **AVIF** | Con pérdida (AV1) | Sí | Máxima compresión, HDR |
| **HEIC / HEIF** | Con pérdida (HEVC) | Sí | iPhone; convertir a JPEG para compatibilidad |
| **JPEG XL (.jxl)** | Con/sin pérdida | Sí | Moderno; soporte creciente (Safari, Apple) |
| **GIF** | Raster con paleta | 1 bit | Animación limitada a 256 colores (preferir MP4/WebP animado) |
| **BMP / ICO / ICNS** | Raster | — | Íconos (Windows ICO, macOS ICNS) |
| **SVG** | Vectorial (XML) | Sí | Web, íconos, diagramas, corte láser |
| **AI** | Illustrator | Sí | Propietario (basado en PDF) |
| **EPS** | Vectorial PostScript | — | Legado de impresión |
| **PDF vectorial** | Vectorial | Sí | Intercambio de logos para imprenta |

**Conceptos de imagen**: **RGB** (pantallas, aditivo) vs **CMYK** (impresión, sustractivo) · **perfiles ICC** (sRGB, Adobe RGB, Display P3, FOGRA39/GRACoL para imprenta) · **resolución**: **300 ppp** para impresión a distancia de lectura; gran formato (vallas, pendones) 72–150 ppp; en pantalla solo importan los píxeles · **sangrado** (bleed, 3–5 mm) y **zona segura** para imprenta · **Pantone/spot colors** · **profundidad** 8/16 bit por canal.

### 9.4 Software de diseño gráfico, diagramación y documentación

<!-- desc: Programas de diseño gráfico, maquetación, diagramas y documentación. -->

| Nombre | SO | Licencia | Uso |
|---|---|---|---|
| **Adobe Photoshop** | Mac, Win, iPad, Web | Sub | Edición fotográfica y composición |
| **Affinity Photo / Designer / Publisher** (Canva) | Mac, Win, iPad | Gratis (Affinity unificado, desde 2025) | Alternativa a Adobe sin suscripción |
| **GIMP** | Mac, Win, Lin | OSS | Edición raster (v3 con edición no destructiva parcial) |
| **Photopea** | Web | Gratis (con anuncios) | Clon de Photoshop en navegador, abre PSD |
| **Lightroom / Lightroom Classic** | Mac, Win, móvil | Sub | Revelado RAW y catálogo |
| **Darktable / RawTherapee** | Mac, Win, Lin | OSS | Revelado RAW |
| **Capture One** | Mac, Win | Pago/Sub | Revelado RAW pro, tethering |
| **Adobe Illustrator** | Mac, Win, iPad | Sub | Vectorial |
| **Inkscape** | Mac, Win, Lin | OSS | Vectorial (SVG nativo); útil para láser y CNC |
| **Sketch** | Mac | Sub | Diseño UI |
| **Figma** | Web, Mac, Win | Freemium | Diseño de interfaces líder, prototipado, FigJam |
| **Penpot** | Web (autoalojable) | OSS | Alternativa abierta a Figma |
| **Canva** | Web, móvil, escritorio | Freemium | Diseño rápido (redes, presentaciones, flyers) |
| **Adobe InDesign / Affinity Publisher / Scribus** | — | Sub / Gratis / OSS | Maquetación editorial |
| **Procreate** | iPad | Pago único | Ilustración |
| **Krita** | Mac, Win, Lin | OSS | Pintura digital |
| **Overleaf** | Web | Freemium | LaTeX colaborativo en la nube |
| **Obsidian** | Mac, Win, Lin, móvil | Gratis (sync de pago) | Notas Markdown locales enlazadas (ideal para un "segundo cerebro" técnico) |
| **Notion** | Web, escritorio, móvil | Freemium | Wiki, bases de datos, gestión |
| **Logseq / Joplin** | Varios | OSS | Notas |
| **Draw.io / diagrams.net** | Web, escritorio | OSS | Diagramas de flujo, sistemas de audio, redes, eléctricos (librerías de símbolos) |
| **Excalidraw** | Web | OSS | Bocetos estilo dibujado a mano |
| **Mermaid** | Código (Markdown) | OSS | Diagramas desde texto (flujo, secuencia, Gantt); se renderiza en GitHub/Obsidian |
| **PlantUML / Graphviz** | Código | OSS | Diagramas UML/grafos |
| **Lucidchart / Miro / tldraw** | Web | Freemium | Diagramas y pizarras colaborativas |
| **LibreOffice** | Mac, Win, Lin | OSS | Suite ofimática completa |
| **Microsoft 365 / Google Workspace / iWork** | Varios | Sub / Gratis / Gratis | Suites de oficina |
| **Pandoc** | CLI | OSS | Conversor universal de documentos (MD ↔ DOCX ↔ PDF ↔ HTML ↔ LaTeX) |

### 9.5 Entregas, integridad y metadatos

<!-- desc: Manifiesto de entrega, sumas SHA-256, nombres de archivo y revisiones, metadatos de producción y qué se pierde al intercambiar sesiones. -->

#### 9.5.1 Manifiesto de entrega

Un manifiesto es una tabla que acompaña la entrega y permite al receptor comprobar que recibió todo y sin cambios.

| Campo | Ejemplo |
|---|---|
| Proyecto y versión | Concierto_Club_v3 |
| Archivo | Concierto_Club_v3_Master_48k24.wav |
| Tamaño en bytes | 1 234 567 890 |
| SHA-256 | 9f86d081884c7d65… (64 caracteres hexadecimales) |
| Formato | WAV BWF, 2 canales, 48 kHz, 24 bits, 01:23:45:12 de duración |
| Timecode inicial y frecuencia de cuadro | 01:00:00:00 a 25 fps |
| Especificación aplicada | Nombre y versión de la hoja del cliente |
| Fecha y responsable | 2026-12-15, nombre |

#### 9.5.2 Sumas de comprobación

Dos archivos con el mismo nombre pueden ser distintos; dos archivos con la misma suma SHA-256 son, a efectos prácticos, idénticos.

```bash
shasum -a 256 archivo.wav          # macOS
sha256sum archivo.wav              # Linux
certutil -hashfile archivo.wav SHA256   # Windows
shasum -a 256 -c manifiesto.sha256 # comprobar todos los archivos de un manifiesto
```

#### 9.5.3 Nombres y revisiones

- Un esquema fijo: `Proyecto_Contenido_Version_Fecha.ext` (por ejemplo `Rider_BandaX_v4_2026-12-15.pdf`).
- Fechas en formato año-mes-día para que se ordenen solas.
- Sin espacios, tildes ni caracteres especiales en archivos que viajan entre sistemas.
- La palabra «final» no es una versión: usar números.

#### 9.5.4 Metadatos de producción

Para audio y video conviene registrar timecode inicial, frecuencia de cuadro, frecuencia de muestreo, canales y su orden, idioma, revisión y responsable. En BWF van en el chunk bext e iXML (ver [ficha BWF](#ref:14.1)); en video, en el contenedor (MOV, MXF) y en el manifiesto.

#### 9.5.5 Qué sobrevive al intercambiar sesiones

| Medio | Conserva | Pierde |
|---|---|---|
| Stems | Sonido final de cada grupo, independiente del software | Edición, automatización y procesos individuales |
| AAF | Clips, posiciones, fundidos, ganancia y automatización de volumen | Plugins, ruteos complejos y automatización de efectos |
| BWF con timecode | Posición original en el tiempo y metadatos de grabación | Estructura de sesión |
| MIDI | Notas, velocidades, controladores y tempo | Sonido (depende del instrumento que lo reproduzca) |
| DAWproject | Pistas, clips, automatización y estado de plugins entre DAW compatibles | Lo que el DAW de destino no implemente |

#### 9.5.6 CSV sin sorpresas

Indicar codificación (UTF-8), separador de columnas (coma o punto y coma), separador decimal (en Colombia la coma choca con el separador de columnas), formato de fecha y zona horaria, y unidades en el encabezado (`distancia_m`, `nivel_dBA`).

---
## 10. DIRECTORIO DE PÁGINAS WEB, CALCULADORAS Y HERRAMIENTAS ONLINE

### 10.1 Audio, acústica y sonido en vivo

<!-- desc: Webs y calculadoras de audio, acústica y sonido en vivo. -->

| Recurso | URL | Para qué sirve |
|---|---|---|
| **Sengpielaudio** | sengpielaudio.com | Enciclopedia de calculadoras: dBu/dBV/voltios, suma de decibeles, ley de distancia, tiempo↔frecuencia↔longitud de onda, velocidad del sonido por temperatura, delay, micrófonos estéreo |
| **AcousticModelling** | acousticmodelling.com | Absorbentes porosos, resonadores de Helmholtz, paneles perforados/ranurados, modos de sala |
| **AMROC** (amcoustics) | amcoustics.com/tools/amroc | Modos propios 3D de una sala, área de Bolt, criterio de Bonello |
| **mh-audio** | mh-audio.nl | Cajas acústicas, crossovers pasivos, L-pads, bobinas, Zobel |
| **Merlijn van Veen** | merlijnvanveen.nl | Artículos y calculadoras de alineación sub/top, arreglos de subwoofers, end-fire, cardioide |
| **Linkwitz Lab** | linkwitzlab.com | Referencia clásica en crossovers y diseño de altavoces |
| **Crown / HARMAN calculators** | crownaudio.com (herramientas) | Potencia de amplificador, pérdida de cable de altavoz por AWG, ley de Ohm |
| **Loudness Penalty** | loudnesspenalty.com | Previsualiza cuánto bajará tu master Spotify/YouTube/Apple Music |
| **AudioMass** | audiomass.co | Editor de onda y analizador de espectro en el navegador |
| **Youlean Loudness Meter** | youlean.co | Medidor LUFS gratuito (plugin y app) |
| **Rane Notes / ProSoundWeb / Sound On Sound** | — | Notas técnicas clásicas (cableado, niveles, puesta a tierra), artículos y reviews |
| **Shure / Sennheiser frequency finders** | shure.com, sennheiser.com | Frecuencias de inalámbricos por región |
| **AES / ASA** | aes.org · acousticalsociety.org | Normas, papers, convenciones |
| **Hyperphysics (Sonido)** | hyperphysics.phy-astr.gsu.edu | Física del sonido explicada |
| **Tone generators** | onlinetonegenerator.com, szynalski.com/tone-generator | Tonos de prueba, barridos, ruido |

### 10.2 Electrónica y embebidos

<!-- desc: Simuladores en línea, calculadoras y referencias de electrónica y microcontroladores. -->

| Recurso | URL | Para qué sirve |
|---|---|---|
| **Falstad Circuit Simulator** | falstad.com/circuit | Simulación interactiva animada |
| **Wokwi** | wokwi.com | Simulador online de ESP32, Arduino, Pico, STM32 con periféricos |
| **Digi-Key Calculators** | digikey.com (Conversion Calculators) | Filtros RC/RL, 555, ancho de pista PCB, código de resistencias SMD, vida de batería, divisor de tensión |
| **Pinout.xyz** | pinout.xyz | Pines de Raspberry Pi |
| **Random Nerd Tutorials** | randomnerdtutorials.com | Tutoriales y pinouts ESP32/ESP8266 |
| **Espressif Docs** | docs.espressif.com | Documentación oficial ESP-IDF y datasheets |
| **EasyEDA** | easyeda.com | Esquemáticos y PCB en el navegador |
| **JLCPCB / PCBWay / LCSC** | jlcpcb.com · pcbway.com · lcsc.com | Fabricación de PCB y componentes |
| **Octopart** | octopart.com | Buscador de componentes, precios y stock |
| **SnapMagic (SnapEDA) / Ultra Librarian** | snapeda.com · ultralibrarian.com | Símbolos, footprints y modelos 3D |
| **AllDatasheet / fabricantes** | alldatasheet.com | Hojas de datos |
| **Electronics StackExchange** | electronics.stackexchange.com | Preguntas técnicas |
| **Teensy Audio System Design Tool** | pjrc.com/teensy/gui | Diseño gráfico de cadenas de audio para Teensy |

### 10.3 Video, pantallas LED e iluminación

<!-- desc: Calculadoras LED, bases de datos de luminarias y referencias de video. -->

| Recurso | URL | Para qué sirve |
|---|---|---|
| **Calculadoras LED de fabricantes** | Novastar, ROE Visual, Unilumin, Absen (sitios oficiales) | Resolución, peso, consumo, cantidad de gabinetes, puertos |
| **Open Fixture Library** | open-fixture-library.org | Perfiles DMX abiertos (exporta a QLC+, GrandMA2, D-Pro, etc.) |
| **AJA DataCalc** | App iOS/Android/escritorio (aja.com) | Almacenamiento y bitrate según códec/resolución/fps |
| **Frame.io / Netflix Partner Help Center** | — | Especificaciones de entrega y flujos de post |
| **Blackmagic Design (soporte)** | blackmagicdesign.com/support | Software y manuales ATEM, DaVinci, conversores |
| **ESTA TSP** | tsp.esta.org | Estándares de entretenimiento (DMX, RDM, sACN) |
| **Art-Net (Artistic Licence)** | art-net.org.uk | Especificación Art-Net |

### 10.4 Redes, datos y utilidades técnicas

<!-- desc: Calculadoras de subredes, regex, conversores y utilidades técnicas. -->

| Recurso | URL | Para qué sirve |
|---|---|---|
| **CIDR.xyz** | cidr.xyz | Visualización interactiva de subredes |
| **Subnet calculators** | subnet-calculator.com, jodies.de/ipcalc | Cálculo de máscaras y rangos |
| **Regex101** | regex101.com | Probar y depurar expresiones regulares con explicación |
| **CyberChef** | gchq.github.io/CyberChef | "Navaja suiza": bases, hex, Base64, hashes, JSON, compresión, decodificación |
| **crontab.guru** | crontab.guru | Expresiones cron |
| **explainshell** | explainshell.com | Explica comandos de terminal |
| **DevDocs** | devdocs.io | Documentación de lenguajes offline |
| **MDN Web Docs** | developer.mozilla.org | Referencia de HTML/CSS/JS |
| **Can I use** | caniuse.com | Compatibilidad de funciones web por navegador |
| **JSON tools** | jsonlint.com, jsoncrack.com | Validar y visualizar JSON |
| **Squoosh** | squoosh.app | Compresión de imágenes (WebP/AVIF/JPEG XL) |
| **SVGOMG** | jakearchibald.github.io/svgomg | Optimizar SVG |
| **Photopea** | photopea.com | Photoshop en el navegador |
| **Excalidraw / Draw.io** | excalidraw.com · app.diagrams.net | Diagramas |
| **Coolors / Adobe Color** | coolors.co · color.adobe.com | Paletas de color |
| **Google Fonts** | fonts.google.com | Tipografías libres |
| **WolframAlpha / Desmos / GeoGebra / Symbolab** | — | Cálculo, graficación, verificación matemática |
| **Overleaf** | overleaf.com | LaTeX en la nube |
| **Google Colab / Kaggle** | colab.research.google.com · kaggle.com | Notebooks y datasets |
| **Hugging Face** | huggingface.co | Modelos de IA, datasets, demos (Spaces) |
| **Speedtest / Fast** | speedtest.net · fast.com | Velocidad de internet (verificar subida para streaming) |

### 10.5 Matemáticas y física de soporte (útil para la carrera)

<!-- desc: Recursos para estudiar cálculo, álgebra, física y ecuaciones diferenciales. -->
- **Paul's Online Math Notes** (cálculo, ecuaciones diferenciales) · **Khan Academy** · **3Blue1Brown** (intuición visual: Fourier, álgebra lineal) · **MIT OpenCourseWare** · **Hyperphysics** · **Wolfram MathWorld** · **DSPRelated** y **The Scientist and Engineer's Guide to DSP** (dspguide.com, libro gratuito de Steven W. Smith).

### 10.6 Producción de eventos: herramientas por tarea

<!-- desc: Webs y programas para riders, planos, tarimas, perfiles de luminarias, predicción, medición, RF, proyección, cues y control de archivos, con qué comprobar en cada uno. -->

| Necesito… | Recurso | Qué obtengo y qué comprobar |
|---|---|---|
| Hacer un rider de banda en una tarde | [Stageplot](https://stage-plot.app/) | Plano, lista de canales, monitores e impresión a PDF. Guarda en el navegador. Revisar la numeración después de mover instrumentos. |
| Preparar planos para varias agrupaciones | [Stage-Plan](https://www.stage-plan.com/) | Símbolos de escenario. Consultar qué plan habilita PDF, guardado, listas sincronizadas y colaboración. |
| Dibujar el flujo de señal del escenario a la grabación | [diagrams.net](https://app.diagrams.net/) | Diagrama editable; existe versión de escritorio para trabajar sin conexión. Rotular extremos, protocolo y dirección. |
| Explorar una tarima por módulos | [StageDeck 3D](https://stagedeck.com/en/build/) | Configurador de un fabricante; confirmar dimensiones contra el sistema disponible. |
| Modelar un recinto o riser en 3D | [SketchUp Free](https://help.sketchup.com/es/admin/sketchup-free) | Uso personal no comercial; medir cada componente importado. |
| Plano, elevación y documentación del evento | [Vectorworks Spotlight](https://app-help.vectorworks.net/2026/eng/VW2026_Guide/EventDesign1/Designing_events.htm) | Un modelo para todas las vistas. |
| Consultar el modo exacto de una luminaria | [GDTF Share](https://gdtf-share.com/) · [Open Fixture Library](https://open-fixture-library.org/) | Fabricante, revisión, modo, huella y procedencia del perfil; contrastar con la tabla DMX del manual. |
| Pasar una escena entre CAD y visualizador | [GDTF y MVR](https://gdtf.eu/) | Al importar, comprobar unidades, orientación, modos y conteo de equipos. |
| Previsualizar luces y escenografía | [Capture](https://www.capture.se/Products/Capture/Overview) | Revisar desde FOH, primera fila y laterales. |
| Predecir cobertura de sistemas JBL | [JBL Venue Synthesis](https://jblpro.com/es/products/venue-synthesis) | Guardar las condiciones del modelo para contrastar con la medición. |
| Medir la respuesta de una sala | [REW](https://www.roomeqwizard.com/help/help_en-GB/html/welcome.html) | Registrar micrófono, posición, referencia y configuración con cada medición. |
| Interpretar fase, magnitud y coherencia | [Open Sound Meter](https://opensoundmeter.com/static/manuals/v1.5.pdf) | Conservar la referencia temporal para comparar vías. Ver [Medición de dos canales](#ref:2.10). |
| Coordinar micrófonos e IEM | [Shure Wireless Workbench](https://www.shure.com/en-US/products/software/wwb) | Guardar modelo, banda, escaneo local y respaldos. Ver [RF de escenario](#ref:1.14). |
| Estimar distancia de proyección | [ProjectorCentral](https://www.projectorcentral.com/projection-calculator-pro.cfm) | Seleccionar modelo y lente; relacionar ancho, distancia y zoom. |
| Estudiar legibilidad de una pantalla | [AVIXA, tamaño de imagen](https://www.avixa.org/resources/display-image-size-calculators) | Relaciona tarea visual, tamaño del detalle y espectador más lejano. |
| Programar audio, video y señales de control | [QLab](https://qlab.app/docs/) | Lista de cues con disparo, espera, fundido y salida; probar desde qué punto se retoma tras una pausa. |
| Saber el formato real de un archivo | [MediaInfo](https://mediaarea.net/en/MediaInfo) · [ffprobe](https://ffmpeg.org/ffprobe.html) | Contenedor, códec, canales, frecuencia, duración y metadatos. |
| Medir el archivo de audio terminado | [Youlean Loudness Meter](https://youlean.co/youlean-loudness-meter/) · [FFmpeg ebur128](https://ffmpeg.org/ffmpeg-filters.html#ebur128) | Medir completo y guardar integrado, true peak y configuración. Ver [Loudness y entrega](#ref:1.9). |
| Evaluar un audiolibro para ACX | [ACX Audio Lab](https://www.acx.com/mp/audiolab) | RMS, picos, bitrate y silencios; escuchar también cortes y respiraciones. |
| Planificar salón, mesas y público | [Cvent Event Diagramming](https://www.socialtables.com/product/floor-plan-app/) | Distinguir accesos, producción y circulación. |

---
## 11. TABLAS MAESTRAS DE CONSULTA INMEDIATA (CHEAT SHEETS)

### 11.1 Matriz de interfaces y velocidades

<!-- desc: Buses de equipo, USB y Thunderbolt, video, redes, almacenamiento y audio digital: qué expresa cada cifra y de dónde sale cada distancia. -->

La cifra de cada interfaz no siempre mide lo mismo: puede ser **velocidad de línea** (bits por segundo en el cable, incluidos los de codificación), **reloj del bus**, **ancho de banda total** de varios carriles o **canales de audio** a una frecuencia de muestreo. La distancia puede venir de la **norma**, del **fabricante** (cables certificados) o de la **práctica**. Cada fila lo indica.

#### 11.1.1 Buses de equipo y control

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| UART (TTL) | Hasta 1–5 Mbps; 115,2 kbps típico | Velocidad de línea (baudios) | < 1 m, práctica (niveles lógicos sin protección) | Pines | MCU ↔ módulo |
| RS-232 | Hasta 115,2 kbps típico | Velocidad de línea | ~15 m, norma (por capacitancia del cable) | DB9 | Equipos heredados, control de proyectores |
| RS-422 | Hasta 10 Mbps | Velocidad de línea, diferencial, un emisor | 1200 m a baja velocidad, norma | DB9, bornera | Control de cámaras, máquinas de video (Sony 9-pin) |
| RS-485 | 10 Mbps en tramos cortos; 100 kbps a 1200 m | Velocidad de línea, diferencial, varios equipos | 1200 m, guía de la norma TIA-485 | Bornera, XLR en DMX | DMX, Modbus |
| I²C | 100 k / 400 k / 1 M / 3,4 Mbps | Reloj del bus (Std, Fast, Fast+, HS) | < 1 m, límite de 400 pF de la especificación | 2 hilos | Sensores, pantallas pequeñas |
| SPI | 1–80+ MHz | Reloj del bus | < 30 cm, práctica | 4 hilos | Displays, memorias, W5500 |
| MIDI 1.0 | 31,25 kbps | Velocidad de línea | 15 m, especificación MIDI | DIN-5, TRS | Control musical |
| DMX512-A | 250 kbps | Velocidad de línea (512 canales a unos 44 Hz) | ~300 m con cable de 120 Ω, práctica de fabricantes | XLR-5 | Iluminación |

#### 11.1.2 USB y Thunderbolt

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| USB 2.0 | 480 Mbps | Velocidad de línea (carga útil real ~35–40 MB/s) | 5 m, especificación | A, B, C | Interfaces de audio, MIDI |
| USB 3.2 Gen 1 | 5 Gbps | Velocidad de línea | ~3 m, práctica | A, C | Discos |
| USB 3.2 Gen 2 | 10 Gbps | Velocidad de línea | 1–2 m, práctica | A, C | SSD |
| USB 3.2 Gen 2×2 | 20 Gbps | Dos carriles | ~1 m, práctica | C | SSD rápidos |
| USB4 v1 / v2 | 40 / 80 Gbps (120 asimétrico) | Ancho de banda total | 0,8 m pasivo, cable certificado | C | Docks |
| Thunderbolt 3 / 4 | 40 Gbps | Ancho de banda total | 0,8 m (TB3 pasivo) / 2 m (TB4 pasivo), certificación | C | Interfaces de audio, docks, eGPU |
| Thunderbolt 5 | 80 Gbps (120 en modo Boost) | Ancho de banda total | ~1 m pasivo, certificación | C | Estaciones de trabajo |

#### 11.1.3 Video

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| HDMI 1.4 | 10,2 Gbps | Ancho de banda total (TMDS) | 10–15 m pasivo, práctica | Tipo A | 1080p, 4K30 |
| HDMI 2.0 | 18 Gbps | Ancho de banda total (TMDS) | 5–10 m pasivo, práctica | Tipo A | 4K60 |
| HDMI 2.1 | 48 Gbps | Ancho de banda total (FRL) | ~3–5 m pasivo, cable certificado | Tipo A | 4K120, 8K60 |
| HDMI 2.2 | 96 Gbps | Ancho de banda total | Corta, cable Ultra96 certificado | Tipo A | 4K240, 8K+ |
| DisplayPort 1.2 / 1.4 | 21,6 / 32,4 Gbps | Velocidad de línea de 4 carriles | 2–3 m pasivo, práctica | DP, mDP, USB-C | 4K60 / 4K120 con DSC |
| DisplayPort 2.1 | 40 / 54 / 80 Gbps | Velocidad de línea de 4 carriles | 1–2 m (DP80), cable certificado | DP, USB-C | 4K240 |
| 3G-SDI | 2,97 Gbps | Velocidad de línea | ~100 m, depende del cable (fabricante) | BNC 75 Ω | 1080p60 |
| 12G-SDI | 11,88 Gbps | Velocidad de línea | ~70–100 m, depende del cable (fabricante) | BNC 75 Ω | 2160p60 |
| HDBaseT 2.0 | 10,2 Gbps de video | Carga de video equivalente | 100 m, especificación | RJ45 Cat6A | Extensión AV |

#### 11.1.4 Redes y fibra

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| 100BASE-TX | 100 Mbps | Velocidad de línea | 100 m por canal, norma TIA/ISO | RJ45 Cat5e | Control |
| 1000BASE-T | 1 Gbps | Velocidad de línea | 100 m por canal, norma | RJ45 Cat5e | Dante, Art-Net, NDI |
| 2.5G / 5GBASE-T | 2,5 / 5 Gbps | Velocidad de línea | 100 m, norma (Cat5e/Cat6) | RJ45 | Switches modernos |
| 10GBASE-T | 10 Gbps | Velocidad de línea | 55 m Cat6 / 100 m Cat6A, norma | RJ45 | NDI multicanal, NAS |
| 10GBASE-SR / LR | 10 Gbps | Velocidad de línea | 300–400 m OM3/OM4 / 10 km OS2, norma | LC, SFP+ | Backbone |

#### 11.1.5 Almacenamiento interno

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| SATA III | 6 Gbps | Velocidad de línea (~550 MB/s útiles) | 1 m, especificación | SATA | SSD y HDD |
| PCIe 4.0 ×4 | ≈ 7,9 GB/s | Carga útil por sentido | Interno | M.2 | NVMe |

#### 11.1.6 Audio digital

| Interfaz | Cifra nominal | Qué expresa | Distancia y origen | Conector | Uso |
|---|---|---|---|---|---|
| AES3 | 2 canales | Canales por cable (hasta 192 kHz) | ~100 m con cable de 110 Ω, práctica recomendada por AES | XLR | Audio digital profesional |
| ADAT | 8 canales a 48 kHz (4 a 96 kHz con S/MUX) | Canales | ~10 m en fibra plástica, práctica | TOSLINK | Expansión de entradas |
| MADI (AES10) | 64 canales a 48 kHz | Canales | 100 m coaxial, norma; ~2 km fibra multimodo | BNC, SC | Multipista |
| AES50 | 48 × 48 canales a 48 kHz por puerto | Canales | 100 m Cat5e, fabricante | etherCON | X32, M32, WING |
| Dante | Hasta 512 × 512 según el equipo | Canales (los define el chip o la tarjeta) | 100 m por tramo de cobre, norma Ethernet | RJ45 | Audio sobre IP |

### 11.2 Grado de protección IP (IEC 60529)

<!-- desc: Qué significan los dos dígitos del grado IP frente a polvo y agua. -->

**Primer dígito — sólidos**

| Dígito | Protección |
|---|---|
| 0 | Sin protección |
| 1 | Objetos > 50 mm (dorso de la mano) |
| 2 | Objetos > 12,5 mm (dedos) |
| 3 | Objetos > 2,5 mm (herramientas, cables gruesos) |
| 4 | Objetos > 1 mm (alambres finos) |
| 5 | Protegido contra polvo (entrada limitada, sin daño) |
| 6 | Hermético al polvo |
| X | No ensayado |

**Segundo dígito — líquidos**

| Dígito | Protección |
|---|---|
| 0 | Sin protección |
| 1 | Goteo vertical |
| 2 | Goteo con inclinación de hasta 15° |
| 3 | Lluvia/rociado hasta 60° de la vertical |
| 4 | Salpicaduras desde cualquier dirección |
| 5 | Chorros de agua (boquilla 6,3 mm) |
| 6 | Chorros potentes (boquilla 12,5 mm) |
| 7 | Inmersión temporal hasta 1 m durante 30 min |
| 8 | Inmersión continua más allá de 1 m (condiciones del fabricante) |
| 9 / 9K | Chorros a alta presión y alta temperatura (limpieza industrial) |
| X | No ensayado |

**Ejemplos**: IP20 (equipo interior, rack) · IP44 (toma exterior bajo techo) · IP54 (trasera de pantalla LED outdoor) · **IP65** (luminaria y pantalla outdoor; powerCON TRUE1 TOP) · IP66 · IP67 (sumergible temporal; celulares) · IP68 (sumergible continuo) · IP69K (lavado a presión).
**Complemento IK (IEC 62262, impacto)**: IK00 (sin protección) … IK06 (1 J) · IK07 (2 J) · IK08 (5 J) · IK09 (10 J) · **IK10 (20 J)**.

### 11.3 Tabla de pixel pitch LED

<!-- desc: Píxeles por metro cuadrado y distancias de visión según el pitch. -->
Ver 3.2.1 (incluye píxeles/m², resolución por gabinete, distancias mínima/óptima/retina).

### 11.4 Referencia rápida de decibeles

<!-- desc: Equivalencias rápidas de decibeles en potencia y tensión, y suma de niveles. -->

| ΔdB | Razón de potencia | Razón de voltaje/presión |
|---|---|---|
| +1 | 1,26× | 1,12× |
| **+3** | **2×** | 1,41× |
| **+6** | 4× | **2×** |
| **+10** | 10× | 3,16× |
| +20 | 100× | 10× |
| +40 | 10 000× | 100× |
| +60 | 1 000 000× | 1000× |
| −3 | 0,5× | 0,71× |
| −6 | 0,25× | 0,5× |

| Fórmula / regla | Valor |
|---|---|
| Potencia | dB = 10·log10(P2/P1) |
| Voltaje / presión | dB = 20·log10(V2/V1) |
| Percepción de sonoridad | **+10 dB ≈ el doble de sonoridad percibida** |
| Dos fuentes iguales incoherentes | +3 dB |
| Dos fuentes iguales coherentes en fase | +6 dB (en fase perfecta) |
| Duplicar la distancia (fuente puntual) | −6 dB |
| Duplicar la distancia (fuente lineal, campo cercano) | −3 dB |
| Duplicar la potencia del amplificador | +3 dB |
| Suma de N fuentes iguales incoherentes | +10·log10(N) dB |
| Suma de niveles distintos | L = 10·log10(Σ 10^(Li/10)) |

| Unidad | Referencia |
|---|---|
| dB SPL | 20 µPa (0 dB SPL); **94 dB SPL = 1 Pa**; 114 dB = 10 Pa |
| dBu | 0,775 V RMS |
| dBV | 1 V RMS |
| dBm | 1 mW (en 600 Ω = 0,775 V) |
| dBW | 1 W |
| dBFS | Escala completa digital |
| dBTP | True peak respecto a escala completa |
| LUFS / LKFS | Sonoridad integrada (BS.1770) |
| dBA / dBC / dBZ | SPL con ponderación A / C / Z |

**Niveles de SPL de referencia**: umbral de audición 0 dB · biblioteca 30–40 · conversación 60 · tráfico 70–85 · discoteca 100 · concierto de rock 105–115 · umbral de dolor 120–130 dB SPL.

**Longitud de onda (c = 343 m/s)**: 20 Hz = 17,15 m · 50 Hz = 6,86 m · 100 Hz = 3,43 m · 250 Hz = 1,37 m · 500 Hz = 68,6 cm · 1 kHz = 34,3 cm · 2 kHz = 17,2 cm · 5 kHz = 6,9 cm · 10 kHz = 3,4 cm · 20 kHz = 1,7 cm.

### 11.5 Tabla de calibres AWG ↔ mm² (cobre)

<!-- desc: Calibres AWG, sección en mm² y corriente orientativa en cobre. -->

| AWG | Diámetro (mm) | Sección (mm²) | Resistencia (Ω/km a 20 °C) | Ampacidad 60 °C | 75 °C | 90 °C | Uso típico |
|---|---|---|---|---|---|---|---|
| 24 | 0,51 | 0,205 | 84,2 | — | — | — | Datos (Cat5e/6) |
| 22 | 0,64 | 0,326 | 52,9 | — | — | — | Señal, cable DMX/mic |
| 20 | 0,81 | 0,518 | 33,3 | — | — | — | Señal, LED de baja corriente |
| 18 | 1,02 | 0,823 | 20,9 | — | — | 14 A | Cables IEC ligeros, altavoz corto |
| 16 | 1,29 | 1,31 | 13,2 | — | — | 18 A | Altavoz (< 15 m a 8 Ω), cables de equipo |
| **14** | 1,63 | **2,08** | 8,28 | **15 A** | 20 A | 25 A | Circuitos de 15 A, altavoz largo |
| **12** | 2,05 | **3,31** | 5,21 | **20 A** | 25 A | 30 A | **Circuitos de 20 A**, altavoz de potencia |
| **10** | 2,59 | **5,26** | 3,28 | **30 A** | 35 A | 40 A | Circuitos de 30 A |
| 8 | 3,26 | 8,37 | 2,06 | 40 A | 50 A | 55 A | Alimentadores |
| 6 | 4,11 | 13,3 | 1,30 | 55 A | 65 A | 75 A | Alimentadores de distro |
| 4 | 5,19 | 21,2 | 0,815 | 70 A | 85 A | 95 A | Alimentadores |
| 2 | 6,54 | 33,6 | 0,513 | 95 A | 115 A | 130 A | Acometidas |
| 1/0 | 8,25 | 53,5 | 0,323 | 125 A | 150 A | 170 A | Feeders / Camlock |
| 2/0 | 9,27 | 67,4 | 0,256 | 145 A | 175 A | 195 A | — |
| 4/0 | 11,7 | 107 | 0,161 | 195 A | 230 A | 260 A | Grandes alimentadores |

- Ampacidad según tabla NEC 310.16 / NTC 2050 (≤ 3 conductores portadores en canalización, 30 °C ambiente). **Protección máxima** para 14/12/10 AWG: 15/20/30 A respectivamente, aunque la tabla permita más. Aplicar factores de corrección por temperatura y agrupamiento. Cables de cordón flexible (SJOOW, H07RN-F) tienen tablas propias.
- **Equivalencias métricas comunes**: 1,5 mm² ≈ 16 AWG · 2,5 mm² ≈ 14–13 AWG · 4 mm² ≈ 12–11 AWG · 6 mm² ≈ 10 AWG · 10 mm² ≈ 8 AWG · 16 mm² ≈ 6 AWG.
- **Cable de altavoz**: mantener la resistencia total del cable (ida y vuelta) < 5 % de la impedancia de la carga para conservar factor de amortiguamiento y perder < ~0,5 dB. Pérdida (dB) = 20·log10(Z / (Z + R_cable)).

| Longitud (ida) | Carga 8 Ω | Carga 4 Ω |
|---|---|---|
| ≤ 10 m | 16 AWG | 14 AWG |
| 10–25 m | 14 AWG | 12 AWG |
| 25–50 m | 12 AWG | 10 AWG |
| > 50 m | 10 AWG o amplificación cercana / línea 70–100 V | 8 AWG o reubicar amplificadores |

### 11.6 Pinouts de conectores

<!-- desc: Tabla de pinouts y acceso a los diagramas interactivos. -->

Versión interactiva con diagramas: [abrir Pinouts de conectores](#/pin).


**XLR-3 (vista frontal del macho, pines)**: 1 = masa/malla · 2 = vivo (+) · 3 = frío (−).

**TRS 6,35 mm**: Tip = vivo / Izq · Ring = frío / Der · Sleeve = masa. Inserto de consola: Tip = envío, Ring = retorno (confirmar en manual).

**DMX XLR-5**: 1 = común (malla) · 2 = Data 1− · 3 = Data 1+ · 4 = Data 2− (opcional) · 5 = Data 2+ (opcional). DMX XLR-3 (no estándar): 1 = común · 2 = Data− · 3 = Data+.

**RJ45 T568B** (pestaña abajo, contactos hacia ti, pin 1 a la izquierda):

| Pin | T568B | T568A | Función 10/100 | PoE Modo A | PoE Modo B |
|---|---|---|---|---|---|
| 1 | Blanco-naranja | Blanco-verde | TX+ | V+ (o V−) | — |
| 2 | Naranja | Verde | TX− | V+ | — |
| 3 | Blanco-verde | Blanco-naranja | RX+ | V− | — |
| 4 | Azul | Azul | (1000BASE-T) | — | V+ |
| 5 | Blanco-azul | Blanco-azul | (1000BASE-T) | — | V+ |
| 6 | Verde | Naranja | RX− | V− | — |
| 7 | Blanco-café | Blanco-café | (1000BASE-T) | — | V− |
| 8 | Café | Café | (1000BASE-T) | — | V− |

**USB-C (resumen)**: GND (A1, A12, B1, B12) · VBUS (A4, A9, B4, B9) · CC1 (A5) / CC2 (B5) · D+ (A6, B6) / D− (A7, B7) · SBU1 (A8) / SBU2 (B8) · SuperSpeed TX/RX (A2, A3, A10, A11, B2, B3, B10, B11). Dispositivo de 5 V: 5,1 kΩ de CC1 y CC2 a GND.

**TRRS CTIA**: Tip = Izq · Ring1 = Der · Ring2 = Masa · Sleeve = Mic. **OMTP**: Tip = Izq · Ring1 = Der · Ring2 = Mic · Sleeve = Masa.

**Speakon NL4**: 1+ / 1− (graves o rango completo) · 2+ / 2− (agudos en biamplificación).

**MIDI DIN-5 (OUT)**: 2 = malla · 4 = +5 V (vía 220 Ω) · 5 = datos (vía 220 Ω) · 1 y 3 sin uso.

**DB25 Tascam/AES59**: ver 1.5.1.

### 11.7 Guía de decisión rápida ("¿qué formato o protocolo elijo?")

<!-- desc: Qué formato, protocolo o conector elegir según la tarea. -->

| Escenario | Elección recomendada | Por qué |
|---|---|---|
| Imprimir una pieza 3D | **3MF** (o STL si el slicer no acepta 3MF) | Unidades y configuración incluidas |
| Enviar una pieza a otro programa CAD o a un taller | **STEP** | Sólido exacto, universal |
| Cortar en láser o CNC 2D | **DXF** (polilíneas cerradas, mm) o **SVG** | Universal en CAM/láser |
| Entregar un master de audio para distribución | **WAV 24 bit / 44,1 o 48 kHz**, −1 dBTP, loudness según destino | Sin pérdidas; la plataforma codifica |
| Entregar un master para CD | WAV 16 bit / 44,1 kHz con dither, o DDP | Formato Red Book |
| Entregar stems a un mezclador | WAV 24 bit, mismo punto de inicio, misma fs, sin procesar el bus | Reimportación directa |
| Compartir audio por mensaje/web | AAC 256 kbps o MP3 320 kbps; Opus para voz | Tamaño/compatibilidad |
| Archivo de audio a largo plazo | **FLAC** (o BWF con metadatos) | Sin pérdida, abierto |
| Grabación multipista de un show desde consola | Dante Virtual Soundcard/USB/MADI → **BWF/WAV 48 kHz 24 bit** en REAPER | Robusto y ligero |
| Red de audio de escenario | **Dante** (ecosistema más amplio) · AVB/Milan (sistemas L-Acoustics/d&b/Meyer) · AES50 (Behringer/Midas) | Según consola y sistema |
| Interoperar marcas distintas de AoIP | **AES67** | Estándar abierto |
| Iluminación por red | **sACN** (multicast, prioridades, merge) o **Art-Net** (máxima compatibilidad) | sACN escala mejor |
| Iluminación de pocos equipos sin red | DMX512 por cable (XLR-5, terminado) | Simple y fiable |
| Video en vivo en LAN entre computadores | **NDI** | Sin capturadoras |
| Video a larga distancia por internet | **SRT** | Corrección de errores, cifrado |
| Streaming a YouTube/Twitch | **RTMP(S)** o SRT/WHIP si la plataforma lo admite | Estándar de ingesta |
| Video de cámaras broadcast a switcher | **SDI (3G/12G)** | Robusto, larga distancia |
| Señal de PC a pantalla LED/proyector a > 15 m | HDMI óptico (AOC), HDBaseT o SDI con conversores | Cobre no alcanza |
| Edición de video | ProRes 422 / DNxHR HQ (proxies si el equipo es lento) | Intra-frame, fluido |
| Entrega de video en web | **MP4 H.264** (compatibilidad) o AV1/HEVC (eficiencia) + AAC | Universal |
| Imagen web | **WebP/AVIF** (fotos), **SVG** (logos/íconos), PNG (capturas) | Ligero y nítido |
| Imagen para imprenta | PDF/X o TIFF en CMYK, 300 ppp, con sangrado | Requisitos de preimpresión |
| Documento que no debe cambiar | **PDF** (PDF/A para archivo) | Diseño fijo |
| Notas técnicas personales | **Markdown** (Obsidian) | Portátil, a prueba de futuro |
| Documento académico con ecuaciones | **LaTeX** (Overleaf) o Typst | Calidad tipográfica |
| Datos para una app web | **JSON** | Nativo en JavaScript |
| Datos analíticos grandes | **Parquet** + DuckDB/Polars | Rápido y compacto |
| Configuración legible | YAML o TOML | Comentarios y claridad |
| Base de datos local de una app de escritorio | **SQLite** | Sin servidor |
| Publicar esta enciclopedia | Sitio estático (HTML/CSS/JS) en **GitHub Pages / Cloudflare Pages** + PWA offline | Gratis y accesible en celular/iPad |

### 11.8 Fórmulas esenciales

<!-- desc: Accesos a las fórmulas por materia. -->

Las fórmulas están en su propia sección, con notación matemática, variables y notas desplegables:

- [Audio digital y DSP](#ref:13.12) · [Acústica arquitectónica](#ref:13.13) · [Aislamiento y control de ruido](#ref:13.14) · [Acústica ambiental y ocupacional](#ref:13.15)
- [Electroacústica y altavoces](#ref:13.16) · [Sonido en vivo y sistemas](#ref:13.17) · [Ondas y acústica física](#ref:13.7)
- [Circuitos DC](#ref:13.9) · [Circuitos AC y filtros](#ref:13.10) · [Electrónica analógica](#ref:13.11) · [Electricidad y magnetismo](#ref:13.8)
- [Álgebra lineal](#ref:13.2) · [Cálculo](#ref:13.3) · [Cálculo multivariado](#ref:13.4) · [Ecuaciones diferenciales y Laplace](#ref:13.5) · [Física](#ref:13.6)

---

## 12. NORMATIVAS

### 12.1 Organismos de normalización

<!-- desc: Quién publica cada norma: ISO, IEC, AES, SMPTE, ESTA, ICONTEC y más. -->

> Las normas se revisan periódicamente: antes de un informe técnico o una licitación, verifica la edición vigente con el organismo emisor (ISO, IEC, AES, ITU, ICONTEC, ministerios).

| Organismo | Ámbito | Normas relevantes |
|---|---|---|
| **ISO** | Normas internacionales | Acústica de salas (3382), aislamiento (717, 10140, 16283), absorción (354), ruido ambiental (1996, 9613), curvas isofónicas (226) |
| **IEC** | Electrotecnia internacional | Equipos de audio (60268), sonómetros (61672), filtros de octava (61260), phantom (61938), IP (60529), seguridad de equipos AV (62368-1) |
| **AES** (Audio Engineering Society) | Audio profesional | AES3, AES5, AES10, AES11, AES17, AES50, AES67, AES70 |
| **ITU** (UIT) | Telecomunicaciones y radiodifusión | ITU-R BS.1770 (sonoridad), BS.775 y BS.2051 (configuraciones de altavoces), BT.709, BT.2020, BT.2100 |
| **EBU** | Radiodifusión europea | R128, Tech 3341–3344, Tech 3285 (BWF) |
| **SMPTE** | Cine y televisión | ST 12 (timecode), SDI, ST 2110, ST 2084 (PQ) |
| **ANSI / ASA / ASTM** | Normas de EE. UU. | S12.60 (aulas), C423, E90, E413 (STC) |
| **ESTA** (ANSI E1) | Tecnología del entretenimiento | DMX512-A, RDM, sACN, truss, polipastos |
| **IEEE / TIA** | Redes y electrónica | 802.3 (Ethernet, PoE), 1588 (PTP), TIA-568 |
| **CEN / CENELEC** | Normas europeas (EN) | EN 54 (alarma por voz), EN 50849, EN 17206 |
| **ICONTEC** (Colombia) | Normas técnicas colombianas | NTC 2050, adopciones NTC-ISO/IEC |
| **MinAmbiente** (Colombia) | Ruido ambiental | Res. 0627 de 2006 |
| **MinTrabajo / MinSalud** (Colombia) | Salud ocupacional | Res. 1792 de 1990, Res. 2844 de 2007 (guías GATISO) |
| **MinEnergía** (Colombia) | Reglamentos técnicos | RETIE, RETILAP |
| **ANE** (Colombia) | Espectro radioeléctrico | Bandas para micrófonos inalámbricos y Wi-Fi |
| **OMS** (WHO) | Salud pública | Guías de ruido ambiental, escucha segura |

### 12.2 Acústica de salas y recintos

<!-- desc: Medición de parámetros de salas, acústica de aulas, oficinas abiertas y espacios por uso. -->

::: ficha ISO 3382-1
titulo: Medición de parámetros acústicos de salas — Salas de espectáculos
organismo: ISO
resumen: Define cómo medir el tiempo de reverberación y los parámetros derivados de la respuesta al impulso en teatros, auditorios y salas de concierto.
---
Parámetros: T20/T30, EDT, claridad C80 y C50, definición D50, tiempo central Ts, fuerza sonora G, fracción de energía lateral (LF, LFC) e IACC. Especifica fuentes omnidireccionales, número mínimo de posiciones de fuente y micrófono, condiciones (sala ocupada o vacía) y presentación de resultados por bandas de octava.
:::

::: ficha ISO 3382-2
titulo: Tiempo de reverberación en salas ordinarias
organismo: ISO
resumen: Métodos de control, ingeniería y precisión para medir el T60 en aulas, oficinas, viviendas y recintos comunes.
---
Admite el método del ruido interrumpido y el de la respuesta impulsiva integrada (Schroeder). Los tres grados de exactitud difieren en el número de posiciones y bandas. Es la referencia habitual para informes de acondicionamiento acústico.
:::

::: ficha ISO 3382-3
titulo: Oficinas de planta abierta
organismo: ISO
resumen: Mide cómo decae la voz con la distancia en oficinas abiertas para evaluar privacidad y distracción.
---
Parámetros: tasa de decaimiento espacial de la voz por duplicación de distancia (D2,S), nivel de voz a 4 m (Lp,A,S,4m), distancia de distracción rD (STI = 0,50) y distancia de privacidad rP (STI = 0,20).
:::

::: ficha ISO 22955
titulo: Calidad acústica de espacios de oficina abiertos
organismo: ISO
resumen: Recomendaciones de diseño acústico para oficinas abiertas según el tipo de actividad (concentración, colaboración, atención telefónica).
:::

::: ficha ISO 23591
titulo: Criterios de calidad acústica para salas de ensayo musical
organismo: ISO
resumen: Requisitos de volumen, tiempo de reverberación y ruido de fondo para salas de ensayo y práctica según el tipo de música (acústica o amplificada) y el tamaño del ensamble.
:::

::: ficha ISO 354
titulo: Medición de la absorción acústica en cámara reverberante
organismo: ISO
resumen: Método de laboratorio para obtener el coeficiente de absorción αs de materiales y la absorción de objetos (butacas, personas, paneles).
:::

::: ficha ISO 11654
titulo: Absorbentes acústicos para edificios — Clasificación
organismo: ISO
resumen: Convierte los coeficientes por banda en un índice único αw y en clases de absorción A (≥ 0,90) a E.
:::

::: ficha ISO 17497
titulo: Coeficientes de dispersión y de difusión de superficies
organismo: ISO
resumen: Parte 1: coeficiente de dispersión (scattering) en incidencia aleatoria; parte 2: coeficiente de difusión direccional en campo libre. Caracteriza difusores.
:::

::: ficha ISO 18233
titulo: Nuevos métodos de medición en acústica de edificios y salas
organismo: ISO
resumen: Reglas para usar barridos sinusoidales y secuencias MLS en lugar de ruido, con requisitos de linealidad e invariancia temporal.
:::

::: ficha ASTM C423
titulo: Absorción sonora y coeficientes en cámara reverberante
organismo: ASTM
resumen: Equivalente estadounidense de ISO 354; de sus resultados salen el NRC y el SAA que publican los fabricantes.
:::

::: ficha ANSI/ASA S12.60-1
titulo: Criterios acústicos para aulas
organismo: ANSI/ASA
resumen: Fija para aulas un ruido de fondo máximo de 35 dBA y un T60 máximo de 0,6 s (≤ 283 m³) o 0,7 s (283–566 m³), sin ocupación.
:::

::: ficha DIN 18041
titulo: Audibilidad en salas pequeñas y medianas
organismo: DIN
resumen: Norma alemana muy usada como referencia de diseño: T60 objetivo según el volumen y el uso (música, palabra, enseñanza, inclusión) para aulas, salas de reunión y espacios comunes.
:::

::: ficha ANSI/ASA S12.2
titulo: Criterios para evaluar el ruido en recintos
organismo: ANSI/ASA
resumen: Curvas NC y RNC para especificar el ruido de fondo admisible de climatización e instalaciones según el uso (estudios NC 15–20, oficinas NC 30–40).
:::

### 12.3 Aislamiento acústico en edificios

<!-- desc: Índices de aislamiento, ensayos en laboratorio y en obra, y predicción. -->

::: ficha ISO 717-1
titulo: Evaluación del aislamiento a ruido aéreo
organismo: ISO
resumen: Calcula los índices de un solo número Rw, R'w, DnT,w y los términos de adaptación espectral C (ruido rosa) y Ctr (tráfico, graves).
:::

::: ficha ISO 717-2
titulo: Evaluación del aislamiento a ruido de impacto
organismo: ISO
resumen: Índices Ln,w y L'nT,w (menor es mejor) y término CI para pisadas y golpes sobre forjados.
:::

::: ficha ISO 10140
titulo: Medición en laboratorio del aislamiento de elementos
organismo: ISO
resumen: Serie (partes 1 a 5) para medir el índice de reducción R de muros, puertas y ventanas y el ruido de impacto de suelos en laboratorio. Reemplazó a ISO 140-3 y 140-6.
:::

::: ficha ISO 16283
titulo: Medición in situ del aislamiento acústico
organismo: ISO
resumen: Mediciones en obra: parte 1 ruido aéreo entre recintos, parte 2 impacto, parte 3 fachadas. Reemplazó a ISO 140-4, -5 y -7.
:::

::: ficha ISO 12354
titulo: Estimación del comportamiento acústico de edificios
organismo: ISO
resumen: Modelos de cálculo para predecir el aislamiento de un edificio a partir de sus elementos, incluidas las transmisiones por flancos; la parte 6 trata la absorción en recintos.
:::

::: ficha ASTM E90 / E413
titulo: Pérdida por transmisión en laboratorio y clase STC
organismo: ASTM
resumen: E90 mide la pérdida por transmisión de un elemento; E413 la resume en el índice STC (Sound Transmission Class), el equivalente estadounidense del Rw.
:::

::: ficha ASTM E336 / E1332
titulo: Aislamiento en obra (NIC, ASTC) y clase OITC
organismo: ASTM
resumen: E336 mide el aislamiento entre recintos en campo; E1332 define el OITC, más representativo para ruido exterior de tráfico y aviones.
:::

::: ficha ASTM E492 / E989
titulo: Ruido de impacto y clase IIC
organismo: ASTM
resumen: Medición con máquina de impactos y cálculo del IIC (Impact Insulation Class); a diferencia de Ln,w, un IIC mayor indica mejor aislamiento.
:::

### 12.4 Ruido ambiental

<!-- desc: Resolución 0627 con sus tablas, Ley 2450, normas ISO de medición y propagación, y guías de la OMS. -->

::: ficha Resolución 0627 de 2006
titulo: Norma nacional de emisión de ruido y ruido ambiental
organismo: MinAmbiente (Colombia)
resumen: Fija los estándares máximos de emisión de ruido de las fuentes y de ruido ambiental por sectores, los horarios, el procedimiento de medición y las correcciones K.
---
**Horarios**: diurno de 7:01 a 21:00 y nocturno de 21:01 a 7:00.

**Tabla 1 — emisión de ruido, dB(A) día / noche** (principales subsectores):

| Sector | Subsector | Día | Noche |
|---|---|---|---|
| A. Tranquilidad y silencio | Hospitales, bibliotecas, guarderías, sanatorios, hogares geriátricos | 55 | 50 |
| B. Tranquilidad y ruido moderado | Residencial y hotelería; universidades y colegios; parques urbanos | 65 | 55 |
| C. Ruido intermedio restringido | Industria, zonas portuarias y francas | 75 | 75 |
| C | Comercio (bares, discotecas, restaurantes, gimnasios…) | 70 | 60 |
| C | Oficinas | 65 | 55 |
| C | Parques mecánicos y espectáculos públicos al aire libre | 80 | 75 |
| D. Suburbano o rural | Residencial suburbana | 55 | 50 |

**Tabla 2 — ruido ambiental, dB(A) día / noche**: A 55/45 · B 65/50 · C industria 75/70, comercio 70/55, oficinas 65/50, vías principales y espectáculos 80/70 · D residencial suburbana 55/45.

**Correcciones** (se aplica solo la mayor): impulsividad KI y tonalidad KT de 0, 3 o 6 dB; bajas frecuencias KS +5 dB de día y +8 dB de noche; horario KR +10 dB de noche. Se compara el nivel corregido LRAeq,T. Cuando una emisión afecta un sector vecino más restrictivo, aplica el estándar más restrictivo.

Verifica las celdas en el texto oficial: algunas versiones publicadas omiten subsectores (institucional, rural).
:::

::: ficha Decreto 948 de 1995 / Decreto 1076 de 2015
titulo: Protección y control de la calidad del aire (incluye ruido)
organismo: Gobierno de Colombia
resumen: Reglamenta la emisión de ruido de fuentes fijas y móviles, el uso de altoparlantes y las zonas de silencio. Hoy está compilado en el Decreto Único Reglamentario del Sector Ambiente (1076 de 2015).
:::

::: ficha Ley 1801 de 2016
titulo: Código Nacional de Seguridad y Convivencia Ciudadana
organismo: Congreso de Colombia
resumen: Tipifica como comportamientos contrarios a la convivencia los ruidos que afectan la tranquilidad de las personas y fija medidas correctivas (multas, suspensión de actividades).
:::

::: ficha ISO 1996-1
titulo: Ruido ambiental — Magnitudes básicas y evaluación
organismo: ISO
resumen: Define los descriptores (LAeq, Lden, nivel de evaluación) y las correcciones por tonalidad, impulsividad y periodo del día.
:::

::: ficha ISO 1996-2
titulo: Ruido ambiental — Determinación de niveles de presión sonora
organismo: ISO
resumen: Procedimientos de medición en exteriores, condiciones meteorológicas, corrección por ruido residual y cálculo de incertidumbre.
:::

::: ficha ISO 9613-1
titulo: Atenuación del sonido en exteriores — Absorción atmosférica
organismo: ISO
resumen: Coeficientes de absorción del aire en dB/km en función de la frecuencia, la temperatura, la humedad y la presión.
:::

::: ficha ISO 9613-2
titulo: Atenuación del sonido en exteriores — Método general de cálculo
organismo: ISO
resumen: Modelo de ingeniería para predecir niveles a distancia sumando divergencia, absorción del aire, efecto del suelo, barreras y otros términos.
:::

::: ficha Directiva 2002/49/CE
titulo: Evaluación y gestión del ruido ambiental (END)
organismo: Unión Europea
resumen: Obliga a elaborar mapas estratégicos de ruido con Lden y Lnight y planes de acción en grandes ciudades y ejes de transporte; métodos comunes CNOSSOS-EU.
:::

::: ficha Guías de ruido ambiental OMS (2018)
titulo: Environmental Noise Guidelines for the European Region
organismo: OMS
resumen: Niveles recomendados para proteger la salud: tráfico 53 dB Lden / 45 dB Lnight, ferrocarril 54/44, aviones 45/40, eólico 45 dB Lden y ocio 70 dB LAeq,24h promedio anual.
:::

::: ficha Ley 2450 de 2025
titulo: Ley contra el ruido: política de calidad acústica
organismo: Congreso de Colombia
resumen: Fija objetivos, lineamientos y competencias de entes territoriales, autoridades ambientales y de policía para formular la política nacional de calidad acústica (ruido y vibraciones).
---
Sancionada el 4 de marzo de 2025. Ordenó crear la política nacional en doce meses; en 2026 un tribunal de Santander ordenó al Gobierno acelerar su expedición. La Res. 0627 de 2006 sigue siendo la referencia de límites mientras la nueva política se reglamenta. Texto en el [Gestor Normativo](https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=259638).
:::

### 12.5 Ruido ocupacional y escucha segura

<!-- desc: Exposición laboral al ruido en Colombia y el mundo, protectores auditivos y escucha segura en eventos. -->

::: ficha Resolución 1792 de 1990
titulo: Valores límite permisibles para exposición ocupacional al ruido
organismo: MinTrabajo / MinSalud (Colombia)
resumen: Fija 85 dBA para 8 horas y reduce el tiempo a la mitad cada 5 dB: 90 dBA 4 h, 95 dBA 2 h, 100 dBA 1 h, 105 dBA 30 min, 110 dBA 15 min, 115 dBA 7,5 min.
---
Algunas compilaciones normativas oficiales la registran como derogada tácitamente por la Resolución 2844 de 2007, que adoptó las Guías de Atención Integral (GATISO), entre ellas la de hipoacusia neurosensorial inducida por ruido (GATI-HNIR), que toma como referencia 85 dBA en 8 h con tasa de intercambio de 3 dB. Confirma el criterio que exige la ARL o la entidad de control.
:::

::: ficha Resolución 2844 de 2007 (GATI-HNIR)
titulo: Guías de atención integral en salud ocupacional
organismo: MinProtección Social (Colombia)
resumen: Adopta las guías GATISO; la de hipoacusia por ruido orienta la vigilancia epidemiológica, la audiometría y el control de la exposición en las empresas.
:::

::: ficha Resolución 8321 de 1983
titulo: Protección y conservación de la audición
organismo: MinSalud (Colombia)
resumen: Primera norma colombiana sobre ruido y salud auditiva; varios de sus límites ambientales fueron reemplazados por la Res. 0627 de 2006.
:::

::: ficha ISO 9612
titulo: Determinación de la exposición al ruido en el trabajo
organismo: ISO
resumen: Estrategias de medición por tarea, por puesto o de jornada completa para calcular LEX,8h y su incertidumbre.
:::

::: ficha ISO 1999
titulo: Estimación de la pérdida auditiva inducida por ruido
organismo: ISO
resumen: Relaciona la exposición acumulada con el desplazamiento permanente del umbral auditivo esperado en una población.
:::

::: ficha ISO 4869
titulo: Protectores auditivos — Atenuación
organismo: ISO
resumen: Métodos para medir la atenuación de tapones y orejeras y calcular los índices SNR y HML que figuran en sus empaques.
:::

::: ficha OSHA 29 CFR 1910.95
titulo: Exposición ocupacional al ruido (EE. UU.)
organismo: OSHA
resumen: Límite legal de 90 dBA en 8 h con tasa de intercambio de 5 dB y nivel de acción de 85 dBA para el programa de conservación auditiva.
:::

::: ficha NIOSH REL
titulo: Límite de exposición recomendado
organismo: NIOSH
resumen: Criterio más protector: 85 dBA en 8 h con intercambio de 3 dB (88 dBA 4 h, 91 dBA 2 h, 100 dBA 15 min).
:::

::: ficha Directiva 2003/10/CE
titulo: Exposición de los trabajadores al ruido (UE)
organismo: Unión Europea
resumen: Valores de acción de 80 y 85 dB(A) y valor límite de 87 dB(A) considerando el protector; picos de 135, 137 y 140 dB(C).
:::

::: ficha Estándar OMS de escucha segura en locales y eventos (2022)
titulo: Global standard for safe listening venues and events
organismo: OMS
resumen: Limita el nivel promedio a 100 dB LAeq,15min y pide monitoreo calibrado, mezcla optimizada, protectores para el público, zonas de descanso y formación del personal.
:::

::: ficha UIT-T H.870 (OMS-UIT)
titulo: Dispositivos y sistemas de escucha segura
organismo: UIT / OMS
resumen: Requisitos para audífonos y reproductores personales: medir la dosis sonora semanal (referencia 1,6 Pa²·h, equivalente a 80 dBA durante 40 h) y alertar al usuario.
:::

### 12.6 Medición e instrumentación acústica

<!-- desc: Sonómetros, calibradores, filtros de banda y micrófonos de medición. -->

::: ficha IEC 61672
titulo: Sonómetros
organismo: IEC
resumen: Especifica sonómetros clase 1 y clase 2 (tolerancias), ponderaciones frecuenciales A, C, Z y temporales F, S, I, ensayos de modelo y verificación periódica.
:::

::: ficha IEC 60942
titulo: Calibradores acústicos
organismo: IEC
resumen: Requisitos para los calibradores (típicamente 94 o 114 dB a 1 kHz) que se usan para ajustar el sonómetro antes y después de cada medición.
:::

::: ficha IEC 61260-1
titulo: Filtros de banda de octava y fracción de octava
organismo: IEC
resumen: Define las frecuencias centrales, los límites de banda y las clases de tolerancia de los filtros de octava y tercio de octava.
:::

::: ficha IEC 61094
titulo: Micrófonos de medición
organismo: IEC
resumen: Micrófonos patrón de laboratorio y de trabajo, sus tipos de respuesta (campo libre, presión, incidencia aleatoria) y su calibración.
:::

::: ficha IEC 61252
titulo: Dosímetros personales de ruido
organismo: IEC
resumen: Especificaciones de los medidores de exposición que porta el trabajador durante la jornada.
:::

::: ficha ISO 3740–3747
titulo: Determinación del nivel de potencia acústica de fuentes
organismo: ISO
resumen: Serie de métodos por presión sonora: precisión en cámara reverberante (3741) y anecoica (3745), ingeniería sobre plano reflectante (3744), control (3746) e in situ (3747).
:::

::: ficha ISO 9614
titulo: Potencia acústica por intensimetría
organismo: ISO
resumen: Mide la potencia de una fuente con sonda de intensidad, útil en presencia de ruido de otras fuentes.
:::

::: ficha ISO 226
titulo: Curvas normales de igual sonoridad
organismo: ISO
resumen: Niveles de presión que se perciben igual de sonoros en función de la frecuencia (fonios); base de las ponderaciones y de la psicoacústica.
:::

::: ficha ISO 532
titulo: Métodos de cálculo de la sonoridad
organismo: ISO
resumen: Parte 1 método de Zwicker y parte 2 método de Moore-Glasberg, para expresar la sonoridad en sonios.
:::

::: ficha ISO/IEC 17025
titulo: Competencia de laboratorios de ensayo y calibración
organismo: ISO/IEC
resumen: Requisitos para laboratorios acreditados (en Colombia lo acredita la ONAC); exigida a menudo en estudios de ruido oficiales.
:::

::: ficha GUM (JCGM 100)
titulo: Guía para la expresión de la incertidumbre de medida
organismo: JCGM / BIPM
resumen: Método estándar para combinar fuentes de incertidumbre (tipo A y B) y reportar incertidumbre expandida con factor de cobertura.
:::

### 12.7 Audio profesional, interfaces y archivos

<!-- desc: Interfaces AES, MADI, AES67, sincronía, archivos BWF y ADM, y producción multicanal. -->

::: ficha AES3
titulo: Audio digital serie de dos canales
organismo: AES
resumen: Transmisión de dos canales PCM con reloj embebido por par balanceado de 110 Ω (XLR) o coaxial de 75 Ω (AES-3id); base de S/PDIF.
:::

::: ficha AES5
titulo: Frecuencias de muestreo preferidas
organismo: AES
resumen: Establece 48 kHz como frecuencia primaria profesional y reconoce 44,1 kHz y los múltiplos (88,2, 96, 176,4, 192 kHz).
:::

::: ficha AES10 (MADI)
titulo: Interfaz de audio digital multicanal
organismo: AES
resumen: Hasta 64 canales a 48 kHz por coaxial de 75 Ω o fibra óptica.
:::

::: ficha AES11
titulo: Sincronización de equipos de audio digital
organismo: AES
resumen: Define la señal de referencia (DARS) y las reglas de reloj maestro para estudios con varios equipos digitales.
:::

::: ficha AES14
titulo: Polaridad y género de conectores XLR
organismo: AES
resumen: Pin 1 malla, pin 2 positivo (vivo), pin 3 negativo; tensión positiva en el pin 2 ante presión positiva en el micrófono.
:::

::: ficha AES17
titulo: Medición de equipos de audio digital
organismo: AES
resumen: Métodos estándar para respuesta, distorsión y rango dinámico de conversores (filtro de 20 kHz, señal a −60 dBFS para el rango dinámico).
:::

::: ficha AES26
titulo: Conservación de la polaridad de las señales de audio
organismo: AES
resumen: Práctica recomendada para mantener la polaridad absoluta en toda la cadena, de la cápsula al altavoz.
:::

::: ficha AES31
titulo: Intercambio de archivos de audio
organismo: AES
resumen: Uso de BWF entre sistemas (31-2) y lista de edición ADL legible (31-3) para intercambiar proyectos entre estaciones de trabajo.
:::

::: ficha AES42
titulo: Micrófonos digitales
organismo: AES
resumen: Interfaz para micrófonos con conversión interna: transporta audio AES3, alimentación (phantom digital de 10 V) y control remoto.
:::

::: ficha AES48
titulo: Puesta a tierra y compatibilidad electromagnética
organismo: AES
resumen: Conexión de la malla del conector al chasis (no a la masa de señal) para evitar el «problema del pin 1» y los zumbidos.
:::

::: ficha AES50
titulo: Interconexión multicanal de alta resolución
organismo: AES
resumen: 48 × 48 canales a 48 kHz por Cat5e; usado por Midas y Behringer.
:::

::: ficha AES59
titulo: Conector DB25 para audio
organismo: AES
resumen: Normaliza el pinout Tascam de 8 canales balanceados (analógicos o AES) en DB25.
:::

::: ficha AES67
titulo: Interoperabilidad de audio sobre IP de alto rendimiento
organismo: AES
resumen: Perfil común (RTP, PTPv2, 48 kHz, 24 bit, paquetes de 1 ms) que permite intercambiar audio entre Dante, Ravenna, Livewire y Q-LAN.
:::

::: ficha AES69 (SOFA)
titulo: Formato espacial orientado a la acústica
organismo: AES
resumen: Archivo estándar para HRTF, respuestas impulsivas de salas y directividades; base del audio binaural.
:::

::: ficha AES70 (OCA)
titulo: Control abierto de dispositivos de audio en red
organismo: AES
resumen: Protocolo para controlar y monitorear amplificadores, procesadores y consolas en red de forma independiente del fabricante.
:::

::: ficha IEC 61938
titulo: Alimentación phantom
organismo: IEC
resumen: Define P48 (48 V ± 4 V con resistencias de 6,81 kΩ, hasta 10 mA), P24, P12 y la alimentación T12.
:::

::: ficha IEC 60268
titulo: Equipos de sistemas de sonido
organismo: IEC
resumen: Serie de referencia: -3 amplificadores, -4 micrófonos, -5 altavoces, -12 conectores, -16 STI, -18 medidores de pico (PPM), -21 mediciones basadas en salida acústica.
:::

::: ficha IEC 60958
titulo: Interfaz de audio digital (consumo y profesional)
organismo: IEC
resumen: Formaliza S/PDIF (consumo, coaxial y óptico) y su equivalente profesional AES3.
:::

::: ficha EBU Tech 3285 / ITU-R BS.2088
titulo: Broadcast Wave Format (BWF) y BW64
organismo: EBU / ITU
resumen: WAV con chunk bext (timestamp, origen) para producción; BW64 extiende el formato a archivos de más de 4 GB y metadatos ADM.
:::

::: ficha ITU-R BS.2076 (ADM)
titulo: Modelo de definición de audio
organismo: ITU
resumen: Metadatos XML que describen lechos, objetos y escenas para audio inmersivo (Dolby Atmos, MPEG-H); se transportan en BW64.
:::

::: ficha ITU-R BS.775
titulo: Sistema de sonido multicanal estereofónico
organismo: ITU
resumen: Disposición 5.1 de referencia: C a 0°, L/R a ±30° y envolventes a ±110° (entre 100° y 120°).
:::

::: ficha ITU-R BS.2051
titulo: Sistemas de sonido avanzados
organismo: ITU
resumen: Configuraciones con altura para producción inmersiva (por ejemplo 4+5+0, 4+7+0, 9+10+3 para 22.2) y su nomenclatura.
:::

::: ficha MIDI 1.0 / 2.0
titulo: Musical Instrument Digital Interface
organismo: MMA / AMEI
resumen: Protocolo de control musical: MIDI 1.0 (1983, 31 250 baud, 7 bit) y MIDI 2.0 (paquetes UMP, 32 bit, intercambio de propiedades y perfiles).
:::

### 12.8 Sonoridad, radiodifusión y escucha crítica

<!-- desc: BS.1770, EBU R 128, ATSC A/85 y recomendaciones de escucha crítica. -->

::: ficha ITU-R BS.1770
titulo: Algoritmos de medición de sonoridad y pico real
organismo: ITU
resumen: Ponderación K, media cuadrática por canal con pesos, bloques de 400 ms y compuertas de −70 LUFS y −10 LU; también define el true peak con sobremuestreo.
:::

::: ficha ITU-R BS.1771
titulo: Medidores de sonoridad y pico real
organismo: ITU
resumen: Requisitos de presentación de los medidores (escalas en LU, lecturas momentánea, de corto plazo e integrada).
:::

::: ficha EBU R128
titulo: Normalización de sonoridad en radiodifusión
organismo: EBU
resumen: Programas a −23 LUFS ± 0,5 LU, pico real máximo −1 dBTP y rango de sonoridad (LRA) como descriptor.
:::

::: ficha EBU Tech 3341–3344
titulo: Guías de implementación de R128
organismo: EBU
resumen: 3341 medición en modo EBU (M, S, I), 3342 rango de sonoridad LRA, 3343 guía de producción y 3344 guía de distribución.
:::

::: ficha ATSC A/85
titulo: Control de sonoridad en televisión digital (EE. UU.)
organismo: ATSC
resumen: Programación a −24 LKFS ± 2 dB con pico real −2 dBTP; base de la ley CALM.
:::

::: ficha AES TD1008
titulo: Recomendaciones de sonoridad para streaming y distribución bajo demanda
organismo: AES
resumen: Guía técnica (sucesora de TD1004) con niveles de referencia para música y voz en plataformas de streaming y pico real de −1 dBTP.
:::

::: ficha ITU-R BS.1116
titulo: Evaluación subjetiva de pequeñas degradaciones
organismo: ITU
resumen: Método de pruebas de escucha doble ciego y requisitos de la sala de escucha (dimensiones, tiempo de reverberación, ruido de fondo, posición de altavoces).
:::

::: ficha ITU-R BS.1534 (MUSHRA)
titulo: Evaluación de calidad intermedia
organismo: ITU
resumen: Prueba con referencia oculta y anclas para comparar códecs y procesos de calidad media.
:::

::: ficha EBU Tech 3276
titulo: Condiciones de escucha para evaluación de material sonoro
organismo: EBU
resumen: Requisitos de salas de control y de escucha crítica: respuesta de los monitores, reflexiones tempranas, T60 y ruido de fondo.
:::

::: ficha SMPTE RP 200
titulo: Calibración de nivel en salas de mezcla de cine
organismo: SMPTE
resumen: Ajuste de cada canal con ruido rosa a −20 dBFS para obtener 85 dB SPL ponderado C en la posición de mezcla.
:::

### 12.9 Electroacústica, altavoces y evacuación por voz

::: ficha IEC 60268-5
titulo: Altavoces — Métodos de medición
organismo: IEC
resumen: Impedancia, sensibilidad, respuesta en frecuencia, directividad, distorsión y capacidad de potencia de altavoces.
:::

::: ficha IEC 60268-21
titulo: Altavoces — Mediciones basadas en salida acústica
organismo: IEC
resumen: Actualiza las mediciones para sistemas activos y digitales: respuesta espacial, SPL máximo y distorsión a partir del sonido radiado.
:::

::: ficha AES2
titulo: Especificación de componentes de altavoz profesionales
organismo: AES
resumen: Cómo medir y declarar parámetros de transductores (respuesta, Thiele-Small, potencia con ruido de prueba) para que sean comparables.
:::

::: ficha ANSI/CTA-2034-A
titulo: Respuesta espacial de altavoces («spinorama»)
organismo: CTA
resumen: Curvas normalizadas de ventana de escucha, reflexiones tempranas, potencia sonora e índice de directividad, que predicen bien la preferencia de los oyentes.
:::

::: ficha CTA-2010
titulo: Medición de la salida máxima de subwoofers
organismo: CTA
resumen: SPL máximo por bandas con ráfagas cortas y umbrales de distorsión; permite comparar subwoofers de forma honesta.
:::

::: ficha IEC 60268-16 (STI)
titulo: Índice de transmisión del habla
organismo: IEC
resumen: Método objetivo de inteligibilidad (0 a 1) a partir de la función de transferencia de modulación; incluye el método rápido STIPA.
:::

::: ficha ISO 7240-19
titulo: Sistemas de sonido para emergencia — Diseño e instalación
organismo: ISO
resumen: Diseño, instalación, puesta en marcha y mantenimiento de sistemas de alarma por voz para evacuación.
:::

::: ficha EN 54-16 / EN 54-24
titulo: Equipos de alarma por voz
organismo: CEN
resumen: Parte 16: controladores e indicadores de alarma por voz. Parte 24: altavoces para sistemas de alarma por voz.
:::

::: ficha EN 50849
titulo: Sistemas de sonido para emergencia
organismo: CENELEC
resumen: Requisitos de rendimiento de sistemas de evacuación por voz (reemplazó a IEC 60849); exige inteligibilidad medida en STI, típicamente ≥ 0,50.
:::

::: ficha NFPA 72
titulo: Código nacional de alarmas y señalización (EE. UU.)
organismo: NFPA
resumen: Incluye los sistemas de comunicación de emergencia por voz y sus requisitos de audibilidad e inteligibilidad.
:::

::: ficha AES75
titulo: Medición del nivel máximo lineal de altavoces con ruido M-Noise
organismo: AES
resumen: Método para obtener un nivel máximo de altavoz comparable entre fabricantes, con una señal que imita la densidad espectral y los picos de la música.
---
Indica distancia, banda, entorno y criterio de compresión junto al valor. Ver [Medición de dos canales](#ref:2.10) y la norma en [aes.org](https://aes.org/standards/AES75/).
:::

### 12.10 Video y radiodifusión

<!-- desc: Timecode, espacios de color, HDR, video por IP y formatos de entrega. -->

::: ficha SMPTE ST 12-1
titulo: Código de tiempo
organismo: SMPTE
resumen: Formato HH:MM:SS:FF para 24, 25, 29,97 (drop-frame) y 30 fps en LTC y VITC.
:::

::: ficha ITU-R BT.709 / BT.1886
titulo: Parámetros de televisión de alta definición
organismo: ITU
resumen: Primarios de color, resolución y codificación de la HDTV; BT.1886 define la curva de visualización de referencia (gamma ≈ 2,4).
:::

::: ficha ITU-R BT.2020 / BT.2100
titulo: Ultra alta definición y HDR
organismo: ITU
resumen: BT.2020 amplía la gama de color para UHD; BT.2100 define el HDR con curvas PQ y HLG.
:::

::: ficha SMPTE ST 2084 / 2086 / 2094
titulo: PQ y metadatos HDR
organismo: SMPTE
resumen: 2084 curva PQ hasta 10 000 nits; 2086 metadatos estáticos del monitor de masterización; 2094 metadatos dinámicos (base de HDR10+ y Dolby Vision).
:::

::: ficha SMPTE ST 2110 / ST 2059
titulo: Medios profesionales sobre redes IP
organismo: SMPTE
resumen: Video, audio (AES67) y datos como flujos separados sobre IP, sincronizados por PTP según ST 2059.
:::

::: ficha SMPTE ST 292 / 424 / 2081 / 2082
titulo: Interfaces SDI
organismo: SMPTE
resumen: HD-SDI (1,5 Gbps), 3G-SDI, 6G-SDI y 12G-SDI sobre coaxial de 75 Ω.
:::

::: ficha SMPTE ST 2067 (IMF)
titulo: Formato de masterización interoperable
organismo: SMPTE
resumen: Paquete de componentes (video, audio, subtítulos) con listas de reproducción para entregar versiones a plataformas sin duplicar material.
:::

::: ficha DCI / SMPTE ST 429 (DCP)
titulo: Paquete de cine digital
organismo: DCI / SMPTE
resumen: Especificación de distribución de cine: JPEG 2000 en MXF, audio PCM 24 bit, color XYZ y cifrado.
:::

::: ficha EBU R95
titulo: Áreas seguras en producción 16:9
organismo: EBU
resumen: Márgenes de seguridad para gráficos y títulos en televisión.
:::

::: ficha DVB-T2
titulo: Televisión digital terrestre
organismo: DVB / ETSI
resumen: Estándar de TDT adoptado en Colombia.
:::

### 12.11 Espectáculos: iluminación, rigging y escenarios

<!-- desc: DMX, RDM, sACN, RDMnet, truss, estructuras temporales y equipos de elevación. -->

::: ficha ANSI E1.11 (DMX512-A)
titulo: Protocolo de control de iluminación
organismo: ESTA / ANSI
resumen: 512 canales por universo sobre RS-485 a 250 kbps con XLR de 5 pines.
:::

::: ficha ANSI E1.20 (RDM)
titulo: Gestión remota de dispositivos sobre DMX
organismo: ESTA / ANSI
resumen: Comunicación bidireccional para direccionar, configurar y monitorear luminarias por la misma línea DMX.
:::

::: ficha ANSI E1.31 (sACN)
titulo: DMX sobre redes IP
organismo: ESTA / ANSI
resumen: Universos DMX por UDP multicast (puerto 5568) con prioridades y sincronización.
:::

::: ficha ANSI E1.33 (RDMnet)
titulo: RDM sobre redes IP
organismo: ESTA / ANSI
resumen: Descubrimiento y configuración de dispositivos de iluminación a través de la red.
:::

::: ficha ANSI E1.2
titulo: Truss de aluminio para entretenimiento
organismo: ESTA / ANSI
resumen: Diseño, fabricación, uso e inspección de estructuras de truss y sus tablas de carga.
:::

::: ficha ANSI E1.6-1
titulo: Sistemas de polipastos motorizados
organismo: ESTA / ANSI
resumen: Requisitos de diseño, fabricación y uso de motores de cadena y sistemas de elevación en espectáculos.
:::

::: ficha ANSI E1.21
titulo: Estructuras temporales para eventos al aire libre
organismo: ESTA / ANSI
resumen: Diseño, montaje y operación de escenarios y torres temporales, incluido el plan de acción ante viento.
:::

::: ficha DGUV V17 / V18 (antes BGV C1)
titulo: Seguridad en eventos y producciones (Alemania)
organismo: DGUV
resumen: Referencia internacional de seguridad para maquinaria escénica y elevación sobre personas; origen de la clasificación «C1» de polipastos.
:::

::: ficha EN 17206
titulo: Maquinaria para escenarios — Requisitos de seguridad e inspección
organismo: CEN
resumen: Norma europea de seguridad para maquinaria de escenario y áreas de producción.
:::

::: ficha IEC 60598-2-17
titulo: Luminarias para escenarios, estudios de TV y cine
organismo: IEC
resumen: Requisitos de seguridad eléctrica, térmica y mecánica de luminarias escénicas.
:::

::: ficha IEC 60364-7-711 / 7-740
titulo: Instalaciones eléctricas en exposiciones, espectáculos y ferias
organismo: IEC
resumen: Reglas para instalaciones temporales: protección diferencial, puesta a tierra, cables y tableros en eventos.
:::

::: ficha BS 7909
titulo: Sistemas eléctricos temporales para entretenimiento
organismo: BSI
resumen: Código de práctica británico muy usado en giras para diseño, instalación y verificación de distribución eléctrica temporal.
:::

### 12.12 Seguridad eléctrica, equipos y redes

<!-- desc: RETIE, NTC 2050, RETILAP, compatibilidad electromagnética, conectores y cableado de red. -->

::: ficha RETIE
titulo: Reglamento Técnico de Instalaciones Eléctricas
organismo: MinEnergía (Colombia)
resumen: Reglamento obligatorio para instalaciones y productos eléctricos en Colombia. Estructura vigente de la Res. 40117 de 2024, modificada por la Res. 40304 de 2025 y la Res. 40284 de junio de 2026.
:::

::: ficha NTC 2050
titulo: Código Eléctrico Colombiano
organismo: ICONTEC
resumen: Norma técnica de diseño de instalaciones basada en el NEC: calibres, protecciones, canalizaciones y puesta a tierra.
:::

::: ficha RETILAP
titulo: Reglamento Técnico de Iluminación y Alumbrado Público
organismo: MinEnergía (Colombia)
resumen: Requisitos de iluminación interior y exterior y de alumbrado público en Colombia.
:::

::: ficha IEC 60364
titulo: Instalaciones eléctricas de baja tensión
organismo: IEC
resumen: Marco internacional de diseño y verificación de instalaciones de baja tensión.
:::

::: ficha IEC 62368-1
titulo: Seguridad de equipos de audio, video y TIC
organismo: IEC
resumen: Norma de seguridad basada en riesgos para equipos AV y de tecnologías de la información; reemplazó a IEC 60065 y 60950-1.
:::

::: ficha IEC 60529 / IEC 62262
titulo: Grados de protección IP e IK
organismo: IEC
resumen: IP: protección contra sólidos y agua de las envolventes. IK: resistencia a impactos mecánicos (IK00 a IK10).
:::

::: ficha IEC 61000 / CISPR 32 y 35
titulo: Compatibilidad electromagnética
organismo: IEC / CISPR
resumen: Límites de emisión e inmunidad electromagnética de equipos multimedia y profesionales.
:::

::: ficha IEC 60320 / IEC 60309
titulo: Conectores de alimentación
organismo: IEC
resumen: 60320: conectores de equipo (C13/C14, C19/C20). 60309: conectores industriales CEE por colores de tensión.
:::

::: ficha IEEE 802.3
titulo: Ethernet y PoE
organismo: IEEE
resumen: Capas física y de enlace de Ethernet, incluidos PoE (802.3af, at, bt) y velocidades de 10 Mbps a 400 Gbps.
:::

::: ficha IEEE 1588 / 802.1 (TSN)
titulo: Sincronización de precisión y redes sensibles al tiempo
organismo: IEEE
resumen: PTP (1588) sincroniza relojes con precisión de microsegundos; 802.1 TSN/AVB reserva ancho de banda y garantiza latencia.
:::

::: ficha TIA-568 / ISO/IEC 11801
titulo: Cableado estructurado
organismo: TIA / ISO/IEC
resumen: Categorías de cable, terminaciones T568A/B, distancias (100 m) y certificación de enlaces.
:::

::: ficha NFPA 70 (NEC)
titulo: Código eléctrico nacional de EE. UU.
organismo: NFPA
resumen: Base de la NTC 2050; incluye artículos para escenarios y eventos (518, 520, 525).
:::

### 12.13 Eventos en Colombia: referencias por consulta

<!-- desc: Ruido, calidad acústica, escucha segura, instalaciones eléctricas, aglomeraciones en Bogotá, espectro RF y estructuras temporales: qué registrar en cada caso. -->

| Consulta | Referencia | Qué registrar en la ficha del evento |
|---|---|---|
| Ruido emitido y ruido ambiental | [Res. 0627 de 2006](https://www.minambiente.gov.co/wp-content/uploads/2021/10/Resolucion-0627-de-2006.pdf) · [IDEAM, normatividad de ruido](https://ideam.gov.co/nuestra-entidad/estudios-ambientales/aire/ruido/normatividad) | Tipo de evaluación, tabla aplicable, sector, horario, receptor y método. Consultar el marco vigente para la fecha y el municipio. Ver [Ruido ambiental](#ref:12.4). |
| Política nacional de calidad acústica | [Ley 2450 de 2025](https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=259638) | Alcance, competencias y articulación con la reglamentación. |
| Escucha del público | [OMS, estándar de escucha segura](https://iris.who.int/bitstream/handle/10665/352277/9789240043114-eng.pdf) | Máximo 100 dB LAeq,15 min con medición, protección auditiva, zonas de descanso y otras medidas. Público, personal expuesto y vecinos son tres evaluaciones distintas: una cifra en FOH no resuelve las tres. |
| Instalaciones eléctricas | [RETIE, MinEnergía](https://www.minenergia.gov.co/es/misional/energia-electrica-2/reglamentos-tecnicos/reglamento-t%C3%A9cnico-de-instalaciones-el%C3%A9ctricas-retie/) | Edición y modificaciones aplicables (Res. 40117 de 2024, modificada en 2025 y por la Res. 40284 de junio de 2026), régimen de transición y responsable técnico. Separar la hoja de consumos del diseño y la inspección. |
| Eventos con aglomeración en Bogotá | [SUGA, Secretaría de Gobierno](https://www.gobiernobogota.gov.co/noticias/suga-tecnologia-planeacion-servicio) | Recinto, categoría de la actividad, entidad competente, versión del procedimiento y documentos pedidos. En Cúcuta y otras ciudades, consultar la autoridad local. |
| Espectro para micrófonos e IEM | [Agencia Nacional del Espectro](https://www.ane.gov.co/) | Banda exacta del equipo, disposición vigente y condiciones de uso. El escaneo muestra ocupación; la autorización se consulta en la regulación. Ver [RF de escenario](#ref:1.14). |
| Estructuras temporales y truss | [ESTA, normas publicadas](https://tsp.esta.org/tsp/documents/published_docs.php) · [ANSI E1.21](https://tsp.esta.org/tsp/documents/docs/ANSI%20E1.21-2023.pdf) | E1.21 trata estructuras temporales al aire libre; E1.2, truss y torres de aluminio. Anotar alcance, edición y documentación del fabricante del sistema real. |
| Iluminación y redes de control | [ESTA Technical Standards Program](https://tsp.esta.org/tsp/documents/published_docs.php) | E1.11 (DMX512-A), E1.20 (RDM), E1.31 (sACN), E1.33 (RDMnet): qué interoperabilidad se quiere comprobar y qué versión declara el equipo. |

::: ficha SUGA (Bogotá)
titulo: Sistema Único de Gestión para aglomeraciones de público
organismo: Alcaldía de Bogotá
resumen: Plataforma para registrar y obtener la autorización de eventos con aglomeración de público en Bogotá, con los documentos técnicos y de seguridad que pide cada categoría.
:::

::: ficha ANE
titulo: Agencia Nacional del Espectro
organismo: Gobierno de Colombia
resumen: Entidad técnica que planea, vigila y controla el espectro radioeléctrico. Su información define qué bandas pueden usar micrófonos inalámbricos, IEM y enlaces en el país.
:::


---

## 13. FÓRMULAS

### 13.1 Matemáticas generales

<!-- desc: Logaritmos, ecuación cuadrática, trigonometría, números complejos y decibeles. -->

::: formula Propiedades de los logaritmos
$$\log(ab)=\log a+\log b \qquad \log\frac{a}{b}=\log a-\log b \qquad \log a^{n}=n\log a$$
$$\log_b x=\frac{\ln x}{\ln b}$$
- Base 10 (\(\log\)) en decibeles; base \(e\) (\(\ln\)) en cálculo y ecuaciones diferenciales; base 2 en octavas y bits.
:::

::: formula Ecuación cuadrática
$$ax^{2}+bx+c=0 \;\Rightarrow\; x=\frac{-b\pm\sqrt{b^{2}-4ac}}{2a}$$
- \(\Delta=b^{2}-4ac\): discriminante. \(\Delta>0\) dos raíces reales, \(\Delta=0\) raíz doble, \(\Delta<0\) raíces complejas conjugadas.
:::

::: formula Identidades trigonométricas
$$\sin^{2}\theta+\cos^{2}\theta=1$$
$$\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b \qquad \cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$$
$$\sin 2\theta=2\sin\theta\cos\theta \qquad \cos 2\theta=\cos^{2}\theta-\sin^{2}\theta$$
:::

::: formula Fórmula de Euler
$$e^{j\theta}=\cos\theta+j\sin\theta$$
$$\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}{2} \qquad \sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}$$
- En ingeniería se usa \(j\) para la unidad imaginaria (\(j^{2}=-1\)) para no confundirla con la corriente \(i\).
:::

::: formula Números complejos (rectangular y polar)
$$z=a+jb=r\,e^{j\varphi} \qquad r=\sqrt{a^{2}+b^{2}} \qquad \varphi=\operatorname{atan2}(b,a)$$
$$z_1z_2=r_1r_2\,e^{j(\varphi_1+\varphi_2)} \qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}\,e^{j(\varphi_1-\varphi_2)}$$
- Conjugado: \(z^{*}=a-jb\); \(|z|^{2}=z\,z^{*}\).
:::

::: formula Ley de cosenos y distancia entre puntos
$$c^{2}=a^{2}+b^{2}-2ab\cos C$$
$$d=\sqrt{(x_2-x_1)^{2}+(y_2-y_1)^{2}+(z_2-z_1)^{2}}$$
- Útil para distancias micrófono–fuente, diferencias de camino y triangulación.
:::

::: formula Serie geométrica
$$\sum_{n=0}^{N-1} r^{n}=\frac{1-r^{N}}{1-r} \qquad \sum_{n=0}^{\infty} r^{n}=\frac{1}{1-r}\;\;(|r|<1)$$
- Base de la respuesta de filtros peine y ecos con realimentación.
:::

::: formula Decibeles (definición)
$$L=10\log_{10}\frac{P}{P_0}=20\log_{10}\frac{A}{A_0}$$
- \(P\): magnitud de potencia o energía (W, intensidad); \(A\): magnitud de campo (voltaje, presión, corriente).
- +3 dB = doble potencia; +6 dB = doble amplitud.
:::

### 13.2 Álgebra lineal

<!-- desc: Vectores, matrices, determinantes, sistemas lineales, autovalores y transformaciones. -->

::: formula Producto punto y norma
$$\mathbf a\cdot\mathbf b=\sum_{i} a_i b_i=\lVert\mathbf a\rVert\,\lVert\mathbf b\rVert\cos\theta \qquad \lVert\mathbf a\rVert=\sqrt{\mathbf a\cdot\mathbf a}$$
- Vectores ortogonales: \(\mathbf a\cdot\mathbf b=0\). Vector unitario: \(\hat{\mathbf a}=\mathbf a/\lVert\mathbf a\rVert\).
:::

::: formula Producto cruz
$$\mathbf a\times\mathbf b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ a_1&a_2&a_3\\ b_1&b_2&b_3\end{vmatrix} \qquad \lVert\mathbf a\times\mathbf b\rVert=\lVert\mathbf a\rVert\,\lVert\mathbf b\rVert\sin\theta$$
- El resultado es perpendicular a ambos (regla de la mano derecha); su magnitud es el área del paralelogramo.
:::

::: formula Proyección de un vector
$$\operatorname{proy}_{\mathbf b}\mathbf a=\frac{\mathbf a\cdot\mathbf b}{\mathbf b\cdot\mathbf b}\,\mathbf b$$
:::

::: formula Producto de matrices y propiedades
$$(AB)_{ij}=\sum_{k} A_{ik}B_{kj}$$
$$(AB)^{T}=B^{T}A^{T} \qquad (AB)^{-1}=B^{-1}A^{-1} \qquad AB\neq BA\ \text{(en general)}$$
- \(A_{m\times n}\,B_{n\times p}=C_{m\times p}\): las columnas de \(A\) deben coincidir con las filas de \(B\).
:::

::: formula Determinante 2×2 y 3×3
$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$$
$$\begin{aligned}\det A&=a_{11}(a_{22}a_{33}-a_{23}a_{32})\\&-a_{12}(a_{21}a_{33}-a_{23}a_{31})\\&+a_{13}(a_{21}a_{32}-a_{22}a_{31})\end{aligned}$$
- \(\det A=0\) ⇔ \(A\) no es invertible (columnas linealmente dependientes). \(\det(AB)=\det A\det B\).
:::

::: formula Inversa de una matriz 2×2
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
:::

::: formula Sistemas lineales y regla de Cramer
$$A\mathbf x=\mathbf b \;\Rightarrow\; \mathbf x=A^{-1}\mathbf b \qquad x_i=\frac{\det A_i}{\det A}$$
- \(A_i\): matriz \(A\) con la columna \(i\) reemplazada por \(\mathbf b\). Para sistemas grandes se usa eliminación gaussiana o factorización LU.
:::

::: formula Valores y vectores propios
$$A\mathbf v=\lambda\mathbf v \qquad \det(A-\lambda I)=0$$
$$\operatorname{tr}A=\sum_i\lambda_i \qquad \det A=\prod_i\lambda_i$$
:::

::: formula Diagonalización
$$A=PDP^{-1} \qquad A^{n}=PD^{n}P^{-1}$$
- \(P\): vectores propios en columnas; \(D\): valores propios en la diagonal. Matrices simétricas: \(A=Q\Lambda Q^{T}\) con \(Q\) ortogonal.
:::

::: formula Matriz de rotación 2D
$$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$$
- Gira un vector un ángulo \(\theta\) antihorario. Es ortogonal: \(R^{T}R=I\), \(\det R=1\).
:::

::: formula Mínimos cuadrados (ecuaciones normales)
$$\hat{\mathbf x}=(A^{T}A)^{-1}A^{T}\mathbf b$$
- Ajuste de curvas y regresión lineal: minimiza \(\lVert A\mathbf x-\mathbf b\rVert^{2}\).
:::

::: formula Proceso de Gram–Schmidt
$$\mathbf u_k=\mathbf v_k-\sum_{j=1}^{k-1}\operatorname{proy}_{\mathbf u_j}\mathbf v_k \qquad \mathbf e_k=\frac{\mathbf u_k}{\lVert\mathbf u_k\rVert}$$
:::

::: formula Teorema rango–nulidad
$$\operatorname{rango}(A)+\operatorname{nulidad}(A)=n$$
- \(n\): número de columnas de \(A\).
:::

### 13.3 Cálculo diferencial e integral

<!-- desc: Derivadas, integrales, métodos de integración, series de Taylor y Fourier. -->

::: formula Definición de derivada y reglas
$$f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}$$
$$(fg)'=f'g+fg' \qquad \left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^{2}} \qquad \frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)$$
:::

::: formula Tabla de derivadas
$$\frac{d}{dx}x^{n}=nx^{n-1} \qquad \frac{d}{dx}e^{ax}=ae^{ax} \qquad \frac{d}{dx}\ln x=\frac1x \qquad \frac{d}{dx}a^{x}=a^{x}\ln a$$
$$\frac{d}{dx}\sin x=\cos x \qquad \frac{d}{dx}\cos x=-\sin x \qquad \frac{d}{dx}\tan x=\sec^{2}x \qquad \frac{d}{dx}\arctan x=\frac{1}{1+x^{2}}$$
:::

::: formula Tabla de integrales
$$\int x^{n}\,dx=\frac{x^{n+1}}{n+1}+C\;(n\neq-1) \qquad \int\frac{dx}{x}=\ln|x|+C \qquad \int e^{ax}dx=\frac{e^{ax}}{a}+C$$
$$\int\sin(ax)\,dx=-\frac{\cos(ax)}{a}+C \qquad \int\cos(ax)\,dx=\frac{\sin(ax)}{a}+C \qquad \int\frac{dx}{a^{2}+x^{2}}=\frac1a\arctan\frac xa+C$$
:::

::: formula Integración por partes y sustitución
$$\int u\,dv=uv-\int v\,du \qquad \int f(g(x))\,g'(x)\,dx=\int f(u)\,du$$
:::

::: formula Teorema fundamental del cálculo
$$\int_a^b f(x)\,dx=F(b)-F(a) \qquad \frac{d}{dx}\int_a^x f(t)\,dt=f(x)$$
:::

::: formula Serie de Taylor y desarrollos útiles
$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^{n}$$
$$e^{x}=\sum\frac{x^{n}}{n!} \qquad \sin x=x-\frac{x^{3}}{3!}+\frac{x^{5}}{5!}-\cdots \qquad \ln(1+x)=x-\frac{x^{2}}{2}+\frac{x^{3}}{3}-\cdots$$
:::

::: formula Valor medio y valor eficaz (RMS)
$$\bar f=\frac{1}{T}\int_0^{T}f(t)\,dt \qquad f_{\text{RMS}}=\sqrt{\frac{1}{T}\int_0^{T}f^{2}(t)\,dt}$$
- Senoide: \(\text{RMS}=A/\sqrt2\); cuadrada: \(A\); triangular: \(A/\sqrt3\).
:::

::: formula Regla de L'Hôpital
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}\quad\text{si se obtiene } \tfrac00 \text{ o } \tfrac{\infty}{\infty}$$
:::

### 13.4 Cálculo multivariado y vectorial

<!-- desc: Gradiente, divergencia, rotacional, integrales múltiples, teoremas integrales y optimización con Lagrange. -->

::: formula Gradiente y derivada direccional
$$\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y},\frac{\partial f}{\partial z}\right) \qquad D_{\mathbf u}f=\nabla f\cdot\hat{\mathbf u}$$
- El gradiente apunta hacia el máximo crecimiento; su magnitud es esa tasa de cambio.
:::

::: formula Divergencia, rotacional y laplaciano
$$\nabla\cdot\mathbf F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z} \qquad \nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ F_x&F_y&F_z\end{vmatrix}$$
$$\nabla^{2}f=\frac{\partial^{2}f}{\partial x^{2}}+\frac{\partial^{2}f}{\partial y^{2}}+\frac{\partial^{2}f}{\partial z^{2}}$$
:::

::: formula Regla de la cadena multivariable
$$\frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}$$
:::

::: formula Plano tangente y aproximación lineal
$$z-z_0=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)$$
:::

::: formula Puntos críticos (criterio de la segunda derivada)
$$D=f_{xx}f_{yy}-f_{xy}^{2}$$
- \(D>0,\ f_{xx}>0\): mínimo; \(D>0,\ f_{xx}<0\): máximo; \(D<0\): punto de silla; \(D=0\): no concluyente.
:::

::: formula Multiplicadores de Lagrange
$$\nabla f=\lambda\,\nabla g \qquad g(x,y,z)=k$$
:::

::: formula Cambios de coordenadas y jacobiano
$$dA=r\,dr\,d\theta \qquad dV=r\,dr\,d\theta\,dz \qquad dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$$
$$dA=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$$
- Polares, cilíndricas y esféricas respectivamente.
:::

::: formula Integral de línea
$$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$$
- Si \(\mathbf F=\nabla f\) (campo conservativo): \(\int_C\mathbf F\cdot d\mathbf r=f(\mathbf r(b))-f(\mathbf r(a))\).
:::

::: formula Teoremas de Green, Stokes y divergencia
$$\oint_C(P\,dx+Q\,dy)=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$
$$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S \qquad \oiint_S\mathbf F\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf F\,dV$$
:::

::: formula Lagrange con dos restricciones
$$\nabla f=\lambda\nabla g+\mu\nabla h \qquad g(x,y,z)=c_1 \qquad h(x,y,z)=c_2$$
- Resolver el sistema completo (cinco ecuaciones en \(x, y, z, \lambda, \mu\)) y comprobar que \(\nabla g\) y \(\nabla h\) no sean paralelos en el punto.
- Ejemplo: minimizar \(x^2+y^2+z^2\) con \(x+y+z=3\) y \(x-y=0\). Resultado: punto \((1,1,1)\), valor mínimo 3.
:::

### 13.5 Ecuaciones diferenciales y transformada de Laplace

<!-- desc: EDO de primer y segundo orden, oscilador amortiguado, transformada de Laplace y sistemas de primer orden. -->

::: formula EDO lineal de primer orden (factor integrante)
$$y'+P(x)\,y=Q(x) \qquad \mu(x)=e^{\int P\,dx} \qquad y=\frac{1}{\mu}\left[\int\mu\,Q\,dx+C\right]$$
:::

::: formula Variables separables y ecuaciones exactas
$$\frac{dy}{dx}=g(x)h(y)\;\Rightarrow\;\int\frac{dy}{h(y)}=\int g(x)\,dx$$
$$M\,dx+N\,dy=0 \text{ es exacta si } \frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$$
:::

::: formula EDO de segundo orden con coeficientes constantes
$$ay''+by'+cy=0 \;\Rightarrow\; ar^{2}+br+c=0$$
$$y=C_1e^{r_1x}+C_2e^{r_2x} \qquad y=(C_1+C_2x)e^{rx} \qquad y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$$
- Raíces reales distintas, repetidas o complejas \(\alpha\pm j\beta\), respectivamente.
:::

::: formula Oscilador masa–resorte–amortiguador
$$m\ddot x+c\dot x+kx=F(t) \qquad \omega_0=\sqrt{\frac{k}{m}} \qquad \zeta=\frac{c}{2\sqrt{km}}$$
- \(\zeta<1\) subamortiguado, \(\zeta=1\) crítico, \(\zeta>1\) sobreamortiguado. Es el mismo modelo de la suspensión de un altavoz.
:::

::: formula Circuito RLC serie (analogía eléctrica)
$$L\ddot q+R\dot q+\frac{q}{C}=v(t) \qquad \omega_0=\frac{1}{\sqrt{LC}} \qquad \zeta=\frac{R}{2}\sqrt{\frac{C}{L}}$$
:::

::: formula Transformada de Laplace (definición)
$$F(s)=\mathcal L\{f(t)\}=\int_0^{\infty}f(t)\,e^{-st}\,dt$$
:::

::: formula Tabla de transformadas de Laplace
$$1\to\frac1s \qquad t^{n}\to\frac{n!}{s^{n+1}} \qquad e^{at}\to\frac{1}{s-a} \qquad \delta(t)\to 1 \qquad u(t-a)\to\frac{e^{-as}}{s}$$
$$\sin\omega t\to\frac{\omega}{s^{2}+\omega^{2}} \qquad \cos\omega t\to\frac{s}{s^{2}+\omega^{2}} \qquad e^{at}\sin\omega t\to\frac{\omega}{(s-a)^{2}+\omega^{2}}$$
:::

::: formula Propiedades de la transformada de Laplace
$$\mathcal L\{f'\}=sF(s)-f(0) \qquad \mathcal L\{f''\}=s^{2}F(s)-sf(0)-f'(0) \qquad \mathcal L\left\{\int_0^t f\right\}=\frac{F(s)}{s}$$
$$\mathcal L\{e^{at}f(t)\}=F(s-a) \qquad \mathcal L\{f(t-a)u(t-a)\}=e^{-as}F(s) \qquad \mathcal L\{f*g\}=F(s)G(s)$$
:::

::: formula Teoremas del valor inicial y final
$$f(0^{+})=\lim_{s\to\infty}sF(s) \qquad f(\infty)=\lim_{s\to 0}sF(s)$$
- El valor final solo es válido si todos los polos de \(sF(s)\) están en el semiplano izquierdo.
:::

### 13.6 Física: mecánica, oscilaciones y fluidos

<!-- desc: Cinemática, dinámica, energía, rotación, oscilaciones y fluidos, incluido el sistema de tanques acoplados. -->

::: formula Movimiento rectilíneo uniformemente acelerado
$$v=v_0+at \qquad x=x_0+v_0t+\tfrac12at^{2} \qquad v^{2}=v_0^{2}+2a\,\Delta x$$
:::

::: formula Leyes de Newton, trabajo y energía
$$\sum\mathbf F=m\mathbf a \qquad W=\int\mathbf F\cdot d\mathbf r \qquad W_{\text{neto}}=\Delta E_c$$
$$E_c=\tfrac12mv^{2} \qquad E_p=mgh \qquad E_{p,\text{resorte}}=\tfrac12kx^{2} \qquad P=\frac{dW}{dt}=\mathbf F\cdot\mathbf v$$
- \(g=9{,}81\ \text{m/s}^{2}\).
:::

::: formula Momento lineal e impulso
$$\mathbf p=m\mathbf v \qquad \mathbf J=\int\mathbf F\,dt=\Delta\mathbf p$$
- Sin fuerzas externas, \(\sum\mathbf p\) se conserva.
:::

::: formula Dinámica rotacional
$$\boldsymbol\tau=\mathbf r\times\mathbf F \qquad \tau=I\alpha \qquad L=I\omega \qquad E_{c,\text{rot}}=\tfrac12I\omega^{2}$$
- Momentos de inercia: disco \(\tfrac12MR^{2}\); aro \(MR^{2}\); varilla por el centro \(\tfrac{1}{12}ML^{2}\).
:::

::: formula Movimiento armónico simple
$$x(t)=A\cos(\omega t+\varphi) \qquad \omega=\sqrt{\frac{k}{m}} \qquad T=\frac{2\pi}{\omega} \qquad T_{\text{péndulo}}=2\pi\sqrt{\frac{L}{g}}$$
:::

::: formula Oscilador amortiguado y resonancia
$$x(t)=A\,e^{-\zeta\omega_0t}\cos(\omega_dt+\varphi) \qquad \omega_d=\omega_0\sqrt{1-\zeta^{2}} \qquad Q=\frac{1}{2\zeta}$$
$$\frac{X}{F_0/k}=\frac{1}{\sqrt{(1-r^{2})^{2}+(2\zeta r)^{2}}} \qquad r=\frac{\omega}{\omega_0}$$
:::

::: formula Presión hidrostática y continuidad
$$p=p_0+\rho gh \qquad Q=A_1v_1=A_2v_2$$
- \(\rho_{\text{agua}}\approx1000\ \text{kg/m}^{3}\); \(Q\): caudal [m³/s].
:::

::: formula Ecuación de Bernoulli y Torricelli
$$p+\tfrac12\rho v^{2}+\rho gh=\text{constante} \qquad v=\sqrt{2gh}$$
:::

::: formula Vaciado y llenado de tanques
$$A\frac{dh}{dt}=q_{\text{ent}}-C_d\,a\sqrt{2gh}$$
$$A_1\frac{dh_1}{dt}=q_{\text{ent}}-k_{12}\sqrt{h_1-h_2} \qquad A_2\frac{dh_2}{dt}=k_{12}\sqrt{h_1-h_2}-k_2\sqrt{h_2}$$
- \(A\): área del tanque; \(a\): área del orificio; \(C_d\approx0{,}6\) coeficiente de descarga; \(k\): constantes de las válvulas/orificios. Segunda línea: dos tanques acoplados (no lineal; se linealiza alrededor del punto de operación).
:::

::: formula Gas ideal, procesos adiabáticos y calor
$$pV=nRT \qquad pV^{\gamma}=\text{constante} \qquad Q=mc\,\Delta T$$
- \(R=8{,}314\ \text{J/(mol·K)}\); \(\gamma_{\text{aire}}=1{,}40\). El sonido en el aire es un proceso adiabático.
:::

::: formula Gravitación universal
$$F=G\frac{m_1m_2}{r^{2}} \qquad G=6{,}674\times10^{-11}\ \text{N·m}^{2}/\text{kg}^{2}$$
:::

### 13.7 Ondas y acústica física

<!-- desc: Ecuación de onda, velocidad del sonido, impedancia, intensidad, nivel y efecto Doppler. -->

::: formula Ecuación de onda acústica
$$\frac{\partial^{2}p}{\partial x^{2}}=\frac{1}{c^{2}}\frac{\partial^{2}p}{\partial t^{2}} \qquad \nabla^{2}p=\frac{1}{c^{2}}\frac{\partial^{2}p}{\partial t^{2}}$$
:::

::: formula Velocidad del sonido en el aire
$$c=\sqrt{\frac{\gamma RT}{M}}\approx331{,}3\sqrt{1+\frac{T_{°C}}{273{,}15}}\qquad c\approx331{,}3+0{,}606\,T_{°C}$$
- \(M=0{,}02897\ \text{kg/mol}\). A 20 °C: \(c\approx343\ \text{m/s}\).
:::

::: formula Relaciones de onda
$$c=f\lambda \qquad k=\frac{2\pi}{\lambda}=\frac{\omega}{c} \qquad \omega=2\pi f \qquad T=\frac1f$$
$$p(x,t)=P\cos(\omega t-kx)$$
:::

::: formula Impedancia característica e intensidad
$$Z_0=\rho c\approx413\ \text{rayl (20 °C)} \qquad I=\frac{p_{\text{rms}}^{2}}{\rho c} \qquad u=\frac{p}{\rho c}$$
- \(\rho_{\text{aire}}\approx1{,}204\ \text{kg/m}^{3}\) a 20 °C; \(u\): velocidad de partícula (onda plana).
:::

::: formula Niveles de presión, intensidad y potencia
$$L_p=20\log\frac{p_{\text{rms}}}{20\ \mu\text{Pa}} \qquad L_I=10\log\frac{I}{10^{-12}\ \text{W/m}^{2}} \qquad L_W=10\log\frac{W}{10^{-12}\ \text{W}}$$
- 94 dB SPL = 1 Pa. En campo libre (onda plana) \(L_p\approx L_I\).
:::

::: formula Fuente puntual en campo libre
$$I=\frac{W}{4\pi r^{2}} \qquad L_p=L_W-20\log r-11\ \text{dB} \qquad L_p=L_W-20\log r-8\ \text{dB (semiespacio)}$$
- −6 dB al duplicar la distancia.
:::

::: formula Cuerda vibrante (guitarra, bajo, piano)
$$v=\sqrt{\frac{T}{\mu}} \qquad f_n=\frac{n}{2L}\sqrt{\frac{T}{\mu}}$$
- \(T\): tensión [N]; \(\mu\): masa por unidad de longitud [kg/m]; \(L\): longitud vibrante [m]. Pisar el traste 12 reduce \(L\) a la mitad → octava.
:::

::: formula Tubos sonoros
$$f_n=\frac{nc}{2L}\ \text{(abierto–abierto)} \qquad f_n=\frac{(2n-1)\,c}{4L}\ \text{(cerrado–abierto)}$$
- Corrección de extremo: \(\Delta L\approx0{,}61\,r\) (sin brida), \(0{,}85\,r\) (con brida).
:::

::: formula Efecto Doppler
$$f'=f\,\frac{c+v_o}{c-v_s}$$
- \(v_o\): velocidad del observador hacia la fuente; \(v_s\): velocidad de la fuente hacia el observador (signos opuestos si se alejan).
:::

::: formula Reflexión y transmisión entre medios
$$R=\frac{Z_2-Z_1}{Z_2+Z_1} \qquad \alpha=1-|R|^{2}$$
- \(R\): coeficiente de reflexión de presión (incidencia normal); \(\alpha\): coeficiente de absorción.
:::

::: formula Interferencia y batimientos
$$|p|=2P\left|\cos\frac{\Delta\varphi}{2}\right| \qquad \Delta\varphi=\frac{2\pi\,\Delta d}{\lambda} \qquad f_{\text{bat}}=|f_1-f_2|$$
- Dos fuentes iguales: suma total (+6 dB) en fase, cancelación en contrafase.
:::

### 13.8 Electricidad y magnetismo

<!-- desc: Coulomb, Gauss, potencial, capacitancia, Ampère, Faraday, inductancia y Maxwell. -->

::: formula Ley de Coulomb y campo eléctrico
$$F=k\frac{q_1q_2}{r^{2}} \qquad E=\frac{F}{q}=k\frac{q}{r^{2}} \qquad k=\frac{1}{4\pi\varepsilon_0}\approx8{,}99\times10^{9}\ \text{N·m}^{2}/\text{C}^{2}$$
:::

::: formula Ley de Gauss
$$\oint\mathbf E\cdot d\mathbf A=\frac{Q_{\text{enc}}}{\varepsilon_0}$$
- \(\varepsilon_0=8{,}854\times10^{-12}\ \text{F/m}\).
:::

::: formula Potencial eléctrico
$$V=k\frac{q}{r} \qquad \mathbf E=-\nabla V \qquad \Delta V=-\int_a^b\mathbf E\cdot d\mathbf l$$
:::

::: formula Capacitancia y energía
$$C=\frac{\varepsilon_0\varepsilon_rA}{d} \qquad Q=CV \qquad U=\tfrac12CV^{2}$$
$$C_{\text{serie}}:\ \frac{1}{C}=\sum\frac{1}{C_i} \qquad C_{\text{paralelo}}=\sum C_i \qquad i=C\frac{dv}{dt}$$
:::

::: formula Corriente, resistividad y temperatura
$$I=\frac{dq}{dt} \qquad R=\rho\frac{L}{A} \qquad R(T)=R_0\left[1+\alpha(T-T_0)\right]$$
- Cobre: \(\rho\approx1{,}72\times10^{-8}\ \Omega\cdot\text{m}\), \(\alpha\approx0{,}0039\ /°\text{C}\).
:::

::: formula Fuerza de Lorentz y fuerza sobre un conductor
$$\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B) \qquad \mathbf F=I\,\mathbf L\times\mathbf B$$
- En una bobina de altavoz: \(F=B\ell\,i\) (factor \(B\ell\) de Thiele-Small).
:::

::: formula Ley de Biot–Savart y campos típicos
$$d\mathbf B=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf l\times\hat{\mathbf r}}{r^{2}}$$
$$B_{\text{hilo}}=\frac{\mu_0I}{2\pi r} \qquad B_{\text{espira}}=\frac{\mu_0I}{2R} \qquad B_{\text{solenoide}}=\mu_0nI$$
- \(\mu_0\approx4\pi\times10^{-7}\ \text{H/m}\); \(n\): vueltas por metro.
:::

::: formula Ley de Ampère
$$\oint\mathbf B\cdot d\mathbf l=\mu_0I_{\text{enc}}$$
:::

::: formula Ley de Faraday–Lenz
$$\varepsilon=-N\frac{d\Phi_B}{dt} \qquad \Phi_B=\int\mathbf B\cdot d\mathbf A \qquad \varepsilon_{\text{mov}}=B\ell v$$
- El signo menos (Lenz) indica que la fem se opone al cambio de flujo. Principio de micrófonos dinámicos, pastillas y generadores.
:::

::: formula Inductancia y energía magnética
$$L=\frac{\mu_0N^{2}A}{\ell} \qquad v=L\frac{di}{dt} \qquad U=\tfrac12LI^{2}$$
:::

::: formula Fuerza sobre un dipolo magnético
$$\mathbf F=\nabla(\mathbf m\cdot\mathbf B) \qquad \boldsymbol\tau=\mathbf m\times\mathbf B \qquad m=NIA$$
- Base de la levitación magnética: la fuerza depende del gradiente del campo, no solo de su magnitud.
:::

::: formula Ecuaciones de Maxwell
$$\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0} \qquad \nabla\cdot\mathbf B=0$$
$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t} \qquad \nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}$$
- Velocidad de la luz: \(c=1/\sqrt{\mu_0\varepsilon_0}\).
:::

### 13.9 Circuitos de corriente continua

<!-- desc: Ohm, Kirchhoff, divisores, Thévenin, Norton y potencia en corriente continua. -->

::: formula Ley de Ohm y potencia
$$V=IR \qquad P=VI=I^{2}R=\frac{V^{2}}{R}$$
:::

::: formula Leyes de Kirchhoff
$$\sum_{\text{nodo}} I=0 \qquad \sum_{\text{malla}} V=0$$
:::

::: formula Resistencias en serie y en paralelo
$$R_{\text{serie}}=\sum R_i \qquad \frac{1}{R_{\text{par}}}=\sum\frac{1}{R_i} \qquad R_1\parallel R_2=\frac{R_1R_2}{R_1+R_2}$$
:::

::: formula Divisor de tensión y de corriente
$$V_{\text{out}}=V_{\text{in}}\frac{R_2}{R_1+R_2} \qquad I_1=I\,\frac{R_2}{R_1+R_2}$$
:::

::: formula Equivalentes de Thévenin y Norton
$$V_{\text{th}}=V_{\text{oc}} \qquad R_{\text{th}}=\frac{V_{\text{oc}}}{I_{\text{sc}}} \qquad I_N=I_{\text{sc}} \qquad R_N=R_{\text{th}}$$
- \(V_{\text{oc}}\): tensión en circuito abierto; \(I_{\text{sc}}\): corriente de cortocircuito. También: \(R_{\text{th}}\) = resistencia vista con fuentes independientes apagadas.
:::

::: formula Máxima transferencia de potencia
$$R_L=R_{\text{th}} \qquad P_{\max}=\frac{V_{\text{th}}^{2}}{4R_{\text{th}}}$$
- En audio no se busca adaptación de potencia sino de tensión: impedancia de carga ≫ impedancia de fuente (puenteo, ≈10:1).
:::

::: formula Transitorios de primer orden (RC y RL)
$$x(t)=x(\infty)+\left[x(0^{+})-x(\infty)\right]e^{-t/\tau} \qquad \tau_{RC}=RC \qquad \tau_{RL}=\frac{L}{R}$$
$$v_C(t)=V_s\left(1-e^{-t/RC}\right) \qquad i_L(t)=\frac{V}{R}\left(1-e^{-tR/L}\right)$$
- En \(1\tau\) se alcanza el 63 %; en \(5\tau\) más del 99 %.
:::

::: formula Transformación delta–estrella
$$R_a=\frac{R_{ab}R_{ac}}{R_{ab}+R_{ac}+R_{bc}} \qquad R_{ab}=\frac{R_aR_b+R_bR_c+R_cR_a}{R_c}$$
:::

### 13.10 Circuitos de corriente alterna y filtros

<!-- desc: Fasores, impedancias, RLC, resonancia, potencia en AC, trifásica y filtros RC y RL. -->

::: formula Señal senoidal y valores característicos
$$v(t)=V_p\sin(\omega t+\varphi) \qquad V_{\text{rms}}=\frac{V_p}{\sqrt2} \qquad V_{pp}=2V_p \qquad \omega=2\pi f$$
:::

::: formula Impedancias y reactancias
$$Z_R=R \qquad Z_L=j\omega L \qquad Z_C=\frac{1}{j\omega C}=-\frac{j}{\omega C}$$
$$X_L=2\pi fL \qquad X_C=\frac{1}{2\pi fC}$$
:::

::: formula Impedancia de un circuito RLC serie
$$Z=R+j(X_L-X_C) \qquad |Z|=\sqrt{R^{2}+(X_L-X_C)^{2}} \qquad \varphi=\arctan\frac{X_L-X_C}{R}$$
:::

::: formula Resonancia, factor Q y ancho de banda
$$f_0=\frac{1}{2\pi\sqrt{LC}} \qquad Q_{\text{serie}}=\frac{\omega_0L}{R}=\frac1R\sqrt{\frac LC} \qquad BW=\frac{f_0}{Q}$$
:::

::: formula Potencia en corriente alterna
$$S=V\,I^{*}=P+jQ \qquad P=V_{\text{rms}}I_{\text{rms}}\cos\varphi \qquad Q=V_{\text{rms}}I_{\text{rms}}\sin\varphi \qquad FP=\cos\varphi=\frac{P}{|S|}$$
- \(P\) [W], \(Q\) [VAR], \(S\) [VA].
:::

::: formula Corrección del factor de potencia
$$Q_C=P\left(\tan\varphi_1-\tan\varphi_2\right) \qquad C=\frac{Q_C}{\omega V^{2}}$$
:::

::: formula Sistemas trifásicos
$$V_L=\sqrt3\,V_f\ \text{(estrella)} \qquad I_L=\sqrt3\,I_f\ \text{(delta)} \qquad P=\sqrt3\,V_LI_L\cos\varphi$$
- En Colombia (120/208 V Y): \(208=\sqrt3\times120\).
:::

::: formula Filtros RC de primer orden
$$H_{\text{PB}}(j\omega)=\frac{1}{1+j\omega RC} \qquad H_{\text{PA}}(j\omega)=\frac{j\omega RC}{1+j\omega RC} \qquad f_c=\frac{1}{2\pi RC}$$
$$|H_{\text{PB}}|=\frac{1}{\sqrt{1+(f/f_c)^{2}}} \qquad \varphi=-\arctan\frac{f}{f_c}$$
- En \(f_c\): −3 dB y −45°. Pendiente: −20 dB/década = −6 dB/octava por cada polo.
:::

::: formula Filtro de segundo orden (forma general)
$$H_{\text{PB}}(s)=\frac{\omega_0^{2}}{s^{2}+\dfrac{\omega_0}{Q}s+\omega_0^{2}} \qquad H_{\text{PA}}(s)=\frac{s^{2}}{s^{2}+\dfrac{\omega_0}{Q}s+\omega_0^{2}}$$
- \(Q=0{,}707\) Butterworth; \(Q=0{,}5\) Linkwitz-Riley de 2.º orden (dos Butterworth de 1.er orden); \(Q=0{,}577\) Bessel.
:::

::: formula Ganancia en decibeles y diagrama de Bode
$$G_{\text{dB}}=20\log_{10}|H(j\omega)|$$
- Cada polo: −20 dB/década y −90° de fase acumulada; cada cero: +20 dB/década y +90°.
:::

::: formula Transformador ideal
$$\frac{V_2}{V_1}=\frac{N_2}{N_1}=\frac{I_1}{I_2} \qquad Z_{\text{entrada}}=Z_{\text{carga}}\left(\frac{N_1}{N_2}\right)^{2}$$
- Cajas DI pasivas, transformadores de micrófono y líneas de 70/100 V.
:::

### 13.11 Electrónica analógica

<!-- desc: Amplificadores operacionales, filtros activos, transistores, ruido térmico y bits efectivos de un convertidor. -->

::: formula Amplificadores operacionales básicos
$$G_{\text{inv}}=-\frac{R_f}{R_{\text{in}}} \qquad G_{\text{no inv}}=1+\frac{R_f}{R_g} \qquad V_{\text{dif}}=\frac{R_2}{R_1}(V_2-V_1)$$
$$V_{\text{sum}}=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}+\cdots\right) \qquad V_{\text{int}}=-\frac{1}{RC}\int V_{\text{in}}\,dt$$
:::

::: formula Ancho de banda y slew rate del op-amp
$$f_{-3\,\text{dB}}=\frac{GBW}{G_{\text{ruido}}} \qquad f_{\max}=\frac{SR}{2\pi V_p}$$
- \(G_{\text{ruido}}=1+R_f/R_g\) (ganancia no inversora, también en configuración inversora).
:::

::: formula Filtro activo Sallen-Key pasa-bajos (ganancia unitaria)
$$f_0=\frac{1}{2\pi\sqrt{R_1R_2C_1C_2}} \qquad Q=\frac{\sqrt{R_1R_2C_1C_2}}{C_2(R_1+R_2)}$$
- \(C_1\): condensador de realimentación (a la salida); \(C_2\): a tierra. Con \(R_1=R_2\): \(Q=\tfrac12\sqrt{C_1/C_2}\).
:::

::: formula Diodo (ecuación de Shockley)
$$I=I_S\left(e^{V/(nV_T)}-1\right) \qquad V_T=\frac{kT}{q}\approx25{,}85\ \text{mV (300 K)}$$
:::

::: formula Transistores BJT y MOSFET
$$I_C=\beta I_B \qquad I_E=I_B+I_C \qquad g_m=\frac{I_C}{V_T}$$
$$I_D=\frac{k_n}{2}\,(V_{GS}-V_{th})^{2}\ \text{(MOSFET en saturación)}$$
:::

::: formula Ruido térmico (Johnson–Nyquist)
$$v_n=\sqrt{4kTRB}$$
- \(k=1{,}38\times10^{-23}\ \text{J/K}\). Una fuente de 150 Ω en 20 kHz a 290 K produce ≈0,22 µV ≈ −131 dBu: el límite teórico del ruido de entrada (EIN) de un preamplificador de micrófono.
:::

::: formula Regulador lineal, LED y temporizador 555
$$P_{\text{reg}}=(V_{\text{in}}-V_{\text{out}})\,I \qquad R_{\text{LED}}=\frac{V_s-V_f}{I}$$
$$f_{555}=\frac{1{,}44}{(R_1+2R_2)C} \qquad D=\frac{R_1+R_2}{R_1+2R_2} \qquad t_{\text{mono}}=1{,}1\,RC$$
:::

::: formula Bits efectivos de un convertidor (ENOB)
$$ENOB=\frac{SINAD-1{,}76}{6{,}02}$$
- \(SINAD\) en dB, medido con un seno a escala completa; anotar amplitud, frecuencia y ancho de banda de la medición.
- 74 dB de SINAD equivalen a unos 12 bits efectivos.
:::

### 13.12 Audio digital y procesamiento de señales (DSP)

<!-- desc: Muestreo, cuantización, dither, DFT, convolución, biquads, filtros peine, coherencia y estimación de retardo. -->

::: formula Muestreo y teorema de Nyquist
$$x[n]=x(nT_s) \qquad T_s=\frac{1}{f_s} \qquad f_{\max}<\frac{f_s}{2}$$
:::

::: formula Frecuencia de aliasing
$$f_a=\left|f-k\,f_s\right| \qquad k=\operatorname{round}\!\left(\frac{f}{f_s}\right)$$
- Ejemplo: 30 kHz muestreado a 48 kHz aparece en 18 kHz.
:::

::: formula Cuantización y relación señal/ruido
$$\Delta=\frac{2V_{FS}}{2^{N}} \qquad e_{\text{rms}}=\frac{\Delta}{\sqrt{12}} \qquad SQNR\approx6{,}02\,N+1{,}76\ \text{dB}$$
- Para una senoide a escala completa. 16 bit ≈ 98 dB; 24 bit ≈ 146 dB (teórico).
:::

::: formula Dither y sobremuestreo
$$\Delta SNR_{\text{TPDF}}\approx-4{,}77\ \text{dB} \qquad \Delta SNR_{\text{OSR}}=10\log_{10}(OSR)$$
- El dither TPDF triplica la potencia de ruido a cambio de eliminar la distorsión de cuantización. Sobremuestrear ×4 mejora 6 dB sin noise shaping.
:::

::: formula Nivel digital (dBFS)
$$L_{\text{dBFS}}=20\log_{10}\frac{|x|}{x_{FS}}$$
:::

::: formula Tasa de bits, tamaño de archivo y latencia
$$R=f_s\cdot N\cdot \text{canales} \qquad \text{tamaño [bytes]}=\frac{R\cdot t}{8} \qquad t_{\text{lat}}=\frac{N_{\text{buffer}}}{f_s}$$
:::

::: formula Transformada discreta de Fourier (DFT)
$$X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-j2\pi kn/N} \qquad x[n]=\frac1N\sum_{k=0}^{N-1}X[k]\,e^{j2\pi kn/N}$$
- La FFT la calcula con \(\mathcal O(N\log_2N)\) operaciones en lugar de \(\mathcal O(N^{2})\).
:::

::: formula Resolución en frecuencia de la FFT
$$\Delta f=\frac{f_s}{N} \qquad f_k=k\,\frac{f_s}{N} \qquad T_{\text{ventana}}=\frac{N}{f_s}$$
- 4096 puntos a 48 kHz → 11,7 Hz por bin y 85 ms de ventana.
:::

::: formula Ventanas de análisis
$$w_{\text{Hann}}[n]=0{,}5\left(1-\cos\frac{2\pi n}{N-1}\right) \qquad w_{\text{Hamming}}[n]=0{,}54-0{,}46\cos\frac{2\pi n}{N-1}$$
:::

::: formula Convolución discreta
$$y[n]=\sum_{k=0}^{M-1}h[k]\,x[n-k] \qquad y=h*x \;\Leftrightarrow\; Y(e^{j\omega})=H(e^{j\omega})X(e^{j\omega})$$
- Reverbs por convolución, simulación de gabinetes, filtros FIR.
:::

::: formula Ecuación en diferencias y función de transferencia en Z
$$y[n]=\sum_{k=0}^{M}b_k\,x[n-k]-\sum_{k=1}^{N}a_k\,y[n-k]$$
$$H(z)=\frac{\sum_{k=0}^{M}b_kz^{-k}}{1+\sum_{k=1}^{N}a_kz^{-k}} \qquad z=e^{j\omega},\ \omega=\frac{2\pi f}{f_s}$$
- Estable si todos los polos están dentro del círculo unitario.
:::

::: formula Filtro de un polo (suavizado, envolvente, balística)
$$y[n]=(1-a)\,x[n]+a\,y[n-1] \qquad a=e^{-1/(\tau f_s)}$$
- \(\tau\): constante de tiempo [s]. Se usa en ataque/release de compresores y medidores.
:::

::: formula Biquad (RBJ Audio EQ Cookbook): parámetros comunes
$$\omega_0=\frac{2\pi f_0}{f_s} \qquad \alpha=\frac{\sin\omega_0}{2Q} \qquad A=10^{G_{\text{dB}}/40}$$
$$\begin{aligned}y[n]&=\tfrac{b_0}{a_0}x[n]+\tfrac{b_1}{a_0}x[n-1]+\tfrac{b_2}{a_0}x[n-2]\\&\quad-\tfrac{a_1}{a_0}y[n-1]-\tfrac{a_2}{a_0}y[n-2]\end{aligned}$$
:::

::: formula Biquad pasa-bajos y pasa-altos
$$\text{PB: } b_0=b_2=\frac{1-\cos\omega_0}{2},\ b_1=1-\cos\omega_0$$
$$\text{PA: } b_0=b_2=\frac{1+\cos\omega_0}{2},\ b_1=-(1+\cos\omega_0)$$
$$a_0=1+\alpha \qquad a_1=-2\cos\omega_0 \qquad a_2=1-\alpha$$
:::

::: formula Biquad ecualizador paramétrico (peaking)
$$b_0=1+\alpha A \quad b_1=-2\cos\omega_0 \quad b_2=1-\alpha A$$
$$a_0=1+\frac{\alpha}{A} \quad a_1=-2\cos\omega_0 \quad a_2=1-\frac{\alpha}{A}$$
:::

::: formula Transformada bilineal y pre-distorsión (prewarping)
$$s=2f_s\,\frac{1-z^{-1}}{1+z^{-1}} \qquad \Omega_a=2f_s\tan\frac{\pi f_d}{f_s}$$
- Compensa la compresión de frecuencias cerca de Nyquist al pasar un filtro analógico a digital.
:::

::: formula Retardo de grupo y fase lineal
$$\tau_g(\omega)=-\frac{d\varphi(\omega)}{d\omega} \qquad \tau_{\text{FIR simétrico}}=\frac{N-1}{2}\ \text{muestras}$$
:::

::: formula Filtros peine (comb)
$$y[n]=x[n]+g\,y[n-D] \qquad f_k=k\,\frac{f_s}{D}$$
$$y[n]=x[n]+g\,x[n-D] \qquad f_{\text{nulo}}=\frac{(2k+1)f_s}{2D}$$
- Realimentado (resonancias, base de las reverbs de Schroeder) y prealimentado (cancelaciones, flanger).
:::

::: formula Paneo de potencia constante y Mid/Side
$$L=\cos\theta \quad R=\sin\theta \quad \theta\in\left[0,\tfrac{\pi}{2}\right]$$
$$M=\frac{L+R}{2} \qquad S=\frac{L-R}{2} \qquad L=M+S \qquad R=M-S$$
- Ley −3 dB: en el centro cada canal queda a \(1/\sqrt2\).
:::

::: formula Compresor: curva estática
$$L_{\text{out}}=\begin{cases}L_{\text{in}} & L_{\text{in}}\le T\\[2pt] T+\dfrac{L_{\text{in}}-T}{R} & L_{\text{in}}>T\end{cases} \qquad G_{\text{red}}=L_{\text{out}}-L_{\text{in}}$$
- \(T\): umbral [dB]; \(R\): razón (ratio). Limitador: \(R\ge10\).
:::

::: formula Sonoridad integrada (ITU-R BS.1770)
$$L_K=-0{,}691+10\log_{10}\sum_i G_i\,\overline{z_i}\ \ \text{[LUFS]}$$
- \(\overline{z_i}\): media cuadrática del canal tras el filtro K; \(G_i\): 1,0 para L, R, C y 1,41 para los envolventes; LFE excluido. Bloques de 400 ms con 75 % de solape; compuerta absoluta −70 LUFS y relativa −10 LU.
:::

::: formula Intervalos musicales en semitonos y cents
$$n_{\text{semitonos}}=12\log_2\frac{f_2}{f_1} \qquad \text{cents}=1200\log_2\frac{f_2}{f_1} \qquad \frac{f_2}{f_1}=2^{n/12}$$
$$f=440\cdot2^{(m-69)/12}\ \text{Hz} \qquad t_{\text{negra}}=\frac{60\,000}{BPM}\ \text{ms}$$
:::

::: formula SNR limitada por jitter
$$SNR_{\text{jitter}}=-20\log_{10}\left(2\pi f\,t_j\right)$$
- \(t_j\): jitter rms del reloj [s]. A 20 kHz con 1 ns de jitter → ≈78 dB.
:::

::: formula Función de transferencia y coherencia
$$H(f)=\frac{S_{xy}(f)}{S_{xx}(f)} \qquad \gamma^{2}(f)=\frac{\left|S_{xy}(f)\right|^{2}}{S_{xx}(f)\,S_{yy}(f)}$$
- \(x\): referencia; \(y\): medición; \(S_{xy}\): espectro cruzado promediado; \(S_{xx}, S_{yy}\): espectros de potencia.
- \(\gamma^2\) va de 0 a 1. Indicar longitud de segmento, ventana y número de promedios; confiar solo en las frecuencias con coherencia alta. Ver [Medición de dos canales](#ref:2.10).
:::

::: formula Retardo por correlación cruzada
$$k_p=\arg\max_{k}\,R_{xy}[k] \qquad \hat\tau=\frac{k_p}{f_s}$$
- \(k_p\): desfase en muestras del pico de la correlación cruzada. 144 muestras a 48 kHz dan 3 ms.
- Definir el orden de las entradas y el signo; reflexiones o señales periódicas pueden dar varios picos.
:::

::: formula Ancho de banda equivalente de ruido de una ventana (ENBW)
$$ENBW=f_s\,\frac{\sum_n w[n]^{2}}{\left(\sum_n w[n]\right)^{2}}\ [\text{Hz}] \qquad ENBW_{\text{bins}}=N\,\frac{\sum_n w[n]^{2}}{\left(\sum_n w[n]\right)^{2}}$$
- Rectangular: 1 bin; Hann: 1,5 bins; Blackman-Harris de 4 términos: unos 2 bins.
- Necesario para pasar de un espectro a densidad espectral (V²/Hz) y comparar ruido medido con ventanas distintas.
:::

### 13.13 Acústica arquitectónica

<!-- desc: Sabine, Eyring, distancia crítica, modos, Schroeder, parámetros ISO 3382 e inteligibilidad. -->

::: formula Tiempo de reverberación (Sabine)
$$T_{60}=\frac{0{,}161\,V}{A+4mV} \qquad A=\sum_i S_i\alpha_i+\sum_j N_jA_j$$
- \(V\) [m³]; \(A\) [m² Sabine]; \(m\): absorción del aire [Np/m] (importante en salas grandes y > 2 kHz). Válida si \(\bar\alpha<0{,}2\) aprox.
:::

::: formula Tiempo de reverberación (Eyring y Millington)
$$T_{\text{Eyring}}=\frac{0{,}161\,V}{-S\ln(1-\bar\alpha)+4mV} \qquad T_{\text{Millington}}=\frac{0{,}161\,V}{-\sum_i S_i\ln(1-\alpha_i)}$$
- \(\bar\alpha=A/S\). Eyring es mejor para salas absorbentes y distribución uniforme de la absorción.
:::

::: formula Recorrido libre medio y constante de sala
$$\bar\ell=\frac{4V}{S} \qquad R=\frac{S\bar\alpha}{1-\bar\alpha}$$
:::

::: formula Nivel en una sala (campo directo + reverberante)
$$L_p=L_W+10\log\left(\frac{Q}{4\pi r^{2}}+\frac{4}{R}\right)$$
- \(Q\): directividad de la fuente (2 sobre una superficie, 4 en una arista, 8 en una esquina).
:::

::: formula Distancia crítica
$$r_c=\sqrt{\frac{QR}{16\pi}}\approx0{,}057\sqrt{\frac{QV}{T_{60}}}$$
- Distancia donde el campo directo iguala al reverberante.
:::

::: formula Modos propios de una sala rectangular
$$f_{n_x n_y n_z}=\frac c2\sqrt{\left(\frac{n_x}{L_x}\right)^{2}+\left(\frac{n_y}{L_y}\right)^{2}+\left(\frac{n_z}{L_z}\right)^{2}}$$
- Axiales (un índice ≠ 0), tangenciales (dos) y oblicuos (tres). Axial: \(f=nc/2L\).
:::

::: formula Número y densidad de modos
$$N(f)\approx\frac{4\pi Vf^{3}}{3c^{3}}+\frac{\pi Sf^{2}}{4c^{2}}+\frac{Lf}{8c} \qquad \frac{dN}{df}\approx\frac{4\pi Vf^{2}}{c^{3}}$$
- \(L\): suma de las longitudes de todas las aristas (\(4(L_x+L_y+L_z)\)).
:::

::: formula Frecuencia de Schroeder
$$f_s=2000\sqrt{\frac{T_{60}}{V}}$$
- Por debajo dominan los modos (tratamiento de graves, posición, EQ); por encima, comportamiento estadístico.
:::

::: formula Interferencia por reflexión en una pared (SBIR)
$$f_{\text{nulo}}=\frac{c}{4d}$$
- \(d\): distancia del altavoz (o del oyente) a la superficie reflectante.
:::

::: formula Parámetros ISO 3382 desde la respuesta al impulso
$$C_{80}=10\log\frac{\int_0^{80\,\text{ms}}p^{2}dt}{\int_{80\,\text{ms}}^{\infty}p^{2}dt} \qquad D_{50}=\frac{\int_0^{50\,\text{ms}}p^{2}dt}{\int_0^{\infty}p^{2}dt} \qquad T_s=\frac{\int_0^{\infty}t\,p^{2}dt}{\int_0^{\infty}p^{2}dt}$$
- \(C_{50}\) se define igual que \(C_{80}\) con 50 ms (palabra).
:::

::: formula Integral de Schroeder y tasa de decaimiento
$$E(t)=\int_t^{\infty}p^{2}(\tau)\,d\tau \qquad T=\frac{60}{|\text{pendiente}|\ [\text{dB/s}]}$$
- EDT: 0 a −10 dB; T20: −5 a −25 dB; T30: −5 a −35 dB (extrapolados a 60 dB).
:::

::: formula Resonador de Helmholtz
$$f_0=\frac{c}{2\pi}\sqrt{\frac{S}{V\,L'}} \qquad L'\approx L+1{,}7\,r$$
- \(S\): área del cuello; \(V\): volumen de la cavidad; \(L'\): longitud efectiva del cuello.
:::

::: formula Panel perforado y panel de membrana
$$f_0=\frac{c}{2\pi}\sqrt{\frac{\varepsilon}{D\,(t+0{,}8\,d)}} \qquad f_0\approx\frac{60}{\sqrt{m\,D}}$$
- Perforado: \(\varepsilon\) fracción perforada, \(t\) espesor, \(d\) diámetro del agujero, \(D\) profundidad de cámara [m]. Membrana: \(m\) masa superficial [kg/m²].
:::

::: formula Absorbente poroso (regla de λ/4)
$$f_{\text{eficaz}}\approx\frac{c}{4\,(e+g)}$$
- \(e\): espesor del material; \(g\): cámara de aire detrás. 100 mm + 100 mm de cámara ≈ 430 Hz de pleno rendimiento (aporta desde frecuencias menores).
:::

::: formula Difusor de residuo cuadrático (QRD)
$$d_n=\frac{(n^{2}\bmod N)\,\lambda_0}{2N} \qquad w\le\frac{\lambda_{\min}}{2}$$
- \(N\): número primo de pozos; \(\lambda_0\): longitud de onda de diseño; \(w\): ancho de pozo.
:::

::: formula Inteligibilidad: función de transferencia de modulación
$$m(F)=\frac{1}{\sqrt{1+\left(\dfrac{2\pi F\,T_{60}}{13{,}8}\right)^{2}}}\cdot\frac{1}{1+10^{-SNR/10}}$$
$$SNR_{\text{ap}}=10\log\frac{m}{1-m} \qquad TI=\frac{SNR_{\text{ap}}+15}{30}$$
- \(SNR_{\text{ap}}\) se limita a ±15 dB; el STI es el promedio ponderado de los índices TI por banda.
:::

::: formula Pérdida de articulación de consonantes (Peutz)
$$\%AL_{\text{cons}}\approx\frac{200\,r^{2}\,T_{60}^{2}\,(n+1)}{V\,Q}$$
- Válida hasta \(r\approx3{,}16\,r_c\); más lejos \(\%AL_{\text{cons}}\approx9\,T_{60}\). < 5 % muy buena; > 15 % inaceptable.
:::

### 13.14 Aislamiento acústico y control de ruido

<!-- desc: Índice de reducción, ley de masa, coincidencia, pared doble, suma de niveles y barreras. -->

::: formula Índice de reducción sonora
$$\tau=\frac{W_t}{W_i} \qquad R=10\log\frac1\tau$$
:::

::: formula Ley de masa
$$R_0=20\log(m'f)-42 \qquad R_{\text{campo}}\approx20\log(m'f)-47$$
- \(m'\): masa superficial [kg/m²]. Duplicar masa o frecuencia: +6 dB teóricos (+4 a +5 en la práctica).
:::

::: formula Frecuencia de coincidencia
$$f_c=\frac{c^{2}}{2\pi}\sqrt{\frac{m'}{B}}\approx\frac{c^{2}}{1{,}8\,h\,c_L} \qquad B=\frac{Eh^{3}}{12(1-\nu^{2})}$$
- \(B\): rigidez a flexión; \(h\): espesor; \(c_L\): velocidad longitudinal en el material. Allí cae el aislamiento.
:::

::: formula Resonancia masa–aire–masa (doble pared)
$$f_0=\frac{1}{2\pi}\sqrt{\frac{\rho c^{2}}{d}\left(\frac{1}{m_1}+\frac{1}{m_2}\right)} \qquad f_0\approx60\sqrt{\frac{m_1+m_2}{m_1m_2\,d}}$$
- \(d\): separación [m]. Por debajo de \(f_0\) la doble pared aísla peor que una simple de igual masa.
:::

::: formula Elemento compuesto (pared con puerta o ventana)
$$\bar\tau=\frac{\sum S_i\tau_i}{\sum S_i} \qquad R_{\text{comp}}=10\log\frac{1}{\bar\tau}$$
- Una abertura del 1 % limita el conjunto a ≈20 dB.
:::

::: formula Aislamiento entre recintos
$$D=L_1-L_2 \qquad R'=D+10\log\frac{S}{A_2} \qquad D_{nT}=D+10\log\frac{T}{0{,}5}$$
- \(S\): área del elemento separador; \(A_2\), \(T\): absorción y tiempo de reverberación del recinto receptor.
:::

::: formula Nivel en el recinto receptor
$$L_2=L_1-R+10\log\frac{S}{A_2}$$
:::

::: formula Reducción por absorción añadida
$$\Delta L=10\log\frac{A_2}{A_1}$$
- Solo actúa sobre el campo reverberante; duplicar la absorción baja ≈3 dB.
:::

::: formula Aislamiento de vibraciones
$$f_0=\frac{1}{2\pi}\sqrt{\frac km}\approx\frac{15{,}76}{\sqrt{\delta_{\text{mm}}}} \qquad T=\frac{1}{\left|1-(f/f_0)^{2}\right|}$$
- \(\delta\): deflexión estática [mm]. Solo hay aislamiento si \(f>\sqrt2\,f_0\).
:::

::: formula Corrección por ruido de fondo
$$L_{\text{fuente}}=10\log\left(10^{L_{\text{total}}/10}-10^{L_{\text{fondo}}/10}\right)$$
- Si la diferencia es < 3 dB la medición no es confiable; > 10 dB la corrección es despreciable.
:::

### 13.15 Acústica ambiental y ocupacional

<!-- desc: Leq, SEL, Lden, nivel de evaluación con correcciones K y dosis de exposición al ruido. -->

::: formula Nivel continuo equivalente
$$L_{eq,T}=10\log\left[\frac1T\int_0^{T}10^{L(t)/10}\,dt\right]$$
$$L_{eq,T}=10\log\left[\frac1T\sum_i t_i\,10^{L_i/10}\right]$$
:::

::: formula Nivel de exposición sonora (SEL)
$$L_{AE}=L_{Aeq,T}+10\log\frac{T}{T_0} \qquad T_0=1\ \text{s}$$
:::

::: formula Indicadores día–tarde–noche
$$\begin{aligned}L_{den}=10\log\tfrac{1}{24}\Big(&12\cdot10^{L_d/10}+4\cdot10^{(L_e+5)/10}\\&+8\cdot10^{(L_n+10)/10}\Big)\end{aligned}$$
$$L_{dn}=10\log\frac{1}{24}\left(15\cdot10^{L_d/10}+9\cdot10^{(L_n+10)/10}\right)$$
- \(L_{den}\) con periodos de la Directiva europea 2002/49/CE (07–19, 19–23, 23–07). En Colombia (Res. 0627) el día va de 7:01 a 21:00 y la noche de 21:01 a 7:00.
:::

::: formula Nivel de evaluación con correcciones
$$L_{RAeq,T}=L_{Aeq,T}+K \qquad K=\max(K_I,K_T,K_S,K_R)$$
- Res. 0627/2006: \(K_I\) impulsividad y \(K_T\) tonalidad (0, 3 o 6 dB), \(K_S\) bajas frecuencias (+5 día, +8 noche), \(K_R\) horario (+10 noche); se aplica solo el mayor.
:::

::: formula Promedio energético de mediciones
$$\bar L=10\log\left(\frac1N\sum_{i=1}^{N}10^{L_i/10}\right)$$
:::

::: formula Propagación en exteriores (ISO 9613-2)
$$L_p=L_W+D_c-A \qquad A=A_{\text{div}}+A_{\text{atm}}+A_{\text{gr}}+A_{\text{bar}}+A_{\text{misc}}$$
$$A_{\text{div}}=20\log\frac{d}{d_0}+11 \qquad A_{\text{atm}}=\frac{\alpha\,d}{1000}$$
- \(D_c\): corrección de directividad; \(\alpha\): absorción atmosférica [dB/km] según ISO 9613-1.
:::

::: formula Fuente lineal (tráfico, tuberías)
$$L_p=L_W'-10\log(2\pi r)\approx L_W'-10\log r-8$$
- \(L_W'\): potencia por metro. −3 dB al duplicar la distancia.
:::

::: formula Barrera acústica (Maekawa)
$$N=\frac{2\delta}{\lambda} \qquad \delta=(a+b)-d \qquad \Delta L\approx10\log(3+20N)$$
- \(\delta\): diferencia de camino sobre la barrera. Atenuación práctica máxima ≈20–25 dB.
:::

::: formula Ponderación A (IEC 61672)
$$R_A(f)=\frac{12194^{2}f^{4}}{\begin{gathered}(f^{2}+20{,}6^{2})\,(f^{2}+12194^{2})\\ \cdot\sqrt{(f^{2}+107{,}7^{2})(f^{2}+737{,}9^{2})}\end{gathered}}$$
$$A(f)=20\log R_A(f)+2{,}00\ \text{dB}$$
:::

::: formula Bandas de octava y tercio de octava
$$f_c=1000\cdot2^{n/3} \qquad f_{\text{inf,sup}}=f_c\cdot2^{\mp1/2}\ \text{(octava)} \qquad f_{\text{inf,sup}}=f_c\cdot2^{\mp1/6}\ \text{(tercio)}$$
:::

::: formula Exposición diaria al ruido
$$L_{EX,8h}=L_{Aeq,T_e}+10\log\frac{T_e}{8\ \text{h}}$$
:::

::: formula Dosis de ruido y tiempo permitido
$$D=100\sum_i\frac{C_i}{T_i}\ [\%] \qquad T_i=\frac{8\ \text{h}}{2^{(L_i-L_c)/q}}$$
- NIOSH: \(L_c=85\) dBA, \(q=3\) dB. OSHA: \(L_c=90\) dBA, \(q=5\) dB. \(C_i\): tiempo real expuesto a \(L_i\).
:::

### 13.16 Electroacústica y altavoces

<!-- desc: Thiele-Small, sensibilidad, desplazamiento, bass-reflex, crossovers y potencia de amplificación. -->

::: formula Parámetros Thiele-Small: relaciones
$$Q_{ts}=\frac{Q_{ms}Q_{es}}{Q_{ms}+Q_{es}} \qquad f_s=\frac{1}{2\pi\sqrt{M_{ms}C_{ms}}} \qquad V_{as}=\rho c^{2}S_d^{2}C_{ms}$$
$$Q_{es}=\frac{2\pi f_sM_{ms}R_e}{(Bl)^{2}} \qquad Q_{ms}=\frac{2\pi f_sM_{ms}}{R_{ms}}$$
:::

::: formula Eficiencia de referencia y sensibilidad
$$\eta_0=\frac{4\pi^{2}}{c^{3}}\cdot\frac{f_s^{3}V_{as}}{Q_{es}} \qquad SPL_{1W/1m}\approx112+10\log\eta_0$$
:::

::: formula Volumen desplazado y SPL límite por excursión
$$V_d=S_d\,X_{\max} \qquad p_{\text{pico}}=\frac{\rho\,(2\pi f)^{2}S_d\,x_{\text{pico}}}{4\pi r}$$
- Radiación en espacio libre; en semiespacio (suelo) la presión se duplica (+6 dB).
:::

::: formula Caja sellada
$$\alpha=\frac{V_{as}}{V_b} \qquad Q_{tc}=Q_{ts}\sqrt{1+\alpha} \qquad f_c=f_s\sqrt{1+\alpha}$$
$$f_3=f_c\sqrt{\frac{\left(\frac{1}{Q_{tc}^{2}}-2\right)+\sqrt{\left(\frac{1}{Q_{tc}^{2}}-2\right)^{2}+4}}{2}}$$
- \(Q_{tc}=0{,}707\): respuesta Butterworth (\(f_3=f_c\)).
:::

::: formula Caja bass-reflex: sintonía y longitud del puerto
$$f_b=\frac{c}{2\pi}\sqrt{\frac{S_p}{V_b\,L_{\text{ef}}}} \qquad L_v[\text{cm}]=\frac{23\,562{,}5\,D_v^{2}N_p}{f_b^{2}V_b}-0{,}732\,D_v$$
- Segunda fórmula práctica: \(D_v\) en cm, \(V_b\) en litros, \(N_p\) número de puertos.
:::

::: formula Componentes de crossover pasivo (2 vías)
$$\text{1.er orden: } L=\frac{R}{2\pi f} \quad C=\frac{1}{2\pi fR}$$
$$\text{Butterworth 2.º: } L=\frac{\sqrt2\,R}{2\pi f} \quad C=\frac{1}{2\sqrt2\,\pi fR} \qquad \text{Linkwitz-Riley 2.º: } L=\frac{R}{\pi f} \quad C=\frac{1}{4\pi fR}$$
:::

::: formula Atenuador L-pad y red Zobel
$$k=10^{-A/20} \qquad R_s=R(1-k) \qquad R_p=\frac{Rk}{1-k}$$
$$R_z\approx1{,}25\,R_e \qquad C_z=\frac{L_e}{R_z^{2}}$$
:::

::: formula Potencia de amplificador y headroom
$$P=\frac{V_{\text{rms}}^{2}}{Z} \qquad P_{\text{pico}}=P_{\text{prom}}\cdot10^{CF/10}$$
- \(CF\): factor de cresta [dB] (música en vivo ≈12–20 dB).
:::

::: formula Factor de amortiguamiento y pérdida en el cable
$$DF=\frac{Z_L}{Z_{\text{out}}+R_{\text{cable}}} \qquad \Delta L=20\log\frac{Z_L}{Z_L+R_{\text{cable}}} \qquad R_{\text{cable}}=\frac{2\,\ell\,\rho_{Cu}}{A}$$
:::

::: formula Línea de 70/100 V
$$Z_{\text{tap}}=\frac{V^{2}}{P_{\text{tap}}} \qquad P_{\text{total}}\le0{,}8\,P_{\text{amp}}$$
:::

::: formula Sensibilidad de micrófono
$$S_{\text{dBV}}=20\log\frac{S_{\text{mV/Pa}}}{1000} \qquad V_{\text{out}}=S\cdot10^{(L_p-94)/20}$$
:::

::: formula Impedancia de altavoces en serie y paralelo
$$Z_{\text{serie}}=\sum Z_i \qquad \frac{1}{Z_{\text{par}}}=\sum\frac{1}{Z_i}$$
- Dos de 8 Ω en paralelo = 4 Ω; en puente un amplificador ve la mitad de la impedancia por canal.
:::

### 13.17 Sonido en vivo y sistemas

<!-- desc: Retardos de refuerzos, nivel con la distancia, SPL de un sistema, line arrays, subwoofers y ganancia antes de realimentación. -->

::: formula Retardo por distancia
$$t=\frac{d}{c} \qquad N_{\text{muestras}}=t\,f_s$$
- A 20 °C, \(c \approx 343\) m/s: unos 2,92 ms por metro.
:::

::: formula Retardo de un refuerzo (torre de delay o fill)
$$\tau_{\text{añadido}}=\frac{d_{\text{principal}}-d_{\text{refuerzo}}}{c}+\tau_{e,\text{principal}}-\tau_{e,\text{refuerzo}}$$
- \(d\): distancia de cada fuente al mismo punto de escucha; \(\tau_e\): latencias electrónicas ya existentes en cada camino (procesadores, red, amplificadores).
- Ejemplo: 24 m al principal y 7 m al refuerzo, a 343 m/s y misma latencia: unos 49,6 ms. Es un punto de partida: se verifica midiendo, y el ajuste de precedencia (unos milisegundos extra) se decide después de alinear.
:::
::: formula Variación de nivel con la distancia
$$\Delta L=20\log\frac{r_2}{r_1}\ \text{(fuente puntual)} \qquad \Delta L=10\log\frac{r_2}{r_1}\ \text{(fuente lineal, campo cercano)}$$
:::

::: formula SPL de un sistema
$$SPL=S_{1W/1m}+10\log P-20\log r \qquad \Delta L_N=10\log N\ \text{a}\ 20\log N$$
- Suma de \(N\) cajas: incoherente (+10 log N) a coherente en graves (+20 log N).
:::

::: formula Límite de campo cercano de un line array
$$d_F\approx\frac{H^{2}f}{2c}$$
- \(H\): altura del arreglo. Hasta \(d_F\) el arreglo cae ≈3 dB por duplicación de distancia.
:::

::: formula Acoplamiento y lóbulos en arreglos
$$f_{\max}\approx\frac{c}{2s}$$
- \(s\): separación entre centros acústicos. Por encima de \(f_{\max}\) aparecen lóbulos laterales.
:::

::: formula Arreglos de subwoofers
$$t_k=\frac{k\,s}{c}\ \text{(end-fire)} \qquad t_{\text{trasero}}=\frac{s}{c}\ \text{+ polaridad invertida (cardioide)}$$
:::

::: formula Filtro peine por dos fuentes
$$f_{\text{nulo},n}=\frac{2n+1}{2\,\Delta t} \qquad \Delta t=\frac{\Delta d}{c}$$
:::

::: formula Ganancia acústica potencial y necesaria
$$PAG=20\log\frac{D_1\,D_0}{D_s\,D_2}-10\log NOM-6 \qquad NAG=20\log\frac{D_0}{EAD}$$
- \(D_0\): orador–oyente más lejano; \(D_1\): micrófono–altavoz; \(D_2\): altavoz–oyente más lejano; \(D_s\): orador–micrófono; \(EAD\): distancia acústica equivalente (a qué distancia se oiría bien sin sistema); \(NOM\): micrófonos abiertos. Todas las distancias en el mismo plano y unidad.
- Convención de Shure: la penalización por micrófonos abiertos y el margen de estabilidad de 6 dB se restan de PAG. El sistema funciona si \(PAG \ge NAG\).
- Ejemplo: \(D_0=20\), \(D_1=6\), \(D_2=15\), \(D_s=0{,}6\), \(EAD=2\) m y dos micrófonos abiertos: PAG ≈ 13,5 dB y NAG = 20 dB, no alcanza. Acercar el micrófono a 0,3 m (+6 dB) y cerrar el segundo (+3 dB) da PAG ≈ 22,5 dB ≥ 20 dB.
:::
::: formula Cobertura de un altavoz
$$W=2d\tan\frac{\theta}{2}$$
- \(\theta\): ángulo de cobertura (−6 dB); \(d\): distancia al plano de audiencia.
:::

### 13.18 Video, pantallas y energía eléctrica

<!-- desc: Ancho de banda de video, pantallas LED, proyección, potencia, corriente y caída de tensión. -->

::: formula Ancho de banda de video sin compresión
$$R=W\cdot H\cdot fps\cdot b \qquad b_{4:2:2}=2\,N_{\text{bit}} \qquad b_{4:4:4}=3\,N_{\text{bit}} \qquad b_{4:2:0}=1{,}5\,N_{\text{bit}}$$
:::

::: formula Pantallas LED
$$\frac{\text{px}}{\text{m}^{2}}=\left(\frac{1000}{p}\right)^{2} \qquad \text{resolución}=\frac{\text{lado [mm]}}{p} \qquad d_{\min}\approx p\ [\text{m}] \qquad d_{\text{ópt}}\approx(2\text{–}3)\,p$$
- \(p\): pixel pitch [mm].
:::

::: formula Proyección e iluminancia
$$\text{tiro}=\frac{d}{W} \qquad E=\frac{\Phi}{A}\ [\text{lx}] \qquad E=\frac{I}{d^{2}} \qquad D_{\text{haz}}=2d\tan\frac{\theta}{2}$$
:::

::: formula Potencia y corriente en instalaciones
$$I_{1\varphi}=\frac{P}{V\cdot FP} \qquad I_{3\varphi}=\frac{P}{\sqrt3\,V_L\cdot FP} \qquad I_{\text{continua}}\le0{,}8\,I_{\text{breaker}}$$
:::

::: formula Caída de tensión
$$\Delta V_{1\varphi}=\frac{2\,L\,I\,R_{\text{km}}}{1000} \qquad \Delta V_{3\varphi}=\frac{\sqrt3\,L\,I\,R_{\text{km}}}{1000} \qquad \%\Delta V=100\frac{\Delta V}{V}$$
- \(L\) [m], \(R_{\text{km}}\) [Ω/km]. Objetivo ≤3 % en ramales y ≤5 % total.
:::

::: formula Energía consumida
$$E=P\cdot t\ [\text{kWh}] \qquad \text{costo}=E\cdot\text{tarifa}$$
:::

### 13.19 Estadística, metrología e incertidumbre

<!-- desc: Media y varianza, incertidumbre de la media y de una medida derivada, incertidumbre expandida, promedios en dB y regresión lineal. -->

::: formula Media y varianza muestral
$$\bar x=\frac1n\sum_{i=1}^{n}x_i \qquad s^{2}=\frac{1}{n-1}\sum_{i=1}^{n}\left(x_i-\bar x\right)^{2}$$
- \(s\): desviación típica muestral. Se divide entre \(n-1\) porque la media se estimó con los mismos datos.
:::

::: formula Incertidumbre típica de la media (tipo A)
$$u(\bar x)=\frac{s}{\sqrt n}$$
- Para observaciones independientes en condiciones comparables (la misma posición, repetida). La dispersión entre butacas describe variación espacial: responde otra pregunta.
:::

::: formula Incertidumbre por resolución o por límites (tipo B)
$$u=\frac{a}{\sqrt3} \qquad u_{\text{resolución}}=\frac{\delta}{2\sqrt3}$$
- \(a\): semiamplitud de un intervalo donde el valor puede estar con igual probabilidad (distribución rectangular); \(\delta\): resolución del instrumento. Un sonómetro que muestra décimas tiene \(u \approx 0{,}03\) dB por resolución.
:::

::: formula Propagación de incertidumbre
$$u_c^{2}(y)=\sum_{i}\left(\frac{\partial f}{\partial x_i}\right)^{2}u^{2}(x_i)+2\sum_{i<j}\frac{\partial f}{\partial x_i}\frac{\partial f}{\partial x_j}\,u(x_i,x_j)$$
- Aproximación de primer orden para \(y=f(x_1,\dots,x_n)\). Con entradas independientes, el término de covarianza desaparece.
- Ejemplo: diferencia de dos distancias con incertidumbres independientes de 0,10 m: \(\sqrt{0{,}10^2+0{,}10^2}\approx0{,}14\) m. Referencia: [JCGM, Guía GUM](https://www.bipm.org/en/committees/jc/jcgm/publications).
:::

::: formula Incertidumbre expandida
$$U=k\,u_c$$
- \(k=2\) da un intervalo de aproximadamente 95 % si la distribución es cercana a la normal. Expresar el resultado como \(y \pm U\) e indicar \(k\).
:::

::: formula Promedio de niveles en decibeles
$$\bar L=10\log\left(\frac1n\sum_{i=1}^{n}10^{L_i/10}\right)$$
- Promedio energético: 90 y 80 dB promedian 87,4 dB, no 85. El promedio aritmético solo es aceptable si los valores difieren poco.
:::

::: formula Regresión lineal por mínimos cuadrados
$$m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^{2}} \qquad b=\bar y-m\bar x \qquad R^{2}=1-\frac{\sum(y_i-\hat y_i)^{2}}{\sum(y_i-\bar y)^{2}}$$
- \(m\): pendiente; \(b\): intercepto; \(R^2\): fracción de la variación explicada por la recta. Revisar siempre los residuos: un \(R^2\) alto no garantiza que el modelo sea lineal.
:::

::: formula Coeficiente de correlación de Pearson
$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^{2}\,\sum(y_i-\bar y)^{2}}}$$
- Va de −1 a 1 y mide relación lineal, no causalidad.
:::

### 13.20 Control, redes, sincronía y fabricación

<!-- desc: Direccionamiento DMX, reloj de bits I²S/TDM, margen óptico, deriva entre relojes, conversiones muestras-ms-cuadros, resolución LED y tolerancias. -->

::: formula Direccionamiento DMX por bloques
$$\text{fin}=\text{inicio}+\text{huella}-1 \qquad N_{\max}=\left\lfloor\frac{513-\text{inicio}}{\text{huella}}\right\rfloor$$
- Bloques iguales y contiguos en un universo, con inicio de 1 a 512. Desde 001 caben 9 luminarias de 53 canales (001–477) y quedan libres 478–512.
- Con huellas distintas, sumar huellas en orden y comprobar que ningún fin pase de 512 ni se solape con el inicio siguiente.
:::

::: formula Reloj de bits de audio serial
$$f_{BCLK}=f_s\times N_{\text{ranuras}}\times N_{\text{bits por ranura}}$$
- I²S estéreo: 2 ranuras. TDM: 4, 8 o 16. A 48 kHz, 8 ranuras de 32 bits dan 12,288 MHz. Cuentan las ranuras físicas, no los bits útiles. Ver [Audio serial](#ref:5.7).
:::

::: formula Ancho de banda de audio sin comprimir
$$R=N_{\text{canales}}\,f_s\,N_{\text{bits}}$$
- 64 canales a 48 kHz y 24 bits: 73,7 Mb/s de carga útil, sin contar encabezados de paquete.
:::

::: formula Margen de un enlace de fibra
$$M=P_{Tx,\min}-S_{Rx}-\left(\alpha L+N_c\,L_c+N_e\,L_e\right)$$
- \(P_{Tx,\min}\) [dBm]: potencia mínima del transmisor; \(S_{Rx}\) [dBm]: sensibilidad del receptor; \(\alpha\) [dB/km]: atenuación de la fibra; \(L_c, L_e\): pérdida por conector y por empalme.
- Ejemplo: −5 dBm, −17 dBm y 7 dB de pérdidas dejan 5 dB. Ver [Fallas de red y presupuestos](#ref:8.8).
:::

::: formula Deriva entre dos relojes libres
$$\Delta t\approx T\,\Delta_{\text{ppm}}\times10^{-6}$$
- Con 50 ppm de diferencia durante una hora: 0,18 s, unos 4,5 cuadros a 25 fps. Un desfase fijo al inicio no crece; la deriva sí, y se corrige con un reloj común.
:::

::: formula Conversión entre muestras, tiempo y cuadros
$$t=\frac{N}{f_s} \qquad N_{\text{cuadros}}=t\cdot fps \qquad N_{\text{muestras por cuadro}}=\frac{f_s}{fps}$$
- Un cuadro a 25 fps dura 40 ms, que son 1920 muestras a 48 kHz. A 29,97 fps no hay un número entero de muestras por cuadro.
:::

::: formula Resolución de una pantalla LED por gabinetes
$$W_{px}=N_{\text{columnas}}\,W_{\text{gabinete,px}} \qquad H_{px}=N_{\text{filas}}\,H_{\text{gabinete,px}}$$
- 12 × 6 gabinetes de 128 × 128 píxeles: 1536 × 768. Repartir los píxeles por puerto del procesador según su límite. Ver [Cadena de señal de video](#ref:3.6).
:::

::: formula Acumulación de tolerancias
$$T_{\text{peor caso}}=\sum_i\left|t_i\right| \qquad T_{\text{RSS}}=\sqrt{\sum_i t_i^{2}}$$
- Para una cadena lineal de cotas con coeficientes ±1. Tres piezas de ±0,2 mm: ±0,6 mm en el peor caso y unos ±0,35 mm estadísticos (esto último supone variaciones independientes y centradas).
:::

::: formula Compensación de kerf
$$d_{\text{trayectoria}}=d_{\text{pieza}}\pm\frac{k}{2}$$
- \(k\): ancho del corte. Hacia afuera en contornos exteriores y hacia adentro en agujeros. Ver [Tolerancias y kerf](#ref:6.7).
:::


---

## 14. FORMATOS DE ARCHIVO

### 14.1 Audio sin compresión (PCM)

<!-- desc: WAV, BWF, RF64, W64, AIFF y CAF: audio sin comprimir para grabar, editar y entregar. -->

::: ficha WAV
titulo: Waveform Audio File Format
ext: .wav
tipo: PCM sin compresión
resumen: El formato universal de audio sin compresión en estudios, DAWs, consolas y grabadoras.
specs: Profundidad=8, 16, 24 bit entero o 32/64 bit flotante; Frecuencias=8 kHz a 384 kHz o más; Canales=1 a 18+ (WAVE_FORMAT_EXTENSIBLE); Tamaño máx.=4 GB; Orden de bytes=little-endian
---
Creado por Microsoft e IBM (1991) sobre la estructura RIFF: una cabecera con «chunks» (fmt, data y opcionales como LIST o cue). Guarda las muestras tal cual, sin pérdida ni procesamiento, por lo que cualquier programa lo abre.

- **Ventajas**: compatibilidad total, edición sin pérdida, decodificación sin carga de CPU.
- **Limitaciones**: archivos grandes (≈10 MB por minuto en estéreo 44,1 kHz/16 bit), límite de 4 GB por el campo de 32 bit y metadatos pobres.
- **Úsalo para**: grabación, edición, mezcla, entrega de stems y masters.
:::

::: ficha BWF
titulo: Broadcast Wave Format
ext: .wav
tipo: PCM + metadatos de producción
resumen: WAV con un chunk «bext» que añade fecha, origen, descripción y la posición de tiempo de la grabación.
specs: Base=WAV (EBU Tech 3285); Metadatos=bext (TimeReference en muestras), iXML, LIST; Compatibilidad=se abre como WAV normal; Uso típico=grabadoras de campo, post, multipista
---
El campo TimeReference indica en qué muestra desde la medianoche empieza el archivo, de modo que un DAW puede colocarlo en su timecode original. El chunk iXML lleva escena, toma, nombres de pista y notas del sonidista.

- **Ventajas**: sincronía automática con imagen y con otras grabadoras; trazabilidad.
- **Limitaciones**: hereda el límite de 4 GB del WAV (salvo RF64/BW64).
- **Úsalo para**: sonido directo, grabaciones de conciertos con timecode, intercambio con postproducción.
:::

::: ficha RF64 / BW64
titulo: WAV de 64 bit
ext: .wav
tipo: PCM sin límite de tamaño
resumen: Variante del WAV con campos de tamaño de 64 bit para grabaciones largas o multicanal de más de 4 GB.
specs: Tamaño máx.=prácticamente ilimitado; Norma=EBU Tech 3306 (RF64), ITU-R BS.2088 (BW64); Metadatos=bext, ADM (BW64); Uso=multipista larga, masters inmersivos
---
Cuando el archivo supera 4 GB, el campo de tamaño se marca como −1 y el valor real se guarda en un chunk «ds64». BW64 es la versión de la ITU que además transporta metadatos ADM para audio inmersivo.

- **Ojo**: programas antiguos pueden no abrirlo; algunas grabadoras lo dividen automáticamente en archivos de 4 GB.
:::

::: ficha W64
titulo: Sony Wave64
ext: .w64
tipo: PCM sin límite de tamaño
resumen: Alternativa de Sony (Sound Forge, Vegas) al WAV con campos de 64 bit; soportado por REAPER, Audacity y libsndfile.
specs: Tamaño máx.=prácticamente ilimitado; Estructura=GUID en lugar de identificadores de 4 caracteres; Soporte=menor que RF64
:::

::: ficha AIFF / AIFF-C
titulo: Audio Interchange File Format
ext: .aif .aiff .aifc
tipo: PCM sin compresión
resumen: Equivalente del WAV creado por Apple (1988); muy usado en Logic y en el ecosistema Mac.
specs: Profundidad=8–32 bit; Orden de bytes=big-endian (AIFF), little-endian «sowt» (AIFF-C); Metadatos=ID3, marcadores, loops; Tamaño máx.=4 GB
---
Basado en IFF. AIFF-C permite compresión (casi siempre se usa sin comprimir). Soporta marcadores e información de loop útiles en samplers.

- **Úsalo para**: intercambio con usuarios de Mac; en la práctica WAV y AIFF son intercambiables en calidad.
:::

::: ficha CAF
titulo: Core Audio Format
ext: .caf
tipo: Contenedor de audio de Apple
resumen: Contenedor sin límite de tamaño que admite PCM, ALAC, AAC y otros; formato interno de Logic y GarageBand.
specs: Tamaño máx.=64 bit; Códecs=PCM, ALAC, AAC, Opus, etc.; Soporte=Apple (macOS/iOS), limitado fuera
:::

### 14.2 Audio sin pérdidas (lossless)

<!-- desc: FLAC, ALAC, WavPack y APE: compresión que reconstruye la señal exacta. -->

::: ficha FLAC
titulo: Free Lossless Audio Codec
ext: .flac
tipo: Compresión sin pérdidas
resumen: Reduce el tamaño entre 40 y 60 % y reconstruye las muestras exactas; abierto, libre de patentes y el estándar de archivo hi-fi.
specs: Profundidad=4–32 bit; Frecuencias=hasta 655 kHz; Canales=1–8; Metadatos=Vorbis comments, carátula, cue; Niveles=0 (rápido) a 8 (máxima compresión)
---
Usa predicción lineal y codificación de residuos (Rice). La compresión es simétrica en calidad: el nivel solo cambia el tiempo de codificación y el tamaño, nunca el sonido. Incluye una suma MD5 del audio para verificar integridad.

- **Ventajas**: abierto, robusto, verificable, soporte en casi todo (excepto algunos productos Apple antiguos).
- **Limitaciones**: los DAWs lo importan pero rara vez graban en él.
- **Úsalo para**: archivo de masters y discografía, distribución en tiendas hi-fi y Bandcamp.
:::

::: ficha ALAC
titulo: Apple Lossless Audio Codec
ext: .m4a
tipo: Compresión sin pérdidas
resumen: Equivalente de FLAC de Apple, abierto desde 2011; es el formato de Apple Music Lossless.
specs: Profundidad=16–32 bit; Frecuencias=hasta 384 kHz; Canales=hasta 8; Contenedor=MP4 (.m4a) o CAF
- **Úsalo para**: bibliotecas en iTunes/Música y dispositivos Apple.
:::

::: ficha WavPack
titulo: WavPack
ext: .wv (.wvc)
tipo: Sin pérdidas o híbrido
resumen: Códec abierto con modo híbrido: un archivo con pérdida pequeño más un archivo de corrección que restaura el original exacto.
specs: Profundidad=hasta 32 bit flotante; Canales=hasta 256; Extra=soporta DSD
:::

::: ficha APE
titulo: Monkey's Audio
ext: .ape
tipo: Compresión sin pérdidas
resumen: Compresión algo mayor que FLAC pero decodificación más pesada y poco soporte fuera de Windows; hoy se prefiere FLAC.
specs: Profundidad=8–32 bit; Soporte=limitado
:::

### 14.3 Audio con pérdida (lossy)

<!-- desc: MP3, AAC, Vorbis, Opus y WMA: compresión perceptual para distribución. -->

::: ficha MP3
titulo: MPEG-1/2 Audio Layer III
ext: .mp3
tipo: Compresión perceptual con pérdida
resumen: El formato comprimido más compatible del mundo; libre de patentes desde 2017.
specs: Bitrate=32–320 kbps (CBR, VBR, ABR); Frecuencias=hasta 48 kHz; Canales=mono, estéreo, joint stereo; Metadatos=ID3v2; Retardo=añade silencio al inicio (gapless requiere metadatos LAME)
---
Elimina lo que el modelo psicoacústico considera enmascarado. A 320 kbps CBR o VBR V0 (codificador LAME) es transparente para la mayoría de oyentes; por debajo de 128 kbps aparecen artefactos (pre-eco, «chirridos» en agudos).

- **Ventajas**: lo reproduce todo.
- **Limitaciones**: menos eficiente que AAC u Opus; no apto para reeditar (cada recodificación degrada).
- **Úsalo para**: compartir maquetas, previas y podcasts cuando prima la compatibilidad.
:::

::: ficha AAC
titulo: Advanced Audio Coding
ext: .m4a .aac .mp4
tipo: Compresión perceptual con pérdida
resumen: Sucesor del MP3, más eficiente: 256 kbps AAC suena igual o mejor que 320 kbps MP3. Estándar de Apple Music, YouTube y transmisión digital.
specs: Perfiles=AAC-LC, HE-AAC v1 (SBR), HE-AAC v2 (SBR+PS), xHE-AAC; Bitrate=24–320+ kbps; Canales=hasta 48; Contenedor=MP4/M4A, ADTS
---
HE-AAC añade replicación de banda espectral para bitrates bajos (radio por internet a 48–64 kbps). xHE-AAC adapta el bitrate en tiempo real y gestiona sonoridad (usado por Netflix y en radio digital).

- **Úsalo para**: entrega de audio comprimido de alta calidad, video MP4, streaming.
:::

::: ficha Ogg Vorbis
titulo: Vorbis en contenedor Ogg
ext: .ogg .oga
tipo: Compresión perceptual con pérdida
resumen: Códec abierto y libre de patentes, muy usado en videojuegos y antes en Spotify; hoy lo reemplaza Opus.
specs: Bitrate=≈45–500 kbps (VBR por calidad q-1 a q10); Canales=hasta 255; Soporte=amplio salvo Apple antiguo
:::

::: ficha Opus
titulo: Opus (IETF RFC 6716)
ext: .opus .ogg .webm
tipo: Compresión con pérdida de baja latencia
resumen: El códec más eficiente de uso general: excelente en voz y música desde 6 hasta 510 kbps, con latencia de 5 a 66,5 ms.
specs: Bitrate=6–510 kbps; Frecuencia interna=48 kHz; Latencia=5–66,5 ms (20 ms por defecto); Canales=hasta 255; Uso=WebRTC, Discord, Zoom, YouTube, WhatsApp
---
Combina SILK (voz) y CELT (música) y cambia entre ellos según la señal. A 96–128 kbps estéreo es transparente para la mayoría.

- **Úsalo para**: streaming, VoIP, audio en web y transmisiones de baja latencia.
:::

::: ficha WMA
titulo: Windows Media Audio
ext: .wma
tipo: Compresión con pérdida (propietaria)
resumen: Formato de Microsoft de la era 2000; existen variantes Pro y Lossless. Hoy es legado: conviértelo a FLAC o AAC.
specs: Estado=legado; Soporte=Windows, limitado en otros sistemas
:::

### 14.4 Alta resolución, multicanal e inmersivo

<!-- desc: DSD, Dolby, DTS, ADM, MPEG-H, Ambisonics e IAMF: alta resolución, multicanal e inmersivo. -->

::: ficha DSD (DSF / DFF)
titulo: Direct Stream Digital
ext: .dsf .dff
tipo: Modulación delta-sigma de 1 bit
resumen: Formato del SACD: un bit a frecuencias muy altas (DSD64 = 2,8224 MHz, 64 × 44,1 kHz) en lugar de muestras PCM multibit.
specs: Frecuencias=DSD64, DSD128, DSD256, DSD512; Profundidad=1 bit; Metadatos=ID3 (DSF), pocos (DFF); Edición=requiere convertir a PCM (DXD 352,8 kHz)
---
El ruido de cuantización se desplaza a ultrasonidos (noise shaping). Muy valorado en el mundo audiófilo; no se puede mezclar ni procesar directamente, por lo que la producción suele hacerse en PCM de alta resolución.
:::

::: ficha Dolby Digital / Dolby Digital Plus
titulo: AC-3 / E-AC-3
ext: .ac3 .ec3
tipo: Multicanal con pérdida
resumen: AC-3 (5.1, hasta 640 kbps) es el estándar de DVD y TV; E-AC-3 es más eficiente y transporta Dolby Atmos en streaming mediante objetos (JOC).
specs: Canales=hasta 5.1 (AC-3), 7.1 + Atmos (E-AC-3 JOC); Bitrate=96–640 kbps (AC-3), hasta 6 Mbps (E-AC-3); Metadatos=dialnorm, compresión de rango dinámico
:::

::: ficha Dolby TrueHD / Dolby Atmos
titulo: Audio sin pérdidas e inmersivo de Dolby
ext: .thd .mlp · máster ADM BWF / .atmos
tipo: Lossless multicanal + objetos
resumen: TrueHD es el formato sin pérdidas del Blu-ray y transporta Atmos; el máster de Atmos se entrega como ADM BWF con lechos (beds) y hasta 118 objetos.
specs: Canales=lechos de hasta 7.1.2 + objetos (hasta 128 elementos en total); Entrega a streaming=E-AC-3 JOC o AC-4 IMS (binaural en auriculares)
:::

::: ficha DTS
titulo: Familia DTS (Core, HD MA, DTS:X)
ext: .dts
tipo: Multicanal con y sin pérdida
resumen: Alternativa a Dolby en cine en casa: DTS Core con pérdida, DTS-HD Master Audio sin pérdidas y DTS:X inmersivo basado en objetos.
specs: Canales=5.1 a 7.1 + objetos (DTS:X); Soporte=Blu-ray, receptores AV
:::

::: ficha ADM BWF
titulo: Audio Definition Model en Broadcast Wave
ext: .wav
tipo: Máster inmersivo abierto
resumen: WAV (BW64) con metadatos XML ADM que describen lechos, objetos, posiciones y automatización; es el formato de entrega de másteres Dolby Atmos y MPEG-H.
specs: Normas=ITU-R BS.2076 (ADM), BS.2088 (BW64); Contenido=PCM de todas las pistas + metadatos
:::

::: ficha MPEG-H 3D Audio
titulo: MPEG-H
ext: .mp4 (mha1/mhm1)
tipo: Audio inmersivo y personalizable
resumen: Estándar abierto de audio por objetos para TV (ATSC 3.0, TV 3.0 de Brasil, Corea) y Sony 360 Reality Audio; permite al espectador ajustar diálogo o comentarista.
specs: Elementos=canales, objetos y Ambisonics de orden superior; Renderizado=altavoces o binaural
:::

::: ficha Ambisonics (AmbiX)
titulo: Escena sonora esférica
ext: .wav (AmbiX: orden ACN, normalización SN3D)
tipo: Formato basado en escena
resumen: Representa el campo sonoro completo en armónicos esféricos independientes de los altavoces; se decodifica a cualquier sistema o a binaural.
specs: Canales=(N+1)² → 1.er orden 4, 2.º orden 9, 3.er orden 16; Formatos=A-format (cápsulas del micrófono) y B-format (FuMa antiguo, AmbiX actual); Uso=VR, video 360, YouTube 360
:::

::: ficha IAMF
titulo: Immersive Audio Model and Formats (AOMedia)
ext: .mp4
tipo: Audio inmersivo abierto y libre de regalías
resumen: Formato inmersivo de la Alliance for Open Media (comercializado como Eclipsa Audio) que combina canales, Ambisonics y metadatos de mezcla sobre Opus, AAC o FLAC.
specs: Códecs=Opus, AAC, FLAC, PCM; Uso=streaming (YouTube) y televisores
:::

### 14.5 Control, partituras y proyectos de audio

<!-- desc: MIDI, MusicXML, AAF, OMF, DAWproject, sesiones de DAW, SFZ, DDP y CUE. -->

::: ficha MIDI (SMF)
titulo: Standard MIDI File
ext: .mid .midi
tipo: Datos de interpretación (no audio)
resumen: Guarda notas, velocidades, controladores, tempo y compás; ocupa kilobytes y se abre en cualquier DAW o editor de partituras.
specs: Tipos=0 (una pista) y 1 (multipista); Resolución=PPQN (pulsos por negra, típicamente 480–960); Extensiones=MIDI 2.0 Clip File (.midi2)
:::

::: ficha MusicXML
titulo: Partitura en XML
ext: .musicxml .mxl (comprimido)
tipo: Notación musical
resumen: Estándar abierto para intercambiar partituras con su notación completa entre Sibelius, Dorico, MuseScore, Finale y otros.
specs: Contenido=notas, articulaciones, letras, diseño; Mantenedor=W3C Music Notation Community Group
:::

::: ficha AAF
titulo: Advanced Authoring Format
ext: .aaf
tipo: Intercambio de sesiones
resumen: Lleva la línea de tiempo (clips, fundidos, ganancia y automatización de volumen) entre editores de video, Pro Tools, Nuendo y otros; estándar de la posproducción.
specs: Medios=embebidos o referenciados; Pierde=plugins y ruteos complejos
:::

::: ficha OMF / OMFI
titulo: Open Media Framework
ext: .omf
tipo: Intercambio de sesiones (legado)
resumen: Antecesor de AAF; límite de 2 GB y menos información de automatización. Úsalo solo si el otro sistema no admite AAF.
specs: Estado=legado
:::

::: ficha DAWproject
titulo: Proyecto abierto entre DAWs
ext: .dawproject
tipo: Intercambio de proyectos musicales
resumen: Formato abierto (Bitwig y PreSonus) que transfiere pistas, clips de audio y MIDI, automatización, inserciones y estados de plugins entre DAWs compatibles.
specs: Base=ZIP con XML + audio; Soporte=Bitwig, Fender Studio Pro, Cubase y otros
:::

::: ficha Proyectos nativos de DAW
titulo: Formatos de sesión propietarios
ext: .ptx · .logicx · .als · .cpr · .rpp · .flp
tipo: Sesión del DAW
resumen: Pro Tools, Logic, Ableton Live, Cubase, REAPER y FL Studio; solo se abren en su programa. REAPER (.rpp) es texto plano legible.
specs: Intercambio=exporta stems, AAF o DAWproject; Respaldo=guarda la carpeta completa con el audio
:::

::: ficha SFZ / SF2
titulo: Instrumentos de muestras
ext: .sfz .sf2
tipo: Mapeo de samples
resumen: SFZ es un archivo de texto abierto que mapea WAV/FLAC por nota y velocidad; SF2 (SoundFont) empaqueta muestras y parámetros en un solo archivo.
specs: Reproductores=sforzando, Decent Sampler, Sitala (SFZ), FluidSynth (SF2)
:::

::: ficha DDP
titulo: Disc Description Protocol
ext: carpeta DDP (DDPID, imagen, PQ)
tipo: Máster para fabricación de CD
resumen: Formato estándar para enviar el máster de un CD a fábrica: audio 16 bit/44,1 kHz, orden de pistas, pausas, ISRC, UPC y CD-Text, con suma de verificación.
specs: Herramientas=WaveLab, Sequoia, HOFA DDP, Sonoris DDP Creator
:::

::: ficha CUE sheet
titulo: Hoja de pistas
ext: .cue
tipo: Texto con índices de pista
resumen: Describe las pistas y tiempos de un archivo de audio continuo (álbum en vivo, DJ set) para dividirlo o grabarlo en CD.
:::

### 14.6 Contenedores de video

<!-- desc: MP4, MOV, MKV, MXF, WebM, MPEG-TS y AVI: qué transporta cada contenedor. -->

::: ficha MP4
titulo: MPEG-4 Part 14
ext: .mp4 .m4v .m4a
tipo: Contenedor
resumen: El contenedor más compatible: web, móviles, televisores y redes sociales.
specs: Video=H.264, H.265, AV1, VP9; Audio=AAC, AC-3, E-AC-3, Opus, ALAC, FLAC; Subtítulos=mov_text, WebVTT (limitado); Streaming=MP4 fragmentado (fMP4/CMAF) para HLS y DASH
---
Derivado de QuickTime (ISO Base Media File Format). Para que un MP4 empiece a reproducirse en web antes de descargarse completo, el índice («moov atom») debe ir al inicio (opción faststart).
:::

::: ficha MOV
titulo: QuickTime File Format
ext: .mov
tipo: Contenedor
resumen: Contenedor de Apple, estándar en edición y para ProRes, canales alfa y timecode.
specs: Video=ProRes, H.264, HEVC, DNxHR, Animation; Audio=PCM, AAC; Extra=pista de timecode, múltiples pistas de audio
:::

::: ficha MKV
titulo: Matroska
ext: .mkv .mka
tipo: Contenedor abierto
resumen: Contenedor flexible y abierto: cualquier códec, múltiples pistas de audio y subtítulos, capítulos y adjuntos.
specs: Video=casi cualquiera; Audio=casi cualquiera (incluido FLAC, TrueHD); Subtítulos=SRT, ASS, PGS; Soporte=reproductores (VLC, mpv), limitado en edición
- **Úsalo para**: archivo y reproducción; para edición conviene re-envolver (remux) a MOV o MP4.
:::

::: ficha MXF
titulo: Material Exchange Format
ext: .mxf
tipo: Contenedor profesional (SMPTE)
resumen: Contenedor de broadcast y cámaras profesionales (Sony, Canon, ARRI, Avid) con metadatos ricos y timecode.
specs: Variantes=OP1a (todo en un archivo), OP-Atom (un archivo por pista, Avid); Códecs=XAVC, DNxHD/HR, AVC-Intra, JPEG 2000, ProRes; Uso=broadcast, IMF, DCP
:::

::: ficha WebM
titulo: WebM
ext: .webm
tipo: Contenedor web abierto
resumen: Subconjunto de Matroska para la web con códecs libres de regalías; soportado por navegadores.
specs: Video=VP8, VP9, AV1; Audio=Vorbis, Opus; Extra=admite alfa con VP9
:::

::: ficha MPEG-TS / M2TS
titulo: Transport Stream
ext: .ts .m2ts .mts
tipo: Contenedor de transmisión
resumen: Diseñado para transmisión con errores (TV digital, satélite, IPTV, HLS clásico); M2TS/MTS es la variante de Blu-ray y videocámaras AVCHD.
specs: Paquetes=188 bytes; Códecs=MPEG-2, H.264, HEVC, AAC, AC-3
:::

::: ficha AVI
titulo: Audio Video Interleave
ext: .avi
tipo: Contenedor (legado)
resumen: Contenedor de Microsoft de 1992, sin soporte moderno para B-frames ni metadatos; conviértelo a MP4 o MKV.
specs: Estado=legado
:::

### 14.7 Códecs de edición, intermedios y para servidores de medios

<!-- desc: ProRes, DNxHR, CineForm, HAP, NotchLC y códecs de cámara para editar y reproducir en vivo. -->

::: ficha Apple ProRes
titulo: ProRes 422 Proxy, LT, 422, HQ, 4444, 4444 XQ
ext: .mov (también .mxf)
tipo: Intra-frame para edición
resumen: Estándar de edición y entrega profesional: cada cuadro se comprime solo, por lo que la línea de tiempo responde con fluidez.
specs: Bitrate 1080p29,97=45 / 102 / 147 / 220 / 330 / 500 Mbps; Profundidad=10 bit (422) y 12 bit (4444); Alfa=sí en 4444 y 4444 XQ; Codificación=nativa en Mac, en Windows con Resolve, Premiere, FFmpeg
---
- **Proxy / LT**: offline y proxies.
- **422 / HQ**: edición y entrega estándar (HQ es la entrega habitual para TV y plataformas).
- **4444 / XQ**: VFX, gráficos con transparencia y material HDR exigente.
:::

::: ficha Avid DNxHD / DNxHR
titulo: Códecs de edición de Avid
ext: .mxf .mov
tipo: Intra-frame para edición
resumen: Alternativa multiplataforma a ProRes: DNxHD para HD y DNxHR para cualquier resolución.
specs: Variantes DNxHR=LB, SQ, HQ, HQX (10/12 bit), 444; Alfa=no (DNxHR 444 sin alfa); Uso=Avid Media Composer, Resolve, Premiere en Windows
:::

::: ficha GoPro CineForm
titulo: CineForm
ext: .mov .avi
tipo: Intra-frame por wavelets
resumen: Códec abierto de alta calidad con soporte de alfa y 12 bit, eficiente en CPU; útil en Windows donde no hay ProRes nativo.
specs: Profundidad=10–12 bit; Alfa=sí
:::

::: ficha HAP
titulo: HAP / HAP Alpha / HAP Q
ext: .mov
tipo: Códec para reproducción en tiempo real (GPU)
resumen: Diseñado para VJ y servidores de medios: la GPU decodifica, así que se reproducen muchas capas en alta resolución con muy poca CPU. Estándar en Resolume, TouchDesigner, MadMapper y Millumin.
specs: Variantes=HAP (calidad estándar), HAP Alpha (transparencia), HAP Q (mayor calidad), HAP Q Alpha; Tamaño=grande (bitrate alto); Codificación=Adobe Media Encoder con plugin, FFmpeg, Alley
:::

::: ficha NotchLC
titulo: NotchLC
ext: .mov
tipo: Códec GPU de alta calidad
resumen: Alternativa a HAP con mayor calidad de color (10 bit) para servidores de medios y LED; soportado por disguise, Resolume, Notch y otros.
specs: Profundidad=hasta 10 bit; Alfa=sí; Decodificación=GPU
:::

::: ficha XAVC / AVC-Intra
titulo: Códecs de cámara profesional
ext: .mxf .mp4
tipo: H.264/HEVC intra o long-GOP
resumen: Formatos de grabación de Sony (XAVC, XAVC S, XAVC HS) y Panasonic (AVC-Intra/AVC-Ultra) a 10 bit 4:2:2, aptos para edición directa en equipos modernos.
specs: Profundidad=8–10 bit; Muestreo=4:2:0 o 4:2:2; Variantes=Intra (cada cuadro) o Long GOP
:::

::: ficha Códecs con canal alfa
titulo: Video con transparencia
ext: .mov .webm
tipo: Referencia rápida
resumen: Para gráficos y overlays con transparencia usa ProRes 4444, HAP Alpha, NotchLC, CineForm, QuickTime Animation/PNG o VP9 en WebM (web). H.264 no admite alfa.
:::

### 14.8 Códecs de entrega y distribución

<!-- desc: H.264, H.265, AV1, VP9, VVC, MPEG-2 y JPEG 2000 para entregar y distribuir. -->

::: ficha H.264 / AVC
titulo: Advanced Video Coding (ITU-T H.264 / MPEG-4 Part 10)
ext: .mp4 .mov .mkv .ts
tipo: Inter-frame (long GOP)
resumen: El códec de video más compatible: web, redes sociales, streaming en vivo, Blu-ray y videoconferencia.
specs: Perfiles=Baseline, Main, High, High 10, High 4:2:2; Profundidad=8 bit típico (10 bit en High 10); Resolución=hasta 4K (niveles 5.x–6.x); Hardware=decodificación universal
---
Comprime aprovechando la redundancia entre cuadros (cuadros I, P y B dentro de un GOP). Para streaming en vivo se usa CBR con keyframe cada 2 s; para archivos, VBR o CRF (≈18–23 con x264).

- **Limitaciones**: menos eficiente que HEVC/AV1; HDR poco práctico.
:::

::: ficha H.265 / HEVC
titulo: High Efficiency Video Coding
ext: .mp4 .mov .mkv
tipo: Inter-frame
resumen: Aproximadamente la mitad del bitrate de H.264 a igual calidad; estándar para 4K, HDR10 y Dolby Vision y para la grabación de muchas cámaras y teléfonos.
specs: Profundidad=8, 10, 12 bit; Muestreo=4:2:0, 4:2:2, 4:4:4; HDR=HDR10, HLG, Dolby Vision; Licencias=complejas (varios pools de patentes)
:::

::: ficha AV1
titulo: AOMedia Video 1
ext: .mp4 .webm .mkv
tipo: Inter-frame libre de regalías
resumen: Códec abierto de la Alliance for Open Media; unos 30 % más eficiente que HEVC. Lo usan YouTube, Netflix y plataformas web.
specs: Profundidad=8–12 bit; HDR=sí; Codificación=lenta por software (SVT-AV1 la acelera), por hardware en GPUs recientes; Decodificación=hardware en equipos recientes
:::

::: ficha VP9
titulo: VP9 (Google)
ext: .webm .mp4
tipo: Inter-frame libre de regalías
resumen: Predecesor de AV1, eficiencia similar a HEVC; muy usado por YouTube y en web.
specs: Profundidad=8–12 bit; Alfa=sí (WebM)
:::

::: ficha H.266 / VVC
titulo: Versatile Video Coding
ext: .mp4 .mkv
tipo: Inter-frame
resumen: Sucesor de HEVC (2020) con cerca de 50 % menos bitrate; adopción todavía incipiente.
specs: Uso=8K, 360°, TV de nueva generación
:::

::: ficha MPEG-2 Video
titulo: H.262 / MPEG-2
ext: .mpg .m2v .ts .vob
tipo: Inter-frame (legado)
resumen: Códec del DVD y de la televisión digital de primera generación; aún presente en algunas cadenas de broadcast.
specs: Estado=legado
:::

::: ficha JPEG 2000
titulo: JPEG 2000 (wavelets)
ext: .mxf .j2c
tipo: Intra-frame
resumen: Códec del cine digital (DCP) y del archivo audiovisual en modo sin pérdidas; también en IMF.
specs: Profundidad=hasta 16 bit; Modos=con o sin pérdida; Uso=DCP (hasta 250 Mbps), archivo
:::

### 14.9 Formatos RAW de cámara

<!-- desc: BRAW, ProRes RAW, R3D, ARRIRAW, CinemaDNG y RAW de Canon y Sony. -->

::: ficha Blackmagic RAW (BRAW)
titulo: Blackmagic RAW
ext: .braw
tipo: RAW parcialmente revelado
resumen: RAW de las cámaras Blackmagic con relación de compresión o calidad constante; ISO y balance de blancos ajustables en DaVinci Resolve.
specs: Profundidad=12 bit; Compresión=3:1 a 18:1 o Q0–Q5; Soporte=Resolve, Premiere y Avid con plugin
:::

::: ficha ProRes RAW
titulo: Apple ProRes RAW
ext: .mov
tipo: RAW comprimido
resumen: Datos del sensor con la eficiencia de ProRes; grabado por monitores Atomos y algunas cámaras.
specs: Variantes=ProRes RAW y ProRes RAW HQ; Soporte=Final Cut Pro, Premiere, Resolve
:::

::: ficha REDCODE RAW
titulo: R3D
ext: .r3d
tipo: RAW comprimido por wavelets
resumen: Formato de las cámaras RED, con calidades HQ, MQ y LQ.
specs: Profundidad=16 bit; SDK=RED SDK en Resolve, Premiere, Avid
:::

::: ficha ARRIRAW
titulo: ARRIRAW
ext: .ari .mxf
tipo: RAW sin compresión (o HDE)
resumen: Datos sin comprimir de las cámaras ARRI (Alexa); estándar en cine de alta gama. HDE es una codificación sin pérdidas más ligera.
specs: Profundidad=12–13 bit log; Tamaño=muy grande
:::

::: ficha CinemaDNG
titulo: Cinema DNG
ext: .dng (secuencia)
tipo: RAW abierto (Adobe)
resumen: Secuencia de imágenes DNG, un archivo por cuadro; usado por cámaras antiguas de Blackmagic y algunos drones.
specs: Estado=en desuso frente a BRAW y ProRes RAW
:::

::: ficha Canon Cinema RAW Light / Sony X-OCN
titulo: RAW de Canon y Sony
ext: .crm · .mxf
tipo: RAW comprimido
resumen: Formatos RAW de las cámaras de cine de Canon (Cinema RAW Light) y Sony (X-OCN), con tamaños cercanos a los de ProRes.
:::

### 14.10 Subtítulos, listas de edición y metadatos

<!-- desc: SRT, WebVTT, closed captions, TTML, ASS, EDL y líneas de tiempo intercambiables. -->

::: ficha SRT
titulo: SubRip Subtitle
ext: .srt
tipo: Subtítulos en texto
resumen: El formato de subtítulos más simple y compatible: número, tiempos de entrada y salida y texto.
specs: Estilos=mínimos (cursiva, negrita); Soporte=universal (YouTube, reproductores, editores)
:::

::: ficha WebVTT
titulo: Web Video Text Tracks
ext: .vtt
tipo: Subtítulos para web
resumen: Estándar de subtítulos en HTML5 y HLS, con posicionamiento y estilos CSS.
specs: Soporte=navegadores, HLS, Vimeo, YouTube
:::

::: ficha CEA-608 / CEA-708 (SCC)
titulo: Closed captions de televisión
ext: .scc .mcc
tipo: Subtítulos para personas sordas (EE. UU.)
resumen: Subtítulos embebidos en la señal de video de broadcast; SCC es el formato de archivo habitual para entregarlos.
:::

::: ficha TTML / IMSC
titulo: Timed Text Markup Language
ext: .ttml .xml .dfxp
tipo: Subtítulos en XML
resumen: Formato XML que exigen Netflix (IMSC 1.1) y la distribución profesional; admite estilos y posicionamiento precisos.
:::

::: ficha ASS / SSA
titulo: Advanced SubStation Alpha
ext: .ass .ssa
tipo: Subtítulos con estilos avanzados
resumen: Subtítulos con tipografía, colores, posiciones y animaciones; usados en karaoke y anime.
:::

::: ficha EDL (CMX 3600)
titulo: Edit Decision List
ext: .edl
tipo: Lista de edición en texto
resumen: Lista de cortes con timecodes de origen y destino; simple y universal, pero limitada a una pista de video y pocas de audio.
:::

::: ficha FCPXML / XML / OTIO
titulo: Líneas de tiempo intercambiables
ext: .fcpxml .xml .otio
tipo: Intercambio de proyectos de video
resumen: FCPXML (Final Cut Pro), XML de Premiere/FCP7 y OpenTimelineIO (abierto, de la Academia de Cine) intercambian líneas de tiempo completas entre editores y con color o VFX.
:::

---

### 14.11 Datos de equipos, escenas y mediciones

<!-- desc: GDTF, MVR, GLL, CLF, FRD y ZMA, IES y LDT, y SOFA: formatos con los que se intercambian datos de luminarias, altavoces y mediciones. -->

::: ficha GDTF
titulo: General Device Type Format (DIN SPEC 15800)
ext: .gdtf
tipo: Descripción de luminarias
resumen: Archivo abierto que describe una luminaria: modos DMX, geometría, ruedas, emisores y modelo 3D. Lo leen consolas, visualizadores y CAD.
---
Contenedor ZIP con XML y modelos 3D. Lo publican los fabricantes en GDTF Share. Comprobar revisión y modo frente al manual del equipo. Ver [Perfiles GDTF y escenas MVR](#ref:4.6).
:::

::: ficha MVR
titulo: My Virtual Rig
ext: .mvr
tipo: Escena de iluminación y escenografía
resumen: Intercambia una escena completa (posiciones, direcciones DMX, capas, truss y GDTF de cada equipo) entre CAD, consola y visualizador.
---
Al importar, revisar unidades, orientación, modos y conteo de equipos. Usado por Vectorworks, grandMA3, Capture, Depence y otros.
:::

::: ficha GLL
titulo: Generic Loudspeaker Library (AFMG)
ext: .gll
tipo: Datos de directividad de altavoces
resumen: Describe un altavoz o un arreglo con su geometría, directividad por frecuencia, sensibilidad y filtros; se usa en EASE y EASE Focus.
---
Los fabricantes los publican por modelo; el GLL Viewer gratuito muestra polares y respuestas. Confirmar que el GLL corresponde a la versión de firmware y preset usados.
:::

::: ficha CLF
titulo: Common Loudspeaker Format
ext: .cf2 (.cf1 en la versión anterior)
tipo: Datos de directividad de altavoces
resumen: Formato abierto de directividad y respuesta de altavoces, independiente del programa de simulación, con visor gratuito.
:::

::: ficha FRD y ZMA
titulo: Respuesta en frecuencia e impedancia en texto
ext: .frd · .zma
tipo: Mediciones de transductores
resumen: Archivos de texto con columnas frecuencia, magnitud y fase (FRD) o frecuencia, impedancia y fase (ZMA). Son la entrada de simuladores de crossover como VituixCAD o XSim.
---
Anotar con qué micrófono, distancia, ventana y referencia de fase se midieron; dos FRD solo se pueden sumar si comparten la misma referencia temporal.
:::

::: ficha IES y LDT
titulo: Distribución fotométrica de luminarias
ext: .ies · .ldt
tipo: Fotometría
resumen: Describen cómo reparte la luz una luminaria (IES LM-63 en América, EULUMDAT en Europa). Se usan en DIALux, Relux, AGi32 y visualizadores.
:::

::: ficha SOFA
titulo: Spatially Oriented Format for Acoustics (AES69)
ext: .sofa
tipo: Datos acústicos espaciales
resumen: Formato estándar para funciones de transferencia relacionadas con la cabeza (HRTF) y respuestas al impulso direccionales, usado en audio binaural y espacial.
:::
