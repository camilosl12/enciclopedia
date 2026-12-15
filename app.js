/* Enciclopedia Técnica Personal — interfaz
   Rutas:
     #/                      inicio
     #/a/<area>              índice de un área
     #/s/<seccion>[/<ancla>] lectura de una sección (ancla = subtítulo o fila)
     #/i/<entrada>           abre la sección que contiene la entrada y la resalta
     #/q/<texto>             resultados de búsqueda
     #/calc[/<id>]           calculadoras
     #/pin[/<n>]             pinouts                                                   */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");
  const sidebar = $("#sidebar");
  const qInput = $("#q");

  /* ---------- Etiquetas legibles ---------- */
  const TYPES = ["Software", "Formato", "Protocolo", "Conector", "Fórmula", "Norma", "Tabla", "Guía de decisión", "Glosario", "Herramienta web", "Guía"];
  const SO = { Mac: "macOS", Win: "Windows", Lin: "Linux", Web: "Navegador", iOS: "iOS/iPad", And: "Android" };
  const LIC = { OSS: "Código abierto", Gratis: "Gratis", Freemium: "Freemium", Pago: "Pago único", Sub: "Suscripción" };
  const KIND = { calc: "Calculadora", pin: "Pinout", sec: "Sección", formula: "Fórmula" };
  // Áreas de consulta rápida (no aparecen en «Temas»)
  const REF_AREAS = ["formulas", "normas", "formatos", "tablas"];
  const CALC_KW = {
    niveles: "conversion nivel voltaje dbu dbv", sumadb: "suma decibeles niveles", razondb: "ganancia razon ratio decibeles",
    delay: "delay retardo distancia alineacion torres haas tiempo", tempo: "bpm tempo delay reverb lfo figura",
    nota: "nota frecuencia afinacion midi", lambda: "longitud de onda frecuencia", rt60: "rt60 reverberacion sabine eyring sala",
    modos: "modos propios resonancia sala axiales", puerto: "bass reflex puerto ventilada caja", sellada: "caja sellada thiele small qtc",
    crossover: "crossover filtro divisor pasivo bobina condensador", lpad: "l-pad atenuador", spl: "spl presion sonora distancia",
    led: "pantalla led pixel pitch gabinete resolucion", carga: "carga potencia corriente fases breaker circuitos",
    caida: "caida de tension cable awg calibre", ohm: "ley de ohm voltaje corriente resistencia potencia", ledr: "resistencia led",
    rc: "filtro rc frecuencia de corte constante de tiempo", t555: "555 temporizador timer", pista: "pcb ancho de pista ipc corriente",
    subred: "subred subnet mascara cidr ip red", audiofile: "tamano grabacion wav multipista disco", video: "bitrate video ancho de banda sdi",
  };
  const STOP = new Set(["de", "del", "la", "el", "los", "las", "y", "o", "en", "por", "para", "con", "a", "un", "una", "que", "como", "al", "se", "es"]);
  const SYN = {
    terminador: ["terminador", "terminacion", "terminar", "terminal"], terminacion: ["terminacion", "terminador", "terminar"],
    delay: ["delay", "retardo"], retardo: ["retardo", "delay"],
    pinout: ["pinout", "pines", "conector", "pin"], pinouts: ["pinout", "pines", "conector", "pin"], pines: ["pines", "pinout", "pin"],
    conector: ["conector", "conectores", "pinout"], cable: ["cable", "cableado"], calibre: ["calibre", "awg"],
    altavoz: ["altavoz", "altavoces", "parlante", "bafle"], parlante: ["parlante", "altavoz"], microfono: ["microfono", "micro", "mic"],
    luces: ["luces", "iluminacion", "luminaria"], subred: ["subred", "subnet", "mascara"], reverberacion: ["reverberacion", "rt60"],
  };

  // Entrada principal para siglas ambiguas: si se busca solo la sigla, esta ficha va primero.
  const CANON = {
    dmx: "dmx512-a", midi: "midi 1.0", osc: "osc", rdm: "rdm", sacn: "sacn", "art-net": "art-net", artnet: "art-net",
    dante: "dante", aes67: "aes67", avb: "avb", madi: "madi", adat: "adat", aes3: "aes3", spdif: "s/pdif",
    hdmi: "hdmi", sdi: "sdi", ndi: "ndi", srt: "srt", poe: "802.3af", xlr: "xlr-3", trs: "trs 6,35", rj45: "rj45",
    i2c: "i²c", spi: "spi", uart: "uart", rs485: "rs-485", "rs-485": "rs-485", can: "can / can fd", usb: "usb 2.0",
    wav: "wav", flac: "flac", mp3: "mp3", opus: "opus", aac: "aac", aiff: "aiff", bwf: "bwf", alac: "alac", dsd: "dsd",
    prores: "apple prores", dnxhr: "avid dnxhd", hap: "hap", "h.264": "h.264", h264: "h.264", "h.265": "h.265", h265: "h.265", hevc: "h.265",
    av1: "av1", vp9: "vp9", mp4: "mp4", mov: "mov", mkv: "mkv", mxf: "mxf", webm: "webm", braw: "blackmagic raw", step: "step", stl: ".stl", dxf: ".dxf", "3mf": ".3mf",
  };
  const PIN_INTENT = new Set(["pinout", "pinouts", "pines", "pin", "conector", "conectores"]);

  const state = { area: new Set(), type: new Set(), so: new Set(), lic: new Set() };
  let AREAS = [];
  const SUBS = new Map();     // id -> {sub, area, i}
  const ITEM_SUB = new Map(); // id de entrada -> id de sección
  const INDEX = [];           // índice de búsqueda

  /* ---------- Utilidades ---------- */
  const DIA = /[̀-ͯ]/g;
  const norm = (s) => (s || "").normalize("NFD").replace(DIA, "").toLowerCase();
  const normKeep = (s) => [...(s || "")].map((c) => { const n = c.normalize("NFD").replace(DIA, "").toLowerCase(); return n.length === 1 ? n : (c.toLowerCase().slice(0, 1) || " "); }).join("");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    sget(k, d) { try { const v = sessionStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    sset(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8.5V20l-4-2v-4.5z"/></svg>',
    calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>',
    plug: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/><circle cx="12" cy="15" r="1.2"/></svg>',
    table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/></svg>',
    route: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h6a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h6"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    sigma: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5H6l6 7-6 7h12"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h6"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 13v4M12 11v6M15 14v3"/></svg>',
    expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9l5-5 5 5M7 15l5 5 5-5"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  };

  /* ---------- Datos ---------- */
  function loadData() {
    const files = (window.ENC_META && window.ENC_META.files) || [];
    return files.reduce((p, f) => p.then(() => new Promise((res) => {
      const s = document.createElement("script");
      s.src = f; s.onload = res; s.onerror = res;
      document.body.appendChild(s);
    })), Promise.resolve());
  }

  const subTitle = (s) => (s.num ? `${s.num} ` : "") + s.t;

  function addIndex(e) {
    e.nl = norm(e.l); e.nk = norm(e.kw || ""); e.nd = norm(e.d || "");
    INDEX.push(e);
  }

  function buildIndex() {
    AREAS = (window.ENC || []).slice().sort((a, b) => a.n - b.n);
    for (const area of AREAS) {
      area.subs.forEach((sub, i) => {
        SUBS.set(sub.id, { sub, area, i });
        addIndex({ id: sub.id, kind: "sec", l: sub.t, d: sub.desc, kw: `${sub.type} ${area.short} ${(sub.toc || []).map((t) => t.t).join(" ")}`, area: area.id, sub: sub.id, type: sub.type });
        for (const it of sub.items) {
          ITEM_SUB.set(it.id, sub.id);
          addIndex({ ...it, kind: it.k, kw: `${sub.t}`, area: area.id, sub: sub.id, type: sub.type });
        }
      });
    }
    (window.CALCS || []).forEach((c) => addIndex({ id: c.id, kind: "calc", l: c.title, d: c.desc, kw: `calculadora ${c.cat} ${CALC_KW[c.id] || ""}`, area: null, type: "Calculadora" }));
    (window.PINOUTS || []).forEach((p, i) => addIndex({ id: String(i), kind: "pin", l: p.t, d: p.p, kw: `pinout conector pines ${p.kw || ""}`, area: null, type: "Conector" }));
  }

  /* ---------- Búsqueda con ranking ---------- */
  function parseQuery(q) {
    const terms = norm(q).replace(/[^\w\s./+-]/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t));
    return terms.map((t) => {
      const alts = (SYN[t] || [t]).slice();
      if (/^ip\d{2}k?$/.test(t)) alts.push("proteccion ip");      // IP65 → tabla de grados IP
      if (/^p\d(\.\d+)?$/.test(t)) alts.push("pixel pitch");       // P2.9 → guía de pixel pitch
      return { t, alts };
    });
  }
  const wordRx = new Map();
  const rx = (alt, full) => {
    const key = alt + (full ? "|f" : "|s");
    if (!wordRx.has(key)) {
      const e = alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      wordRx.set(key, new RegExp(full ? `(^|[^a-z0-9])${e}($|[^a-z0-9])` : `(^|[^a-z0-9])${e}`));
    }
    return wordRx.get(key);
  };

  function scoreItem(e, terms) {
    let total = 0, labelHits = 0, len = 0;
    for (const { alts } of terms) {
      let best = 0, inLabel = false;
      for (const a of alts) {
        let s = 0, lab = true;
        if (rx(a, true).test(e.nl)) s = 12;
        else if (rx(a, false).test(e.nl)) s = 9;
        else if (e.nl.includes(a)) s = 6;
        else { lab = false; if (e.nk.includes(a)) s = 4; else if (e.nd.includes(a)) s = 2; }
        if (a !== alts[0]) s *= lab ? 0.8 : 0.3;
        if (s > best) { best = s; inLabel = lab; }
      }
      if (!best) return 0;
      if (inLabel) { labelHits++; len += alts[0].length; }
      total += best;
    }
    if (labelHits === terms.length) total += 4;
    const core = (e.kind === "ficha" ? e.l.split(" · ")[0] : e.l).replace(/\s*\(.*?\)\s*/g, " ").trim();
    if (labelHits) total += 3 * Math.min(1, len / Math.max(core.length, 1));
    if (terms.length === 1 && CANON[terms[0].t] && e.nl.startsWith(norm(CANON[terms[0].t])) && e.kind !== "txt") total += 15;
    if (e.kind === "calc") total += 4;
    else if (e.kind === "pin") total += terms.some((t) => PIN_INTENT.has(t.t)) ? 8 : 2;
    else if (e.kind === "sec" && labelHits) total += 3;
    else if (e.kind === "ficha") total += 3;
    else if (e.kind === "formula") total += 2;
    else if (e.kind === "row") total += 1;
    if (e.area === "acerca") total -= 15;
    return total;
  }

  function passFilters(e) {
    if (state.area.size && !(e.area && state.area.has(e.area))) return false;
    if (state.type.size && !state.type.has(e.type)) return false;
    if (state.so.size && !(e.so && e.so.some((x) => state.so.has(x)))) return false;
    if (state.lic.size && !(e.lic && e.lic.some((x) => state.lic.has(x)))) return false;
    return true;
  }

  function search(q) {
    const terms = parseQuery(q);
    const out = [];
    for (const e of INDEX) {
      if (!passFilters(e)) continue;
      if (!terms.length) {
        if (state.so.size || state.lic.size) { if (e.kind === "row") out.push([0, e]); }
        else if (e.kind === "sec") out.push([0, e]);
        continue;
      }
      const s = scoreItem(e, terms);
      if (s > 0) out.push([s, e]);
    }
    out.sort((a, b) => b[0] - a[0]);
    return { terms, results: out.map((x) => x[1]) };
  }

  function snippet(text, terms, len = 150) {
    if (!text) return "";
    const n = normKeep(text);
    let pos = -1;
    for (const { alts } of terms) for (const a of alts) { const i = n.indexOf(a); if (i >= 0 && (pos < 0 || i < pos)) pos = i; }
    if (pos < 0 || text.length <= len) return text.length > len ? text.slice(0, len).trim() + "…" : text;
    const start = Math.max(0, pos - 40);
    return (start > 0 ? "…" : "") + text.slice(start, start + len).trim() + (start + len < text.length ? "…" : "");
  }

  function highlight(text, terms) {
    const alts = terms.flatMap((t) => t.alts).filter((a) => a.length >= 2);
    if (!alts.length) return esc(text);
    const n = normKeep(text);
    const marks = [];
    for (const a of alts) { let i = n.indexOf(a); while (i >= 0) { marks.push([i, i + a.length]); i = n.indexOf(a, i + a.length); } }
    if (!marks.length) return esc(text);
    marks.sort((x, y) => x[0] - y[0]);
    let out = "", last = 0;
    for (const [s, e] of marks) { if (s < last) continue; out += esc(text.slice(last, s)) + "<mark>" + esc(text.slice(s, e)) + "</mark>"; last = e; }
    return out + esc(text.slice(last));
  }

  const hrefFor = (e) => e.kind === "calc" ? `#/calc/${e.id}` : e.kind === "pin" ? `#/pin/${e.id}` : e.kind === "sec" ? `#/s/${e.id}` : `#/i/${e.id}`;
  function pathFor(e) {
    if (e.kind === "calc") return "Consulta rápida › Calculadoras";
    if (e.kind === "pin") return "Consulta rápida › Pinouts";
    const s = SUBS.get(e.sub);
    if (!s) return "";
    return e.kind === "sec" ? s.area.short : `${s.area.short} › ${s.sub.t}`;
  }
  const kindLabel = (e) => KIND[e.kind] || e.type;

  /* ---------- Barra lateral ---------- */
  function quickLinks() {
    const tablas = AREAS.find((a) => a.id === "tablas");
    const decision = tablas && tablas.subs.find((s) => s.type === "Guía de decisión");
    const count = (id) => { const a = AREAS.find((x) => x.id === id); return a ? a.subs.reduce((n, s) => n + s.items.filter((it) => it.k === "formula" || it.k === "ficha").length, 0) : 0; };
    return [
      { route: "calc", href: "#/calc", ico: ICON.calc, t: "Calculadoras", d: `${(window.CALCS || []).length} herramientas: delay, dB, LED, carga eléctrica…` },
      { route: "formulas", href: "#/a/formulas", ico: ICON.sigma, t: "Fórmulas", d: `${count("formulas")} fórmulas por materia, con variables` },
      { route: "normas", href: "#/a/normas", ico: ICON.book, t: "Normativas", d: `${count("normas")} normas de acústica, ruido, audio y video` },
      { route: "formatos", href: "#/a/formatos", ico: ICON.file, t: "Formatos de archivo", d: `${count("formatos")} fichas de audio y video: WAV, FLAC, ProRes, H.264…` },
      { route: "pin", href: "#/pin", ico: ICON.plug, t: "Pinouts de conectores", d: "XLR, DMX, TRS, RJ45, Speakon, USB-C, MIDI…" },
      { route: "tablas", href: "#/a/tablas", ico: ICON.table, t: "Tablas de referencia", d: "IP, decibeles, AWG, interfaces" },
      decision && { route: "decision", href: `#/s/${decision.id}`, ico: ICON.route, t: "Guías de decisión", d: "¿Qué formato o protocolo elijo?", side: true },
    ].filter(Boolean);
  }

  function renderSidebar() {
    let h = `<a class="nav-link" href="#/" data-route="home"><span class="ni">${ICON.home}</span>Inicio</a>
      <div class="nav-label">Consulta rápida</div>
      ${quickLinks().map((q) => `<a class="nav-link" href="${q.href}" data-route="${q.route}"><span class="ni">${q.ico}</span>${q.t}</a>`).join("")}
      <div class="nav-label">Temas</div>`;
    for (const a of AREAS) {
      if (a.id === "acerca" || REF_AREAS.includes(a.id)) continue;
      h += `<div class="nav-group" data-area="${a.id}">
        <a class="nav-area" href="#/a/${a.id}"><span class="nav-num">${pad(a.n)}</span><span>${esc(a.short)}</span></a>
        <div class="nav-subs">${a.subs.map((s) => `<a href="#/s/${s.id}" data-sub="${s.id}"><span class="sn">${esc(s.num)}</span>${esc(s.t)}</a>`).join("")}</div>
      </div>`;
    }
    h += `<div class="nav-sep"></div>
      <a class="nav-link" href="#/a/acerca" data-route="acerca"><span class="ni">${ICON.info}</span>Acerca del proyecto</a>
      <button class="nav-link" id="themeSide"><span class="ni">${ICON.moon}</span>Tema claro / oscuro</button>`;
    sidebar.innerHTML = h;
    sidebar.addEventListener("click", (e) => { if (e.target.closest("a")) document.body.classList.remove("nav-open"); });
  }

  function markSidebar(route, areaId, subId) {
    sidebar.querySelectorAll(".active, .current, .open").forEach((x) => x.classList.remove("active", "current", "open"));
    if (route) sidebar.querySelector(`[data-route="${route}"]`)?.classList.add("active");
    if (areaId) {
      const g = sidebar.querySelector(`.nav-group[data-area="${areaId}"]`);
      if (g) { g.classList.add("open"); g.querySelector(".nav-area").classList.add("active"); }
      if (REF_AREAS.includes(areaId) || areaId === "acerca") sidebar.querySelector(`[data-route="${areaId}"]`)?.classList.add("active");
    }
    if (subId) {
      const l = sidebar.querySelector(`a[data-sub="${subId}"]`);
      if (l) { l.classList.add("current"); l.scrollIntoView({ block: "nearest" }); }
      const s = SUBS.get(subId);
      if (s && s.sub.type === "Guía de decisión") sidebar.querySelector('[data-route="decision"]')?.classList.add("active");
    }
  }

  /* ---------- Filtros ---------- */
  function renderFilters() {
    const areas = AREAS.filter((a) => a.id !== "acerca").map((a) => [a.id, a.short]);
    const groups = [
      ["area", "Área", areas],
      ["type", "Tipo de recurso", TYPES.map((t) => [t, t])],
      ["so", "Sistema (software)", Object.entries(SO)],
      ["lic", "Licencia (software)", Object.entries(LIC)],
    ];
    $("#filters").innerHTML = `<div class="filters-inner">${groups.map(([k, label, opts]) => `
      <div class="filter-group"><div class="fg-label">${label}</div><div class="chips">${opts.map(([v, l]) =>
        `<button class="chip" data-k="${k}" data-v="${esc(v)}" aria-pressed="${state[k].has(v)}">${esc(l)}</button>`).join("")}</div></div>`).join("")}
      <div class="filter-actions"><button class="btn ghost" id="clearFilters">Limpiar</button><button class="btn" id="closeFilters">Listo</button></div></div>`;
    const n = state.area.size + state.type.size + state.so.size + state.lic.size;
    const b = $("#filterCount");
    b.hidden = !n; b.textContent = n;
    $("#filterBtn").classList.toggle("on", n > 0);
  }
  const filtersActive = () => state.area.size + state.type.size + state.so.size + state.lic.size > 0;
  const onlyRowFilters = () => !state.area.size && !state.type.size && (state.so.size || state.lic.size);

  function applyRowFilters(root = main) {
    let hidden = 0;
    root.querySelectorAll("table.filterable tbody tr:not(.xrow)").forEach((tr) => {
      let ok = true;
      if (state.so.size) ok = (tr.dataset.so || "").split(" ").some((x) => state.so.has(x));
      if (ok && state.lic.size) ok = (tr.dataset.lic || "").split(" ").some((x) => state.lic.has(x));
      tr.classList.toggle("hidden-by-filter", !ok);
      const x = tr.nextElementSibling;
      if (x && x.classList.contains("xrow")) x.classList.toggle("hidden-by-filter", !ok);
      if (!ok) hidden++;
    });
    const note = root.querySelector(".filter-note");
    if (note) {
      note.hidden = !hidden;
      note.querySelector("span").textContent = `${hidden} filas ocultas por los filtros de sistema/licencia.`;
    }
  }

  function activeFilterChips() {
    const chips = [];
    for (const v of state.area) chips.push(["area", v, AREAS.find((a) => a.id === v)?.short || v]);
    for (const v of state.type) chips.push(["type", v, v]);
    for (const v of state.so) chips.push(["so", v, SO[v]]);
    for (const v of state.lic) chips.push(["lic", v, LIC[v]]);
    if (!chips.length) return "";
    return `<div class="active-filters">${chips.map(([k, v, l]) => `<button class="chip on" data-rm="${k}" data-v="${esc(v)}">${esc(l)} ✕</button>`).join("")}</div>`;
  }

  /* ---------- Favoritos y recientes ---------- */
  const favs = () => store.get("enc-fav", []);
  const isFav = (id) => favs().includes(id);
  function toggleFav(id) { const f = favs(); const i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else f.unshift(id); store.set("enc-fav", f.slice(0, 30)); }
  function pushRecent(id) { const r = store.get("enc-recent", []).filter((x) => x !== id); r.unshift(id); store.set("enc-recent", r.slice(0, 8)); }

  /* ---------- Vistas ---------- */
  function setView(name) { document.body.dataset.view = name; }

  function viewHome() {
    setView("home");
    const content = AREAS.filter((a) => a.id !== "acerca" && !REF_AREAS.includes(a.id));
    const nItems = INDEX.filter((e) => e.kind !== "sec" && e.kind !== "calc" && e.kind !== "pin").length;
    const nForm = INDEX.filter((e) => e.kind === "formula").length;
    const v = (window.ENC_META && window.ENC_META.version) || "";
    const examples = ["pinout XLR", "Sabine", "Res. 0627", "ProRes", "delay por distancia", "IP65", "ley de masa", "Opus"];
    const quick = quickLinks().filter((q) => !q.side).map((q) => [q.href, q.ico, q.t, q.d]);
    const mine = [...new Set([...favs(), ...store.get("enc-recent", [])])].filter((id) => SUBS.has(id)).slice(0, 6);
    main.innerHTML = `
      <section class="home-hero">
        <h1>¿Qué necesitas consultar?</h1>
        <form class="hero-search" id="heroForm" role="search">
          <span class="hs-ico">${ICON.search}</span>
          <input id="heroQ" type="search" placeholder="Busca un protocolo, conector, fórmula o software…" autocomplete="off" spellcheck="false" aria-label="Buscar">
          <button class="btn" type="submit">Buscar</button>
        </form>
        <div class="examples"><span>Prueba:</span>${examples.map((x) => `<a href="#/q/${encodeURIComponent(x)}">${esc(x)}</a>`).join("")}</div>
      </section>

      <h2 class="block-title">Consulta rápida</h2>
      <div class="quick-grid">${quick.map(([href, ico, t, d]) => `
        <a class="quick" href="${href}"><span class="q-ico">${ico}</span><span><b>${t}</b><small>${d}</small></span></a>`).join("")}
      </div>

      ${mine.length ? `<h2 class="block-title">Tus accesos <small>guardados y recientes</small></h2>
      <div class="mine">${mine.map((id) => { const { sub, area } = SUBS.get(id); return `<a class="mine-link" href="#/s/${id}">${isFav(id) ? `<span class="fav-dot">${ICON.star}</span>` : ""}<span><b>${esc(sub.t)}</b><small>${esc(area.short)}</small></span></a>`; }).join("")}</div>` : ""}

      <h2 class="block-title">Explorar por tema</h2>
      <div class="topic-grid">${content.map((a) => `
        <a class="topic" href="#/a/${a.id}">
          <span class="t-num">${pad(a.n)}</span>
          <span class="t-body"><b>${esc(a.short)}</b><small>${esc(a.desc)}</small><em>${a.subs.length} ${a.subs.length === 1 ? "sección" : "secciones"}</em></span>
        </a>`).join("")}
      </div>

      <section class="about">
        <h2 class="block-title">Acerca de esta edición</h2>
        <div class="about-grid">
          <div><b>${nItems.toLocaleString("es-CO")}</b><span>entradas</span></div>
          <div><b>${nForm}</b><span>fórmulas</span></div>
          <div><b>${(window.CALCS || []).length}</b><span>calculadoras</span></div>
          <div><b>${esc(v || "—")}</b><span>actualización</span></div>
        </div>
        <p>Funciona sin internet después de abrirla una vez; en el celular puedes agregarla a la pantalla de inicio. <a href="#/a/acerca">Historial de cambios y documentación</a> · <a href="https://github.com/camilosl12/enciclopedia" target="_blank" rel="noopener">Repositorio</a></p>
      </section>`;
    $("#heroForm").addEventListener("submit", (ev) => { ev.preventDefault(); const v2 = $("#heroQ").value.trim(); if (v2) location.hash = `#/q/${encodeURIComponent(v2)}`; });
    markSidebar("home");
    document.title = "Enciclopedia Técnica Personal";
    window.scrollTo(0, 0);
  }

  function viewArea(areaId) {
    const area = AREAS.find((a) => a.id === areaId);
    if (!area) return viewHome();
    setView("area");
    main.innerHTML = `
      <nav class="crumbs"><a href="#/">Inicio</a><span>›</span>${esc(area.short)}</nav>
      <header class="page-head">
        <div class="eyebrow">${area.id === "acerca" ? "Proyecto" : REF_AREAS.includes(area.id) ? "Consulta rápida" : `Área ${pad(area.n)}`}</div>
        <h1>${esc(area.title)}</h1>
        ${area.desc ? `<p class="lead">${esc(area.desc)}</p>` : ""}
      </header>
      <div class="sec-grid">${area.subs.map((s) => `
        <a class="sec-card" href="#/s/${s.id}">
          <span class="sc-top"><span class="sc-num">${esc(s.num)}</span><span class="tag">${esc(s.type)}</span>${s.new ? '<span class="tag new">Nuevo</span>' : ""}</span>
          <b>${esc(s.t)}</b>
          <small>${esc(s.desc)}</small>
          <em>${s.items.length} ${area.id === "formulas" ? "fórmulas" : area.id === "normas" ? "normas" : area.id === "formatos" ? "formatos" : "entradas"}${s.toc.length ? ` · ${s.toc.length} apartados` : ""}</em>
        </a>`).join("")}
      </div>`;
    markSidebar(null, area.id);
    document.title = `${area.short} · Enciclopedia`;
    window.scrollTo(0, 0);
  }

  function viewSection(subId, anchor) {
    const ref = SUBS.get(subId);
    if (!ref) return viewHome();
    setView("section");
    const { sub, area, i } = ref;
    const prev = area.subs[i - 1], next = area.subs[i + 1];
    const last = store.sget("enc-last-search", null);
    const fromSearch = last && last.fresh;
    let anchorLabel = "";
    if (anchor) {
      const it = sub.items.find((x) => x.id === anchor);
      if (it) anchorLabel = it.l;
      const h = sub.toc.find((x) => x.id === anchor);
      if (h) anchorLabel = h.t;
    }
    const hasFilterable = sub.html.includes("filterable");
    const hasWide = /class="[^"]*\bwide\b/.test(sub.html);
    const hasBlocks = sub.html.includes('class="block"');
    const tocInline = sub.toc.length && hasWide && !hasBlocks;
    const tocAside = sub.toc.length && !hasWide && !hasBlocks;
    main.innerHTML = `
      <div class="reader">
        <article class="reader-main">
          ${fromSearch ? `<a class="back-search" href="#/q/${encodeURIComponent(last.q)}" data-back="1">${ICON.back}Volver a los ${last.n} resultados de «${esc(last.q || "filtros")}»</a>` : ""}
          <nav class="crumbs"><a href="#/">Inicio</a><span>›</span><a href="#/a/${area.id}">${esc(area.short)}</a><span>›</span>${anchorLabel ? `<a href="#/s/${sub.id}">${esc(sub.t)}</a><span>›</span>${esc(anchorLabel)}` : esc(sub.t)}</nav>
          <header class="page-head">
            <div class="eyebrow">${esc(sub.num)} · ${esc(sub.type)}${sub.new ? " · Nuevo" : ""}</div>
            <div class="title-row">
              <h1>${esc(sub.t)}</h1>
              <div class="head-actions">
                ${/<details/.test(sub.html) ? `<button class="tool-btn" id="expandAll" aria-pressed="false" title="Abrir o cerrar todos los desplegables">${ICON.expand}<span>Expandir todo</span></button>` : ""}
                <button class="fav-btn${isFav(sub.id) ? " on" : ""}" id="favBtn" aria-pressed="${isFav(sub.id)}" title="Guardar en tus accesos">${ICON.star}<span>${isFav(sub.id) ? "Guardado" : "Guardar"}</span></button>
              </div>
            </div>
          </header>
          ${tocInline ? `<nav class="toc-inline"><span>En esta sección:</span>${sub.toc.map((t) => `<a href="#/s/${sub.id}/${t.id}">${esc(t.t)}</a>`).join("")}</nav>` : ""}
          ${hasFilterable ? `<div class="filter-note" hidden><span></span> <button class="link-btn" data-clear-row="1">Mostrar todo</button></div>` : ""}
          <div class="content">${sub.html}</div>
          <nav class="pager">
            ${prev ? `<a class="pg prev" href="#/s/${prev.id}"><small>${ICON.back} Anterior</small><b>${esc(subTitle(prev))}</b></a>` : "<span></span>"}
            ${next ? `<a class="pg next" href="#/s/${next.id}"><small>Siguiente ${ICON.next}</small><b>${esc(subTitle(next))}</b></a>` : "<span></span>"}
          </nav>
        </article>
        ${tocAside ? `<aside class="reader-toc"><div class="toc-title">En esta sección</div>${sub.toc.map((t) => `<a href="#/s/${sub.id}/${t.id}" data-toc="${t.id}">${esc(t.t)}</a>`).join("")}</aside>` : ""}
      </div>`;
    if (last && last.fresh) store.sset("enc-last-search", { ...last, fresh: false });
    $("#favBtn").addEventListener("click", () => {
      toggleFav(sub.id);
      const on = isFav(sub.id);
      $("#favBtn").classList.toggle("on", on); $("#favBtn").setAttribute("aria-pressed", on);
      $("#favBtn span").textContent = on ? "Guardado" : "Guardar";
    });
    applyRowFilters();
    pushRecent(sub.id);
    document.title = `${sub.t} · Enciclopedia`;
    markSidebar(null, area.id, sub.id);
    $("#expandAll")?.addEventListener("click", (ev) => {
      const b = ev.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
      main.querySelectorAll(".content details").forEach((d) => { d.open = on; });
      main.querySelectorAll(".content tr.has-x").forEach((tr) => toggleRow(tr, on));
      b.setAttribute("aria-pressed", on); b.querySelector("span").textContent = on ? "Contraer todo" : "Expandir todo";
    });
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) revealTarget(el);
      if (el) requestAnimationFrame(() => {
        el.scrollIntoView({ block: el.tagName === "H4" ? "start" : "center" });
        if (el.tagName !== "H4") { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
      });
    } else window.scrollTo(0, 0);
    trackToc();
  }

  // Abre los desplegables que contienen el destino (y el detalle de la ficha o fila buscada).
  function revealTarget(el) {
    for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    if (el.matches(".ficha, .fcard")) el.querySelectorAll("details").forEach((d) => { d.open = true; });
    if (el.matches("tr.has-x")) toggleRow(el, true);
  }

  function toggleRow(tr, force) {
    const x = tr.nextElementSibling;
    if (!x || !x.classList.contains("xrow")) return;
    const on = force === undefined ? x.hidden : force;
    x.hidden = !on;
    tr.classList.toggle("open", on);
    tr.querySelector(".xbtn")?.setAttribute("aria-expanded", on);
  }

  let tocObserver;
  function trackToc() {
    if (tocObserver) tocObserver.disconnect();
    const links = main.querySelectorAll(".reader-toc a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    tocObserver = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) {
        links.forEach((l) => l.classList.toggle("on", l.dataset.toc === en.target.id));
      }
    }, { rootMargin: "-80px 0px -70% 0px" });
    main.querySelectorAll(".content h4").forEach((h) => tocObserver.observe(h));
  }

  function resultRow(e, terms, big) {
    const snip = e.d && e.d !== e.l ? snippet(e.d, terms, big ? 190 : 140) : "";
    const tags = [...(e.so || []).map((x) => SO[x]), ...(e.lic || []).map((x) => LIC[x])];
    return `<a class="res${big ? " big" : ""}" href="${hrefFor(e)}">
      <span class="res-top"><span class="tag k-${e.kind}">${esc(kindLabel(e))}</span><span class="res-path">${esc(pathFor(e))}</span></span>
      <span class="res-title">${highlight(e.l, terms)}</span>
      ${snip ? `<span class="res-snip">${highlight(snip, terms)}</span>` : ""}
      ${tags.length ? `<span class="res-tags">${tags.map((t) => `<span class="mini">${esc(t)}</span>`).join("")}</span>` : ""}
    </a>`;
  }

  function viewResults(q) {
    setView("results");
    const { terms, results } = search(q);
    store.sset("enc-last-search", { q, n: results.length, fresh: false, scroll: 0 });
    const empty = !terms.length;
    let h = `<header class="results-head">
        <h1>${empty ? (onlyRowFilters() ? "Software filtrado" : "Secciones filtradas") : `Resultados para «${esc(q)}»`}</h1>
        <span>${results.length} ${results.length === 1 ? "coincidencia" : "coincidencias"}</span>
      </header>${activeFilterChips()}`;
    if (!results.length) {
      h += `<div class="empty"><b>Sin resultados.</b> Prueba con menos palabras o sinónimos (por ejemplo «retardo» en vez de «delay»)${filtersActive() ? ", o quita algún filtro" : ""}.</div>`;
    } else if (!empty) {
      const top = results.slice(0, 3);
      const rest = results.slice(3);
      h += `<h2 class="block-title">Mejores coincidencias</h2><div class="top-res">${top.map((e) => resultRow(e, terms, true)).join("")}</div>`;
      if (rest.length) {
        const groups = new Map();
        for (const e of rest.slice(0, 400)) {
          const key = e.area || "_quick";
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(e);
        }
        h += `<h2 class="block-title">Más resultados</h2>`;
        const order = ["_quick", ...AREAS.map((a) => a.id)];
        for (const k of order) {
          const arr = groups.get(k);
          if (!arr) continue;
          const name = k === "_quick" ? "Consulta rápida" : AREAS.find((a) => a.id === k).short;
          h += `<details class="res-group" ${arr.length <= 8 || groups.size <= 2 ? "open" : ""}><summary>${esc(name)} <span>${arr.length}</span></summary>
            <div class="res-list">${arr.map((e) => resultRow(e, terms, false)).join("")}</div></details>`;
        }
      }
    } else {
      h += `<div class="res-list">${results.slice(0, 400).map((e) => resultRow(e, terms, false)).join("")}</div>`;
    }
    main.innerHTML = h;
    markSidebar("search");
    document.title = `${q || "Filtros"} · Enciclopedia`;
    const saved = store.sget("enc-restore-scroll", null);
    if (saved !== null) { requestAnimationFrame(() => window.scrollTo(0, saved)); store.sset("enc-restore-scroll", null); } else window.scrollTo(0, 0);
  }

  function viewCalc(id) {
    setView("tool");
    const cats = [...new Set((window.CALCS || []).map((c) => c.cat))];
    main.innerHTML = `
      <nav class="crumbs"><a href="#/">Inicio</a><span>›</span>Calculadoras</nav>
      <header class="page-head"><div class="eyebrow">Consulta rápida</div><h1>Calculadoras</h1>
        <p class="lead">Elige una herramienta. Los resultados se recalculan al escribir y tus valores quedan guardados en este navegador.</p></header>
      <div class="tool-index">${cats.map((cat) => `<div class="ti-group"><div class="fg-label">${esc(cat)}</div><div class="chips">${
        (window.CALCS || []).filter((c) => c.cat === cat).map((c) => `<a class="chip" href="#/calc/${c.id}">${esc(c.title)}</a>`).join("")}</div></div>`).join("")}</div>
      <div class="calc-grid" id="calcGrid"></div>`;
    window.renderCalculators($("#calcGrid"), id);
    markSidebar("calc");
    document.title = "Calculadoras · Enciclopedia";
    if (!id) window.scrollTo(0, 0);
  }

  function viewPin(n) {
    setView("tool");
    main.innerHTML = `
      <nav class="crumbs"><a href="#/">Inicio</a><span>›</span>Pinouts de conectores</nav>
      <header class="page-head"><div class="eyebrow">Consulta rápida</div><h1>Pinouts de conectores</h1>
        <p class="lead">Diagramas de referencia. Confirma siempre con los números grabados en el conector y el manual del equipo.</p></header>
      <div class="tool-index"><div class="chips">${(window.PINOUTS || []).map((p, i) => `<a class="chip" href="#/pin/${i}">${esc(p.short || p.t)}</a>`).join("")}</div></div>
      <div class="pin-grid" id="pinGrid"></div>`;
    window.renderPinouts($("#pinGrid"));
    markSidebar("pin");
    document.title = "Pinouts · Enciclopedia";
    if (n !== undefined && n !== "") {
      const el = document.getElementById(`pin-${n}`);
      if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: "start" }); el.classList.add("focus"); });
    } else window.scrollTo(0, 0);
  }

  /* ---------- Router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [kind, a, b] = h.split("/");
    document.body.classList.remove("nav-open");
    if (kind !== "q" && document.activeElement !== qInput) qInput.value = "";
    if (kind === "q") { const q = h.slice(2); if (document.activeElement !== qInput) qInput.value = q; return viewResults(q); }
    if (kind === "s" && a) return viewSection(a, b);
    if (kind === "a" && a) { if (b && SUBS.has(b)) return viewSection(b); return viewArea(a); }
    if (kind === "i" && a) { const sid = ITEM_SUB.get(a); return sid ? viewSection(sid, a) : viewHome(); }
    if (kind === "calc") return viewCalc(a);
    if (kind === "pin") return viewPin(a);
    if (!kind && filtersActive()) return viewResults("");
    return viewHome();
  }

  function rerenderForFilters() {
    const h = location.hash;
    if (h.startsWith("#/s/") || h.startsWith("#/i/")) {
      if (state.area.size || state.type.size) viewResults(qInput.value.trim());
      else applyRowFilters();
    } else if (h.startsWith("#/q/")) viewResults(decodeURIComponent(h.slice(4)));
    else if (filtersActive()) viewResults(qInput.value.trim());
    else route();
  }

  /* ---------- Eventos ---------- */
  function toggleTheme() {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("enc-theme", next); } catch (e) {}
  }

  function bind() {
    let t;
    qInput.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const v = qInput.value.trim();
        if (v) { history.replaceState(null, "", `#/q/${encodeURIComponent(v)}`); viewResults(v); }
        else if (filtersActive()) viewResults("");
        else location.hash = "#/";
      }, 160);
    });
    qInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { const first = main.querySelector(".res"); if (first) first.click(); }
      if (e.key === "ArrowDown") { const first = main.querySelector(".res"); if (first) { e.preventDefault(); first.focus(); } }
      if (e.key === "Escape") { qInput.value = ""; qInput.blur(); location.hash = "#/"; }
    });
    main.addEventListener("keydown", (e) => {
      if (!e.target.classList.contains("res") || !["ArrowDown", "ArrowUp"].includes(e.key)) return;
      const all = [...main.querySelectorAll(".res")].filter((x) => x.offsetParent);
      const i = all.indexOf(e.target);
      const nx = all[i + (e.key === "ArrowDown" ? 1 : -1)];
      if (nx) { e.preventDefault(); nx.focus(); } else if (e.key === "ArrowUp") qInput.focus();
    });
    main.addEventListener("click", (e) => {
      const res = e.target.closest("a.res");
      if (res) {
        const last = store.sget("enc-last-search", null) || {};
        store.sset("enc-last-search", { ...last, fresh: true, scroll: window.scrollY });
      }
      const back = e.target.closest("[data-back]");
      if (back) { const last = store.sget("enc-last-search", null); if (last) store.sset("enc-restore-scroll", last.scroll || 0); }
      const rm = e.target.closest("[data-rm]");
      if (rm) { state[rm.dataset.rm].delete(rm.dataset.v); renderFilters(); rerenderForFilters(); }
      const xr = e.target.closest("tr.has-x");
      if (xr && !e.target.closest("a")) toggleRow(xr);
      if (e.target.closest("[data-clear-row]")) { state.so.clear(); state.lic.clear(); renderFilters(); applyRowFilters(); }
    });
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        const hero = $("#heroQ");
        (hero && hero.offsetParent ? hero : qInput).focus();
      }
    });
    $("#filterBtn").addEventListener("click", () => {
      const f = $("#filters"); f.hidden = !f.hidden;
      $("#filterBtn").setAttribute("aria-expanded", String(!f.hidden));
    });
    $("#filters").addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (c) {
        const set = state[c.dataset.k];
        if (set.has(c.dataset.v)) set.delete(c.dataset.v); else set.add(c.dataset.v);
        renderFilters(); rerenderForFilters();
        return;
      }
      if (e.target.closest("#clearFilters")) {
        state.area.clear(); state.type.clear(); state.so.clear(); state.lic.clear();
        renderFilters(); applyRowFilters();
        if (location.hash.startsWith("#/q/") || !location.hash || location.hash === "#/") route();
      }
      if (e.target.closest("#closeFilters")) { $("#filters").hidden = true; $("#filterBtn").setAttribute("aria-expanded", "false"); }
    });
    $("#themeBtn").addEventListener("click", toggleTheme);
    sidebar.addEventListener("click", (e) => { if (e.target.closest("#themeSide")) toggleTheme(); });
    $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
    $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-open"));
    window.addEventListener("hashchange", route);
    const top = document.createElement("button");
    top.className = "toTop"; top.innerHTML = "↑"; top.setAttribute("aria-label", "Volver arriba");
    top.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.appendChild(top);
    window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 900), { passive: true });
  }

  /* ---------- Inicio ---------- */
  if (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: light)").matches) {
    document.documentElement.dataset.theme = "light";
  }
  $("#filterBtn").innerHTML = `${ICON.filter}<span class="fb-label">Filtrar</span><span class="badge" id="filterCount" hidden></span>`;
  $(".search-ico").innerHTML = ICON.search;
  $("#themeBtn").innerHTML = ICON.moon;
  loadData().then(() => {
    buildIndex();
    renderSidebar();
    renderFilters();
    bind();
    route();
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
