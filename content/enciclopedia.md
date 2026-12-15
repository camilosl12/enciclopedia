# ENCICLOPEDIA TÉCNICA PERSONAL — Guía de Consulta Integral
### Audio · Acústica · Video/LED · Iluminación y Energía · Electrónica · CAD/Fabricación · Programación/Datos · Redes · Documentos/Formatos · Herramientas Web · Tablas Maestras

> Versión de contenido: diciembre 2026 · Idioma: español · Unidades: SI (con equivalencias imperiales donde la industria las usa)
> Documento fuente para construir la enciclopedia HTML interactiva. Cada sección está escrita para poder convertirse directamente en archivos de datos (`data/audio.js`, `data/acustica.js`, etc.).

---

## 0. CÓMO USAR ESTE DOCUMENTO

### 0.1 Convenciones de etiquetas (para filtros del HTML)

| Campo | Valores permitidos |
|---|---|
| **SO** | `Mac` · `Win` · `Lin` · `Web` · `iOS` · `And` (Android) |
| **Licencia** | `OSS` (código abierto) · `Gratis` · `Freemium` · `Pago` (licencia perpetua) · `Sub` (suscripción) |
| **Tipo** | `Software` · `Formato` · `Protocolo` · `Conector` · `Estándar` · `Glosario` · `WebTool` · `Hardware` · `Fórmula` · `Tabla` |
| **Nivel** | `Básico` · `Intermedio` · `Pro` |

Las tablas de software usan siempre las columnas: **Nombre | SO | Licencia | Uso principal | Fortalezas | Debilidades | Alternativa libre/web**. Las tablas de protocolos/interfaces usan: **Nombre | Capa física/medio | Velocidad | Distancia máx. | Conectores | Aplicaciones**.

### 0.2 Correcciones y mejoras aplicadas a la arquitectura original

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

### 0.3 Índice

1. Audio, Producción Musical y Sonido en Vivo
2. Acústica, Electroacústica y Diseño de Altavoces
3. Video, Pantallas LED, Proyección e Interfaces de Imagen
4. Iluminación Escénica, Show Control, Energía y Rigging
5. Electrónica, Simulación, PCB y Sistemas Embebidos
6. CAD, Planos, Modelado 3D y Fabricación Digital
7. Programación, Ciencia de Datos, Desarrollo Web e IDEs
8. Redes, Conectividad e Infraestructura AV/IT
9. Documentos, Imágenes, Diseño Gráfico y Formatos de Datos
10. Directorio de Páginas Web, Calculadoras y Herramientas Online
11. Tablas Maestras (Cheat Sheets)
12. Apéndices: Organismos de normalización, Esquema de datos para el HTML, Arquitectura de archivos

---
## 1. AUDIO, PRODUCCIÓN MUSICAL Y SONIDO EN VIVO

### 1.1 DAWs y editores de audio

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

### 1.3 Fundamentos de audio digital y DSP (NUEVO)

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

### 1.7 Micrófonos (NUEVO)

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

### 1.8 Sonido en vivo: flujo de trabajo (NUEVO)

#### 1.8.1 Documentación del show
- **Rider técnico**: requerimientos de sistema, consola, monitores, backline, energía.
- **Input list**: canal · fuente · micrófono/DI · soporte · phantom · inserto/notas.
- **Stage plot**: plano de escenario con posiciones, monitores y tomas de corriente.
- **Patch list / Output list**: salidas a PA, subs, monitores, IEM, grabación.
- **Hospitality**: no técnico.

#### 1.8.2 Estructura de ganancia (gain staging)
1. Ganancia de preamplificador hasta que la fuente pique en ≈ −18 a −12 dBFS (consola digital) dejando *headroom*.
2. Filtro pasa-altos (HPF) en todo canal que no necesite graves (voces 80–120 Hz, guitarras 80–100 Hz, overheads 150–300 Hz).
3. Faders cerca de 0 dB (unidad) para máxima resolución.
4. Bus master sin clip; limitador de protección en procesador de sistema.

#### 1.8.3 Realimentación (feedback)
- Causa: ganancia de lazo ≥ 1 en alguna frecuencia.
- Prevención: posición de micrófonos/monitores según patrón polar, distancia, ganancia antes de realimentación (**GBF**), ecualizar monitores ("ring out" con EQ gráfico/paramétrico y RTA), usar IEM.
- **PAG/NAG** (Potential vs Needed Acoustic Gain) para cálculos de sonorización de voz.

