/* Enciclopedia Técnica Personal — motor de la interfaz
   Rutas: #/  ·  #/a/<area>  ·  #/a/<area>/<sub>  ·  #/i/<itemId>  ·  #/calc[/<id>]  ·  #/pin  ·  #/q/<texto>  */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");
  const sidebar = $("#sidebar");
  const qInput = $("#q");

  const FILTERS = {
    so: ["Mac", "Win", "Lin", "Web", "iOS", "And"],
    lic: ["OSS", "Gratis", "Freemium", "Pago", "Sub"],
    type: ["Software", "Formato", "Protocolo", "Conector", "Fórmula", "Tabla", "Glosario", "WebTool", "Guía"],
  };
  const SO_LABEL = { Mac: "macOS", Win: "Windows", Lin: "Linux", Web: "Web", iOS: "iOS/iPad", And: "Android" };
  const state = { so: new Set(), lic: new Set(), type: new Set(), q: "" };

  let AREAS = [];
  const SUBS = new Map();   // subId -> {sub, area}
  const ITEMS = [];         // índice de búsqueda
  const ITEM_SUB = new Map(); // itemId -> subId

  const norm = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- Carga de datos (scripts clásicos: funciona también con file://) ---------- */
  function loadData() {
    const files = (window.ENC_META && window.ENC_META.files) || [];
    return files.reduce((p, f) => p.then(() => new Promise((res) => {
      const s = document.createElement("script");
      s.src = f; s.onload = res; s.onerror = res;
      document.body.appendChild(s);
    })), Promise.resolve());
  }

  function buildIndex() {
    AREAS = (window.ENC || []).slice().sort((a, b) => a.n - b.n);
    for (const area of AREAS) {
      for (const sub of area.subs) {
        SUBS.set(sub.id, { sub, area });
        for (const it of sub.items) {
          ITEM_SUB.set(it.id, sub.id);
          ITEMS.push({
            ...it, sub: sub.id, area: area.id, subT: sub.t, areaT: area.short, type: sub.type,
            nl: norm(it.l), nd: norm(it.d + " " + sub.t + " " + area.short),
          });
        }
      }
    }
  }

  /* ---------- Barra lateral ---------- */
  function renderSidebar() {
    const open = new Set(store.get("enc-open", []));
    let h = `<a class="nav-link" href="#/" data-route="home"><span class="nav-num">⌂</span>Inicio</a>`;
    h += `<div class="nav-label">Áreas</div>`;
    for (const a of AREAS) {
      if (a.id === "guia") continue;
      h += `<div class="nav-group${open.has(a.id) ? " open" : ""}" data-area="${a.id}">
        <button class="nav-area" data-toggle="${a.id}"><span class="nav-num">${String(a.n).padStart(2, "0")}</span>${esc(a.short)}<span class="nav-caret">▶</span></button>
        <div class="nav-subs">${a.subs.map((s) => `<a href="#/a/${a.id}/${s.id}" data-sub="${s.id}">${esc(s.t)}</a>`).join("")}</div>
      </div>`;
    }
    h += `<div class="nav-sep"></div><div class="nav-label">Herramientas</div>
      <a class="nav-link" href="#/calc" data-route="calc"><span class="nav-num">ƒx</span>Calculadoras</a>
      <a class="nav-link" href="#/pin" data-route="pin"><span class="nav-num">◎</span>Pinouts</a>
      <a class="nav-link" href="#/a/guia" data-route="guia"><span class="nav-num">?</span>Cómo usar / cambios</a>
      <button class="nav-link" id="themeSide"><span class="nav-num">◐</span>Tema claro / oscuro</button>`;
    sidebar.innerHTML = h;
    sidebar.addEventListener("click", (e) => {
      const t = e.target.closest("[data-toggle]");
      if (t) {
        const g = t.parentElement;
        g.classList.toggle("open");
        const ids = [...sidebar.querySelectorAll(".nav-group.open")].map((x) => x.dataset.area);
        store.set("enc-open", ids);
        if (g.classList.contains("open") && !location.hash.startsWith(`#/a/${g.dataset.area}`)) location.hash = `#/a/${g.dataset.area}`;
        return;
      }
      if (e.target.closest("a")) document.body.classList.remove("nav-open");
    });
  }

  function markSidebar(route, areaId, subId) {
    sidebar.querySelectorAll(".active, .current").forEach((x) => x.classList.remove("active", "current"));
    if (areaId) {
      const g = sidebar.querySelector(`.nav-group[data-area="${areaId}"]`);
      if (g) { g.classList.add("open"); g.querySelector(".nav-area").classList.add("active"); }
      if (subId) {
        const l = sidebar.querySelector(`a[data-sub="${subId}"]`);
        if (l) { l.classList.add("current"); l.scrollIntoView({ block: "nearest" }); }
      }
      if (areaId === "guia") sidebar.querySelector('[data-route="guia"]')?.classList.add("active");
    } else {
      sidebar.querySelector(`[data-route="${route}"]`)?.classList.add("active");
    }
  }

  /* ---------- Filtros ---------- */
  function renderFilters() {
    document.querySelectorAll("#filters .chips").forEach((box) => {
      const key = box.dataset.filter;
      box.innerHTML = FILTERS[key].map((v) =>
        `<button class="chip" data-k="${key}" data-v="${v}" aria-pressed="${state[key].has(v)}">${esc(SO_LABEL[v] && key === "so" ? SO_LABEL[v] : v)}</button>`).join("");
    });
    const n = state.so.size + state.lic.size + state.type.size;
    const b = $("#filterCount");
    b.hidden = !n; b.textContent = n;
  }
  const filtersActive = () => state.so.size + state.lic.size + state.type.size > 0;

  function itemPasses(it) {
    if (state.type.size && !state.type.has(it.type)) return false;
    if (state.so.size) { if (!it.so || !it.so.some((x) => state.so.has(x))) return false; }
    if (state.lic.size) { if (!it.lic || !it.lic.some((x) => state.lic.has(x))) return false; }
    return true;
  }

  function applyRowFilters(root = main) {
    root.querySelectorAll("table.filterable tbody tr").forEach((tr) => {
      let ok = true;
      if (state.so.size) { const so = (tr.dataset.so || "").split(" "); ok = so.some((x) => state.so.has(x)); }
      if (ok && state.lic.size) { const l = (tr.dataset.lic || "").split(" "); ok = l.some((x) => state.lic.has(x)); }
      tr.classList.toggle("hidden-by-filter", !ok);
    });
  }

  /* ---------- Vistas ---------- */
  function viewHome() {
    const nSubs = AREAS.reduce((s, a) => s + a.subs.length, 0);
    const v = (window.ENC_META && window.ENC_META.version) || "";
    const cards = AREAS.filter((a) => a.id !== "guia").map((a) => `
      <a class="card" href="#/a/${a.id}">
        <div class="num">${String(a.n).padStart(2, "0")}</div>
        <h3>${esc(a.short)}</h3>
        <p>${a.subs.slice(0, 4).map((s) => esc(s.t.replace(/^\d+(\.\d+)*\s*/, ""))).join(" · ")}${a.subs.length > 4 ? " …" : ""}</p>
      </a>`).join("");
    const quick = (window.CALCS || []).slice(0, 8).map((c) =>
      `<a class="tool-link" href="#/calc/${c.id}"><span class="tool-ico">${esc(c.ico || "ƒ")}</span><span>${esc(c.title)}<small>${esc(c.cat)}</small></span></a>`).join("");
    main.innerHTML = `
      <section class="hero">
        <h1>Enciclopedia Técnica Personal</h1>
        <p>Consulta rápida de audio, acústica, video y pantallas LED, iluminación y energía, electrónica, CAD y fabricación, programación, redes y formatos. Busca con <kbd class="kbd" style="position:static;transform:none">/</kbd>, filtra por sistema operativo o licencia, y úsala sin internet una vez abierta.</p>
        <div class="stats">
          <div class="stat"><b>${AREAS.length - 1}</b><span>áreas</span></div>
          <div class="stat"><b>${nSubs}</b><span>secciones</span></div>
          <div class="stat"><b>${ITEMS.length.toLocaleString("es")}</b><span>entradas</span></div>
          <div class="stat"><b>${(window.CALCS || []).length}</b><span>calculadoras</span></div>
        </div>
      </section>
      <div class="grid">${cards}</div>
      <div class="section-title">Calculadoras rápidas</div>
      <div class="tools-row">${quick}
        <a class="tool-link" href="#/calc"><span class="tool-ico">+</span><span>Ver todas<small>${(window.CALCS || []).length} herramientas</small></span></a>
        <a class="tool-link" href="#/pin"><span class="tool-ico">◎</span><span>Pinouts<small>XLR, DMX, TRS, RJ45, USB-C…</small></span></a>
      </div>
      <div class="foot">Contenido: ${esc(v)} · Fuente editable: <code>content/enciclopedia.md</code></div>`;
    markSidebar("home");
    document.title = "Enciclopedia Técnica Personal";
  }

  function viewArea(areaId, target) {
    const area = AREAS.find((a) => a.id === areaId);
    if (!area) return viewHome();
    const toc = area.subs.map((s) => `<a href="#/a/${area.id}/${s.id}">${esc(s.t)}</a>`).join("");
    const body = area.subs.map((s) => `
      <section class="sub" id="${s.id}">
        <div class="sub-head">
          <h2>${esc(s.t)}</h2>
          <span class="tag">${esc(s.type)}</span>${s.new ? '<span class="tag new">Nuevo</span>' : ""}
          <a class="anchor" href="#/a/${area.id}/${s.id}" title="Enlace a esta sección">#</a>
        </div>
        <div class="content">${s.html}</div>
      </section>`).join("");
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Inicio</a> / ${esc(area.short)}</div>
      <div class="area-head"><h1><span class="num">${String(area.n).padStart(2, "0")}</span>${esc(area.title)}</h1></div>
      <nav class="toc">${toc}</nav>${body}
      <div class="foot">${esc(area.title)}</div>`;
    applyRowFilters();
    document.title = `${area.short} · Enciclopedia`;
    let subId = null;
    if (target) {
      const el = document.getElementById(target);
      if (el) {
        subId = SUBS.has(target) ? target : ITEM_SUB.get(target);
        requestAnimationFrame(() => {
          el.scrollIntoView({ block: SUBS.has(target) ? "start" : "center" });
          if (!SUBS.has(target)) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
        });
      }
    } else window.scrollTo(0, 0);
    markSidebar(null, area.id, subId);
  }

  function highlight(text, terms) {
    const map = { a: "[aáàä]", e: "[eéèë]", i: "[iíìï]", o: "[oóòö]", u: "[uúùü]", n: "[nñ]" };
    const pats = terms.filter((t) => t.length >= 2).map((t) =>
      t.split("").map((c) => map[c] || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(""));
    if (!pats.length) return esc(text);
    const rx = new RegExp(pats.join("|"), "gi");
    let out = "", last = 0;
    text.replace(rx, (m, off) => { out += esc(text.slice(last, off)) + "<mark>" + esc(m) + "</mark>"; last = off + m.length; return m; });
    return out + esc(text.slice(last));
  }

  function search(q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    const out = [];
    for (const it of ITEMS) {
      if (!itemPasses(it)) continue;
      if (terms.length) {
        let score = 0, ok = true;
        for (const t of terms) {
          if (it.nl.includes(t)) score += it.nl.startsWith(t) ? 6 : 4;
          else if (it.nd.includes(t)) score += 1;
          else { ok = false; break; }
        }
        if (!ok) continue;
        if (it.k === "row") score += 1;
        out.push([score, it]);
      } else out.push([0, it]);
    }
    out.sort((a, b) => b[0] - a[0]);
    return { terms, results: out.map((x) => x[1]) };
  }

  function viewResults(q) {
    const { terms, results } = search(q);
    const max = 300;
    const groups = new Map();
    for (const it of results.slice(0, max)) {
      if (!groups.has(it.area)) groups.set(it.area, []);
      groups.get(it.area).push(it);
    }
    const desc = [q ? `“${esc(q)}”` : "", filtersActive() ? "con filtros" : ""].filter(Boolean).join(" ");
    let h = `<div class="results-head"><h1>Resultados ${desc}</h1><span>${results.length} coincidencias${results.length > max ? ` (se muestran ${max})` : ""}</span></div>`;
    if (!results.length) {
      h += `<div class="empty">Sin resultados. Prueba con menos palabras, sin tildes o quita filtros.${filtersActive() ? " Los filtros de sistema y licencia solo aplican a tablas de software." : ""}</div>`;
    }
    const order = AREAS.map((a) => a.id);
    for (const aid of order) {
      const arr = groups.get(aid);
      if (!arr) continue;
      const area = AREAS.find((a) => a.id === aid);
      h += `<div class="res-group"><h3>${String(area.n).padStart(2, "0")} · ${esc(area.short)}</h3>`;
      for (const it of arr) {
        const tags = [...(it.so || []), ...(it.lic || [])].map((t) => `<span class="mini">${esc(t)}</span>`).join("");
        h += `<a class="res" href="#/i/${it.id}">
          <span class="res-title">${highlight(it.l, terms)}</span>${tags ? `<span class="res-tags">${tags}</span>` : ""}
          <span class="res-path">${esc(it.subT)}</span>
          ${it.d && it.d !== it.l ? `<div class="res-snip">${highlight(it.d, terms)}</div>` : ""}
        </a>`;
      }
      h += `</div>`;
    }
    main.innerHTML = h;
    markSidebar("search");
    document.title = `Buscar ${q} · Enciclopedia`;
    window.scrollTo(0, 0);
  }

  function viewCalc(id) {
    main.innerHTML = `<div class="crumbs"><a href="#/">Inicio</a> / Calculadoras</div>
      <div class="area-head"><h1><span class="num">ƒx</span>Calculadoras</h1></div>
      <p style="color:var(--muted);margin-top:-4px">Los resultados se recalculan al escribir. Valores de entrada recordados en este navegador.</p>
      <div class="calc-grid" id="calcGrid"></div>`;
    window.renderCalculators($("#calcGrid"), id);
    markSidebar("calc");
    document.title = "Calculadoras · Enciclopedia";
    if (!id) window.scrollTo(0, 0);
  }

  function viewPin() {
    main.innerHTML = `<div class="crumbs"><a href="#/">Inicio</a> / Pinouts</div>
      <div class="area-head"><h1><span class="num">◎</span>Pinouts y conectores</h1></div>
      <p style="color:var(--muted);margin-top:-4px">Diagramas de referencia. Confirma siempre con los números grabados en el conector y el manual del equipo.</p>
      <div class="pin-grid" id="pinGrid"></div>`;
    window.renderPinouts($("#pinGrid"));
    markSidebar("pin");
    document.title = "Pinouts · Enciclopedia";
    window.scrollTo(0, 0);
  }

  /* ---------- Router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const [kind, a, b] = h.split("/");
    if (kind !== "q" && qInput.value && document.activeElement !== qInput) qInput.value = "";
    if (kind === "q") { qInput.value = h.slice(2); return viewResults(h.slice(2)); }
    if (kind === "a" && a) return viewArea(a, b);
    if (kind === "i" && a) { const sid = ITEM_SUB.get(a); const s = sid && SUBS.get(sid); return s ? viewArea(s.area.id, a) : viewHome(); }
    if (kind === "calc") return viewCalc(a);
    if (kind === "pin") return viewPin();
    if (filtersActive() && !kind) return viewResults("");
    return viewHome();
  }

  /* ---------- Eventos ---------- */
  function bind() {
    let t;
    qInput.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const v = qInput.value.trim();
        if (v) history.replaceState(null, "", `#/q/${encodeURIComponent(v)}`), viewResults(v);
        else if (filtersActive()) viewResults("");
        else location.hash = "#/";
      }, 140);
    });
    qInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { const first = main.querySelector(".res"); if (first) location.hash = first.getAttribute("href"); }
      if (e.key === "Escape") { qInput.value = ""; qInput.blur(); location.hash = "#/"; }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault(); qInput.focus(); qInput.select();
      }
    });
    $("#filterBtn").addEventListener("click", () => {
      const f = $("#filters"); f.hidden = !f.hidden;
      $("#filterBtn").setAttribute("aria-pressed", String(!f.hidden));
    });
    $("#filters").addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      const set = state[c.dataset.k];
      set.has(c.dataset.v) ? set.delete(c.dataset.v) : set.add(c.dataset.v);
      renderFilters();
      const h = location.hash;
      if (h.startsWith("#/a/") || h.startsWith("#/i/")) {
        applyRowFilters();
        if (state.type.size && !state.so.size && !state.lic.size) viewResults(qInput.value.trim());
      } else viewResults(qInput.value.trim());
    });
    $("#clearFilters").addEventListener("click", () => {
      state.so.clear(); state.lic.clear(); state.type.clear(); renderFilters();
      applyRowFilters(); if (!location.hash.startsWith("#/a/")) route();
    });
    const toggleTheme = () => {
      const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("enc-theme", next); } catch (e) {}
    };
    $("#themeBtn").addEventListener("click", toggleTheme);
    $("#themeSide").addEventListener("click", toggleTheme);
    $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
    $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-open"));
    window.addEventListener("hashchange", route);
    const top = document.createElement("button");
    top.className = "toTop"; top.textContent = "↑"; top.setAttribute("aria-label", "Volver arriba");
    top.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.appendChild(top);
    window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 900), { passive: true });
  }

  /* ---------- Inicio ---------- */
  if (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: light)").matches) {
    document.documentElement.dataset.theme = "light";
  }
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