#### 1.8.4 Alineación de sistema
- **Velocidad del sonido**: c ≈ 331,3 + 0,606·T(°C) m/s → 343 m/s a 20 °C (≈ 2,92 ms por metro; ≈ 0,89 ms por pie).
- **Delay de torres**: t = distancia/c + 10–15 ms opcional para mantener la localización en el escenario (efecto Haas/precedencia).
- **Alineación sub-top**: igualar fase en la zona de cruce midiendo con función de transferencia (Smaart, SysTune, Open Sound Meter, REW).
- **Arreglos de subwoofers**: arco por delay, **end-fire** (subs en línea, delay = separación/c), **cardioide por gradiente** (un sub invertido y retrasado), **LCR vs sub central**.
- **Ley del cuadrado inverso**: fuente puntual −6 dB al duplicar la distancia; fuente lineal (campo cercano) ≈ −3 dB por duplicación.
- **SPL máximo esperado**: SPL = Sensibilidad (1 W/1 m) + 10·log10(P) − 20·log10(d).

#### 1.8.5 Monitoreo
- **Wedges**: mezcla por auxiliares pre-fader.
- **IEM**: menor volumen en escenario, menos realimentación; usar limitador; vigilar dosis de exposición.
- **Monitoreo personal**: Behringer P16, Aviom, Allen & Heath ME-1, apps (X32-Q, Mixing Station, SQ4You).

#### 1.8.6 Inalámbricos
- Coordinación de frecuencias para evitar intermodulación (Shure Wireless Workbench, Sennheiser WSM).
- Antenas: distancia mínima, línea de vista, distribución de antenas, antenas direccionales (paddle/helicoidales).
- En Colombia, el uso del espectro lo regula la **ANE** (Agencia Nacional del Espectro): verificar bandas permitidas antes de comprar equipos UHF.

#### 1.8.7 Consolas digitales y editores offline

| Familia | Fabricante | Editor offline / app | Protocolos |
|---|---|---|---|
| X32 / M32 | Behringer / Midas | X32-Edit, M32-Edit, Mixing Station | AES50, Ultranet, OSC (UDP 10023) |
| WING | Behringer | WING Edit, Co-Pilot | AES50, StageConnect, Dante/MADI (tarjetas) |
| Midas HD96 / PRO | Midas | HD96 Edit | AES50, MADI, Dante |
| CL / QL / TF / DM3 / DM7 / RIVAGE PM | Yamaha | Yamaha Editor (CL/QL, TF, DM), StageMix | Dante nativo |
| SQ / Avantis / dLive / CQ / Qu | Allen & Heath | MixPad, Director, CQ-MixPad | SLink, dSnake, Dante |
| Si / Vi | Soundcraft (HARMAN) | ViSi Remote | MADI, Dante |
| SD / Quantum | DiGiCo | Offline SD software | MADI, Optocore, Dante |
| VENUE S6L | Avid | VENUE software | AVB, Dante, MADI |
| StudioLive Series III | PreSonus | UC Surface | AVB, USB |

---

### 1.9 Loudness, medición y normalización (NUEVO)

| Estándar / plataforma | Objetivo integrado | True Peak máx. | Notas |
|---|---|---|---|
| **ITU-R BS.1770** | Algoritmo de medición (LUFS/LKFS) | — | Ponderación K, gating |
| **EBU R128** (TV Europa) | −23 LUFS ± 0,5 | −1 dBTP | LRA (rango de sonoridad) como descriptor |
| **ATSC A/85** (TV EE. UU.) | −24 LKFS ± 2 | −2 dBTP | — |
| **Netflix** | −27 LKFS ponderado por diálogo ± 2 | −2 dBTP | Medición *dialog-gated* |
| **Spotify** | −14 LUFS (modos Loud −11, Quiet −19) | −1 dBTP recomendado | Normaliza hacia abajo; hacia arriba solo con margen |
| **YouTube** | ≈ −14 LUFS | −1 dBTP | Solo baja volumen |
| **Apple Music (Sound Check)** | ≈ −16 LUFS | −1 dBTP | — |
| **Tidal / Amazon Music / Deezer** | ≈ −14 / −14 / −15 LUFS | −1 dBTP | Valores de referencia, cambian con el tiempo |
| **Podcast** | −16 LUFS (estéreo) / −19 LUFS (mono) | −1 dBTP | Recomendación habitual (Apple Podcasts) |

**Unidades**: LUFS = LKFS (misma escala). **Momentary** (400 ms), **Short-term** (3 s), **Integrated** (todo el programa), **LRA** (rango), **PLR** (pico-sonoridad).
**Herramientas**: Youlean Loudness Meter (gratis), iZotope Insight, Nugen VisLM, Waves WLM, `pyloudnorm` (Python), `ffmpeg -af loudnorm`.

---

### 1.10 Notación musical (movido desde 2.3)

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

### 1.11 Teoría musical y MIDI de referencia rápida (NUEVO)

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

### 1.12 Glosario de audio (selección)

**ADSR** (envolvente) · **Bus/Grupo/VCA/DCA** (VCA controla nivel sin sumar audio) · **Compresor** (umbral, ratio, ataque, release, knee, makeup; **limitador** = ratio ≥ 10:1) · **De-esser** · **Expansor/Gate** · **Sidechain** · **Headroom** · **Noise floor** · **Crest factor** (pico/RMS) · **THD+N** · **SNR** · **Crossfeed** · **Haas/Precedencia** (< 30–40 ms se fusiona) · **Comb filter** · **Pre/Post-fader** · **Insert/Send/Return** · **Stem** · **Bounce/Render/Freeze** · **Comping** · **Punch-in** · **Pre-roll** · **Click/Metrónomo** · **Groove/Quantize/Swing** · **Sample/Loop/One-shot** · **Round-robin** · **Mastering** (ecualización, compresión, limitación, secuenciación, ISRC, DDP) · **ISRC** (código de grabación) · **UPC/EAN** (código de lanzamiento) · **Metadatos ID3**.

---
## 2. ACÚSTICA, ELECTROACÚSTICA Y DISEÑO DE ALTAVOCES

### 2.1 Software de medición, calibración y análisis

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
- **Sellada**: Qtc objetivo 0,707 (Butterworth, máxima planitud); 0,5 (transitoria, crítica); 1,0+ (más pegada, pico). α = Vas/Vb; Qtc = Qts·√(α+1); Fc = Fs·√(α+1).
- **Bass-reflex (Helmholtz)**: Fb = (c / 2π)·√(Sv / (Vb·Leff)).
- **Longitud de puerto (práctica)**: Lv (cm) = (23 562,5 · Dv² · Np) / (Fb² · Vb) − 0,732·Dv (Dv en cm, Vb en litros, Np = número de puertos, corrección para un extremo con brida). Velocidad del aire en el puerto < ~17 m/s (≈ 5 % de c) para evitar ruido (chuffing); usar bordes redondeados.
- **Volumen neto**: restar volumen del driver, puertos y refuerzos (≈ 5–10 %).

**Tipos de recinto**: sellada · bass-reflex (puerto/ventilada) · radiador pasivo · pasa-banda (4º/6º orden) · baffle infinito · línea de transmisión · bocina frontal / bocina trasera (folded horn) · tapped horn · cardioide (activo o pasivo) · dipolo.

### 2.5 Crossovers (filtros divisores)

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
- 1er orden: L = R / (2π·f) · C = 1 / (2π·f·R)
- 2º orden Butterworth: L = √2·R / (2π·f) ≈ 0,2251·R/f · C = 1 / (2√2·π·f·R) ≈ 0,1125/(R·f)
- 2º orden Linkwitz-Riley: L = R / (π·f) ≈ 0,3183·R/f · C = 1 / (4π·f·R) ≈ 0,0796/(R·f)
- **L-pad** (atenuación A dB, impedancia R): k = 10^(−A/20) · Rs (serie) = R·(1 − k) · Rp (paralelo) = R·k / (1 − k)
- **Red Zobel** (compensación de inductancia): Rz ≈ 1,25·Re · Cz = Le / Rz²
- En la práctica, la impedancia real varía con la frecuencia: simular con mediciones (VituixCAD/XSim) en lugar de usar R nominal.

### 2.6 Acústica de salas

| Parámetro | Definición | Valores de referencia |
|---|---|---|
| **RT60** | Tiempo en que el sonido decae 60 dB | Estudio de control 0,2–0,4 s; sala de grabación 0,4–1,0 s; aula 0,4–0,8 s; teatro 1–1,5 s; sala de concierto sinfónica 1,8–2,2 s; iglesia 2–4+ s |
| **Sabine** | RT60 = 0,161 · V / A, con A = Σ Sᵢ·αᵢ (m², sabinos métricos) | Válido para salas "vivas" (ᾱ < 0,2) |
| **Eyring** | RT60 = 0,161 · V / (−S · ln(1 − ᾱ)) | Mejor para salas absorbentes |
| **Absorción del aire** | Añadir 4·m·V al denominador | Importante en salas grandes y > 2 kHz |
| **EDT** | Early Decay Time (primeros 10 dB × 6) | Percepción de reverberación |
| **T20 / T30** | RT medido con 20 o 30 dB de decaimiento y extrapolado | ISO 3382 |
| **C50** | Claridad para palabra (energía 0–50 ms vs resto) | > 0 dB bueno |
| **C80** | Claridad para música (0–80 ms) | −2 a +2 dB típico en salas de concierto |
| **D50** | Definición (fracción de energía en 50 ms) | > 50 % buena inteligibilidad |
| **STI** | Índice de transmisión del habla (0–1) | < 0,30 malo · 0,30–0,45 pobre · 0,45–0,60 regular · 0,60–0,75 bueno · > 0,75 excelente; evacuación por voz suele exigir ≥ 0,50 |
| **Ruido de fondo (NC/NR/RC)** | Curvas de criterio | Estudio NC 15–20; sala de conciertos NC 15–20; aula ≤ 35 dBA (ANSI S12.60); oficina NC 30–40 |

**Modos propios (resonancias de sala rectangular)**:
f = (c/2)·√((nx/Lx)² + (ny/Ly)² + (nz/Lz)²)
- **Axiales** (una dimensión, los más fuertes): f = n·c / (2L). Sala de 5 m → 34,3 Hz, 68,6 Hz, 102,9 Hz…
- **Tangenciales** (dos dimensiones, −3 dB) y **oblicuos** (tres dimensiones, −6 dB).
- **Proporciones recomendadas** (altura:ancho:largo): Sepmeyer 1 : 1,14 : 1,39 · 1 : 1,28 : 1,54 · 1 : 1,60 : 2,33; Louden 1 : 1,4 : 1,9. Verificar con criterio de Bonello o área de Bolt (calculadora AMROC).
- **Frecuencia de Schroeder**: fs ≈ 2000·√(RT60 / V). Por debajo dominan los modos (tratar con trampas de graves/EQ/posición); por encima, comportamiento estadístico (absorción/difusión).
- **SBIR** (Speaker Boundary Interference Response): cancelaciones por reflexión en la pared trasera/frontal; f = c / (4·d).

### 2.7 Control de ruido y aislamiento

| Concepto | Detalle |
|---|---|
| **Aislamiento ≠ absorción** | Aislar = impedir que el sonido pase (masa, hermeticidad, desacople). Absorber = reducir reflexiones dentro de la sala. Espuma/paneles **no aíslan**. |
| **Ley de masa** | TL ≈ 20·log10(m·f) − 47 dB (incidencia de campo, m en kg/m², f en Hz). Duplicar masa o frecuencia ≈ +6 dB (en la práctica +4 a +5 dB). |
| **Frecuencia de coincidencia** | Caída de aislamiento donde la longitud de onda de flexión iguala la del aire: fc = (c²/2π)·√(m/B). Ej. aprox.: placa de yeso de 12,5 mm ≈ 2,5–3 kHz; vidrio de 6 mm ≈ 2 kHz. |
| **Resonancia masa-aire-masa** | Doble pared: f0 ≈ 60·√((m1 + m2) / (m1·m2·d)) (m en kg/m², d en m). Por debajo de f0 la doble pared aísla peor que una simple. |
| **Puentes acústicos** | Cualquier conexión rígida entre hojas anula el desacople; usar perfiles resilientes, clips, montantes independientes, lana en la cámara. |
| **Flanqueo** | Transmisión por estructuras laterales, ductos, puertas y ventanas; una rendija del 1 % puede limitar el aislamiento a ~20 dB. |
| **STC** (ASTM E413) vs **Rw** (ISO 717-1) | Índices de aislamiento ponderado de un número; **C** y **Ctr** corrigen para ruido rosa y tráfico (bajas frecuencias). |
| **NRC** | Promedio de α en 250, 500, 1000 y 2000 Hz, redondeado a 0,05. **SAA** (12 bandas de 200 a 2500 Hz). **αw** (ISO 11654). |
| **TL / NR / D** | Pérdida por transmisión (de un elemento) vs reducción de ruido entre recintos (NR = TL + 10·log(A/S)); **DnT,w** aislamiento in situ normalizado. |
| **Ponderaciones** | **A** (aprox. sensibilidad del oído a nivel bajo; normativa ambiental y ocupacional), **C** (más plana; picos y graves en conciertos), **Z** (plana). |
| **Leq** | Nivel continuo equivalente; **Lmax/Lmin**, **L10/L90** (percentiles; L90 ≈ ruido de fondo), **Ldn/Lden**, **SEL**. |
| **Exposición ocupacional** | NIOSH: 85 dBA durante 8 h con intercambio de 3 dB (88 dBA = 4 h, 91 = 2 h, 94 = 1 h, 100 = 15 min). OSHA: 90 dBA/8 h con intercambio de 5 dB. En Colombia, el marco ocupacional de referencia es la Res. 1792 de 1990 (85 dBA/8 h) y el ruido ambiental se rige por la **Res. 0627 de 2006** (MinAmbiente) — verificar valores vigentes por sector. |

### 2.8 Tratamiento acústico (diseño)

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

### 2.9 Glosario acústico rápido

**Longitud de onda** λ = c/f (20 Hz = 17,15 m · 100 Hz = 3,43 m · 1 kHz = 34,3 cm · 10 kHz = 3,43 cm) · **Campo cercano / lejano** · **Campo directo / reverberante** · **Distancia crítica** (donde directo = reverberante: Dc ≈ 0,057·√(Q·V/RT60)) · **Directividad Q / DI** (DI = 10·log Q) · **Ángulo de cobertura** (−6 dB) · **Respuesta polar** · **Lóbulos laterales** · **Power compression** · **Distorsión armónica** · **Respuesta impulsiva** · **ETC** (Energy Time Curve) · **Cascada / waterfall** · **Psicoacústica** (curvas isofónicas ISO 226, enmascaramiento, bandas críticas/Bark/ERB, fones y sonios: +10 dB ≈ el doble de sonoridad percibida).

---
## 3. VIDEO, PANTALLAS LED, PROYECCIÓN E INTERFACES DE IMAGEN

### 3.1 Interfaces de video físicas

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

### 3.3 Proyección (NUEVO)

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

---
## 4. ILUMINACIÓN ESCÉNICA, SHOW CONTROL, ENERGÍA ELÉCTRICA Y RIGGING

### 4.1 Software de control de iluminación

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

**Nodo Art-Net/sACN → DMX (DIY)**: microcontrolador (ESP32/ESP32-S3) + PHY Ethernet (W5500 por SPI, o LAN8720 por RMII en ESP32 clásico) + transceptor RS-485. Con MCU a 3,3 V usar **MAX3485 / SP3485 / THVD1450** (3,3 V) o, si se usa MAX485 a 5 V, adaptar el nivel de la salida RO hacia el pin RX del MCU. Generar el break de DMX con el UART (cambio de baudrate o librerías como `esp_dmx`). Añadir aislamiento (ISO3082/ADM2587E) en entornos de escenario.

### 4.3 Luminarias y fotometría (NUEVO)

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
Ver tabla completa en **11.4** (incluye resistencia por km y ampacidad a 60/75/90 °C según NEC/NTC 2050).

### 4.5 Rigging básico (NUEVO, orientativo)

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

---
## 5. ELECTRÓNICA, SIMULACIÓN DE CIRCUITOS, PCB Y SISTEMAS EMBEBIDOS

### 5.1 Software de simulación de circuitos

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
| **Ethernet para MCUs** | SPI (W5500, ENC28J60) o RMII (LAN8720) | — | 10/100 Mbps | 100 m | — | W5500 tiene pila TCP/IP en hardware (8 sockets) |
| **Modbus RTU / TCP** | RS-485 / Ethernet | Protocolo de aplicación | — | — | Maestro-esclavo | Industrial |

### 5.4 Buses de periféricos, almacenamiento y conectividad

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

---
## 6. CAD, PLANOS TÉCNICOS, MODELADO 3D Y FABRICACIÓN DIGITAL

### 6.1 CAD 2D, planos técnicos y BIM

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

---
## 7. PROGRAMACIÓN, CIENCIA DE DATOS, DESARROLLO WEB E IDEs

### 7.1 Lenguajes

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

#### 7.1.1 Lenguajes y entornos específicos de audio (NUEVO)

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
- **T568A vs T568B**: ver 11.5. Ambos extremos iguales = cable directo; A en un extremo y B en el otro = cruzado (innecesario hoy por **Auto-MDIX**).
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
**Latencia** (retardo) · **Jitter** (variación de latencia) · **Ancho de banda vs throughput** · **MTU** (1500 bytes; jumbo 9000) · **Full/Half duplex** · **Autonegociación** · **PoE budget** · **Trunk** (puerto con varias VLANs etiquetadas) · **Access port** · **SSID** · **WPA2/WPA3** · **Banda/canal/ancho de canal** · **Roaming** · **Mesh** · **Firewall** · **VPN** · **Proxy** · **Topología estrella/anillo/daisy-chain** · **Redundancia primaria/secundaria** · **Broadcast storm**.

---
## 9. DOCUMENTOS, TEXTO, IMÁGENES, DISEÑO GRÁFICO Y FORMATOS DE DATOS

### 9.1 Formatos de texto y documentos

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

#### 9.1.3 Normas de citación y gestión de referencias (NUEVO)
- **APA 7** (ciencias sociales, muy usada en universidades colombianas) · **IEEE** (ingeniería: referencias numeradas [1]) · **ICONTEC (NTC 1486 y relacionadas)** para presentación de trabajos de grado en Colombia · **Chicago** · **Vancouver** (salud).
- **Gestores**: **Zotero** (OSS, extensión de navegador, plugin para Word/LibreOffice/Google Docs), Mendeley, EndNote, JabRef/BibTeX (LaTeX).
- **Buscadores académicos**: Google Scholar, Scopus, IEEE Xplore, AES E-Library (Audio Engineering Society), JASA (Acoustical Society of America), arXiv, Semantic Scholar, ResearchGate; bases de datos de la biblioteca universitaria.

#### 9.1.4 Tamaños de papel
A4 = 210 × 297 mm · A3 = 297 × 420 mm · A5 = 148 × 210 mm · Carta (US Letter) = 216 × 279 mm (8,5 × 11 in) · Legal = 216 × 356 mm (8,5 × 14 in) · Tabloide = 279 × 432 mm. ("Oficio" varía según el país: verificar.) Serie A: cada tamaño es la mitad del anterior, relación √2.

### 9.2 Formatos de datos estructurados y tabulares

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

---
## 10. DIRECTORIO DE PÁGINAS WEB, CALCULADORAS Y HERRAMIENTAS ONLINE

> Formato de cada entrada: **Nombre** — URL — para qué sirve. (Verificar enlaces periódicamente; los sitios cambian.)

### 10.1 Audio, acústica y sonido en vivo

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
- **Paul's Online Math Notes** (cálculo, ecuaciones diferenciales) · **Khan Academy** · **3Blue1Brown** (intuición visual: Fourier, álgebra lineal) · **MIT OpenCourseWare** · **Hyperphysics** · **Wolfram MathWorld** · **DSPRelated** y **The Scientist and Engineer's Guide to DSP** (dspguide.com, libro gratuito de Steven W. Smith).

---
## 11. TABLAS MAESTRAS DE CONSULTA INMEDIATA (CHEAT SHEETS)

### 11.1 Matriz de interfaces y velocidades

| Interfaz | Versión | Velocidad (bruta) | Distancia típica en cobre | Medio / conector | Uso |
|---|---|---|---|---|---|
| UART TTL | — | Hasta ~1–5 Mbps (típ. 115,2 kbps) | < 1 m | Pines | MCU ↔ módulo |
| RS-485 | — | 10 Mbps (corto) / 100 kbps @ 1200 m | 1200 m | Par trenzado | DMX, Modbus |
| I²C | Std / Fast / Fast+ / HS | 100 k / 400 k / 1 M / 3,4 Mbps | < 1 m | 2 hilos | Sensores |
| SPI | — | 1–80+ MHz | < 30 cm | 4 hilos | Displays, Ethernet, SD |
| MIDI | 1.0 | 31,25 kbps | 15 m | DIN-5/TRS | Control musical |
| DMX512 | — | 250 kbps | ~300 m | XLR-5 | Iluminación |
| USB | 2.0 | 480 Mbps | 5 m | A/B/C | Audio, MIDI |
| USB | 3.2 Gen 1 | 5 Gbps | 3 m | A/C | Discos |
| USB | 3.2 Gen 2 | 10 Gbps | 1–2 m | A/C | SSD |
| USB | 3.2 Gen 2×2 | 20 Gbps | 1 m | C | — |
| USB4 | v1 | 40 Gbps | 0,8 m pasivo (más con activo) | C | Docks |
| USB4 | v2 | 80 Gbps (120 asim.) | Corto | C | — |
| Thunderbolt | 3 / 4 | 40 Gbps | 0,8 m (TB3 pasivo) / 2 m (TB4 pasivo) | C | Interfaces, docks, eGPU |
| Thunderbolt | 5 | 80 Gbps (120 Boost) | 1 m pasivo | C | Estaciones de trabajo |
| HDMI | 1.4 | 10,2 Gbps | 10–15 m | Tipo A | 1080p/4K30 |
| HDMI | 2.0 | 18 Gbps | 5–10 m | Tipo A | 4K60 |
| HDMI | 2.1 | 48 Gbps | ~3–5 m (pasivo) | Tipo A | 4K120/8K60 |
| HDMI | 2.2 | 96 Gbps | Corto (Ultra96) | Tipo A | 4K240/8K+ |
| DisplayPort | 1.2 | 21,6 Gbps | 3 m (pasivo) | DP/mDP | 4K60, MST |
| DisplayPort | 1.4 | 32,4 Gbps + DSC | 2–3 m | DP/USB-C | 4K120/8K60 |
| DisplayPort | 2.1 | 40/54/80 Gbps | 1–2 m (DP80) | DP/USB-C | 4K240 |
| SDI | 3G | 2,97 Gbps | ~100 m | BNC 75 Ω | 1080p60 |
| SDI | 12G | 11,88 Gbps | ~70–100 m | BNC 75 Ω | 2160p60 |
| HDBaseT | 2.0 | 10,2 Gbps | 100 m | RJ45 Cat6A | Extensión AV |
| Ethernet | 100BASE-TX | 100 Mbps | 100 m | RJ45 Cat5e | Control |
| Ethernet | 1000BASE-T | 1 Gbps | 100 m | RJ45 Cat5e | Dante, Art-Net, NDI |
| Ethernet | 2.5G/5GBASE-T | 2,5/5 Gbps | 100 m | RJ45 Cat5e/6 | — |
| Ethernet | 10GBASE-T | 10 Gbps | 55 m Cat6 / 100 m Cat6A | RJ45 | NDI multicanal, NAS |
| Fibra | 10GBASE-SR / LR | 10 Gbps | 300–400 m (OM3/OM4) / 10 km (OS2) | LC/SFP+ | Backbone |
| SATA | III | 6 Gbps | 1 m | SATA | SSD/HDD |
| PCIe | 4.0 ×4 | ≈ 7,9 GB/s | Interno | M.2 | NVMe |
| AES3 | — | 2 canales | 100 m (110 Ω) | XLR | Audio digital |
| ADAT | — | 8 canales @ 48 kHz | 10 m | TOSLINK | Expansión de entradas |
| MADI | — | 64 canales @ 48 kHz | 100 m coax / 2 km fibra | BNC/SC | Multipista |
| AES50 | — | 48 × 48 @ 48 kHz | 100 m | EtherCON | X32/M32/Wing |
| Dante | — | Hasta 512 × 512 (según equipo) | 100 m por tramo | RJ45 | AoIP |

### 11.2 Grado de protección IP (IEC 60529)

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
Ver 3.2.1 (incluye píxeles/m², resolución por gabinete, distancias mínima/óptima/retina).

### 11.4 Referencia rápida de decibeles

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

### 11.6 Pinouts (para convertir en diagramas SVG)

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

### 11.8 Fórmulas esenciales (todas las áreas)

| Área | Fórmula |
|---|---|
| Ohm / potencia | V = I·R · P = V·I = I²R = V²/R |
| Potencia AC | P = V·I·FP (1φ) · P = √3·V_LL·I·FP (3φ) |
| Resistencias | Serie R = ΣRi · Paralelo 1/R = Σ1/Ri (dos: R1·R2/(R1+R2)) |
| Altavoces en paralelo | Z = Z1·Z2/(Z1+Z2): dos de 8 Ω = 4 Ω |
| Velocidad del sonido | c = 331,3 + 0,606·T (m/s) |
| Longitud de onda | λ = c/f |
| Retardo por distancia | t (ms) = d (m) / 0,343 |
| Período | T = 1/f |
| Fase por retardo | φ = 360·f·t |
| Filtro RC | fc = 1/(2πRC) |
| Resonancia LC | f0 = 1/(2π√(LC)) |
| Modo axial | f = n·c/(2L) |
| RT60 Sabine | 0,161·V/A |
| Schroeder | fs = 2000·√(RT60/V) |
| Helmholtz | f = (c/2π)·√(S/(V·Leff)) |
| Ley de masa | TL ≈ 20·log(m·f) − 47 |
| SPL a distancia | SPL = Sens + 10·log(P) − 20·log(d) |
| Distancia crítica | Dc ≈ 0,057·√(Q·V/RT60) |
| Rango dinámico digital | ≈ 6,02·N + 1,76 dB |
| Latencia de buffer | t = N/fs |
| Tamaño de audio PCM | fs · bits/8 · canales · s |
| Bitrate de video sin comprimir | W·H·fps·bpp |
| ms por negra | 60 000/BPM |
| Frecuencia de nota | f = 440·2^((n−69)/12) |
| Iluminancia | E = I/d² (lux) |
| Diámetro de haz | D = 2·d·tan(θ/2) |
| Píxeles LED por m² | (1000/pitch)² |
| Caída de tensión 1φ | ΔV = 2·L·I·R_km/1000 |
| 555 astable | f = 1,44/((R1+2R2)·C) |
| Resistencia de LED | R = (Vs − Vf)/I |
| Avance CNC | Avance = RPM · filos · chip load |

---
## 12. APÉNDICES

### 12.1 Organismos de normalización y referencias

| Organismo | Ámbito | Normas relevantes |
|---|---|---|
| **AES** (Audio Engineering Society) | Audio profesional | AES3, AES10 (MADI), AES17, AES67, AES59, AES70 (OCA, control de dispositivos) |
| **IEC** | Electrotecnia internacional | IEC 60268 (equipos de audio), IEC 60529 (IP), IEC 61938 (phantom), IEC 60309 (CEE), IEC 60320 (conectores de equipo), IEC 61672 (sonómetros) |
| **ISO** | Normas internacionales | ISO 3382 (acústica de salas), ISO 717 (aislamiento), ISO 354 (absorción), ISO 226 (curvas isofónicas), ISO 128 (dibujo técnico), ISO 10303 (STEP) |
| **ITU** | Telecomunicaciones/broadcast | ITU-R BS.1770 (loudness), BT.709, BT.2020, BT.2100 (HDR) |
| **EBU** | Broadcast europeo | R128 (loudness), Tech 3341/3342 |
| **SMPTE** | Cine y TV | ST 12 (timecode), ST 2110, ST 2059, ST 2084 (PQ), ST 292/424/2082 (SDI) |
| **ESTA / ANSI E1** | Entretenimiento (iluminación, rigging) | E1.11 (DMX512-A), E1.20 (RDM), E1.31 (sACN), E1.33 (RDMnet) |
| **IEEE** | Electricidad/electrónica/redes | 802.3 (Ethernet, PoE), 802.11 (Wi-Fi), 802.1 (AVB/TSN), 1588 (PTP) |
| **TIA / ISO/IEC 11801** | Cableado estructurado | TIA-568 (T568A/B, categorías) |
| **USB-IF / VESA / HDMI Forum / Bluetooth SIG** | Interfaces | USB, DisplayPort, HDMI, Bluetooth |
| **MMA / AMEI** | MIDI | MIDI 1.0, MIDI 2.0 |
| **NFPA / NEC** | Electricidad (EE. UU.) | NFPA 70 (NEC) |
| **ICONTEC (Colombia)** | Normas técnicas colombianas | NTC 2050 (código eléctrico), NTC 1486 (presentación de trabajos), adopciones de ISO/IEC |
| **MinEnergía (Colombia)** | Reglamentos técnicos | **RETIE** (instalaciones eléctricas), RETILAP (iluminación y alumbrado público) |
| **MinAmbiente (Colombia)** | Ruido ambiental | Res. 0627 de 2006 |
| **ANE (Colombia)** | Espectro radioeléctrico | Atribución de bandas (inalámbricos, Wi-Fi) |

### 12.2 Esquema de datos sugerido para el HTML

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

### 12.3 Arquitectura de archivos recomendada (Opción A, modular)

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

### 12.4 Secciones volátiles (revisar periódicamente)
Licencias y nombres de software (DAWs, CAD, EDA) · versiones de HDMI/DisplayPort/USB/Thunderbolt/Wi-Fi/Bluetooth · objetivos de loudness de plataformas · modos gratuitos de software de iluminación · normativa colombiana (RETIE, ruido, espectro) · precios y planes de servicios web.

---

*Fin del documento fuente.*
