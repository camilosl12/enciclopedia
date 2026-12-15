/* Diagramas de pinouts (SVG generado). Disposición física de referencia: confirma siempre con los números grabados. */
(() => {
  "use strict";
  const T = (x, y, s, cls = "svg-text", anchor = "middle") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}" dominant-baseline="middle">${s}</text>`;
  const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  function circleConn(pins, label, r = 70) {
    const cx = 110, cy = 95;
    let s = `<svg viewBox="0 0 360 200" role="img" aria-label="${label}"><circle cx="${cx}" cy="${cy}" r="${r}" class="svg-body"/><rect x="${cx - 12}" y="${cy - r - 8}" width="24" height="12" rx="3" class="svg-body"/>`;
    pins.forEach((p, i) => {
      s += `<circle cx="${cx + p.x}" cy="${cy + p.y}" r="13" class="${p.alt ? "svg-pin2" : "svg-pin"}"/>${T(cx + p.x, cy + p.y + 1, p.n, "svg-text")}`;
      s += T(215, 30 + i * 30, `${p.n} — ${p.f}`, "svg-muted", "start");
    });
    s += T(cx, 185, "pestaña / guía arriba", "svg-muted");
    return s + `</svg>`;
  }

  function jack(segments, label) {
    // segments: [{name, fn, w}] desde la punta (izquierda) hasta el cuerpo
    let x = 20, s = `<svg viewBox="0 0 360 150" role="img" aria-label="${label}">`;
    const cols = ["svg-pin", "svg-pin2", "svg-body", "svg-pin"];
    segments.forEach((sg, i) => {
      const y = 50, h = 34;
      if (i === 0) s += `<path d="M${x + 10} ${y} L${x + sg.w} ${y} L${x + sg.w} ${y + h} L${x + 10} ${y + h} Q${x - 4} ${y + h / 2} ${x + 10} ${y} Z" class="${cols[0]}"/>`;
      else s += `<rect x="${x}" y="${y}" width="${sg.w}" height="${h}" class="${cols[i % cols.length]}"/>`;
      if (i < segments.length - 1) s += `<rect x="${x + sg.w}" y="${y + 4}" width="6" height="${h - 8}" fill="#000" opacity=".55"/>`;
      s += T(x + sg.w / 2, 30, sg.name, "svg-text");
      s += T(x + sg.w / 2, 105, sg.fn, "svg-muted");
      x += sg.w + 6;
    });
    s += `<rect x="${x}" y="40" width="${340 - x}" height="54" rx="6" class="svg-body"/>`;
    return s + `</svg>`;
  }

  function rj45(colors, label) {
    const map = { o: "#f08a24", g: "#3fae49", b: "#3d7fd6", c: "#8b5a2b" };
    let s = `<svg viewBox="0 0 360 190" role="img" aria-label="${label}"><rect x="40" y="20" width="280" height="120" rx="8" class="svg-body"/>`;
    colors.forEach((c, i) => {
      const x = 62 + i * 31, col = map[c[c.length - 1]], striped = c.startsWith("w");
      s += `<rect x="${x}" y="40" width="18" height="80" rx="3" fill="${striped ? "#f4f4f4" : col}"/>`;
      if (striped) for (let k = 0; k < 5; k++) s += `<rect x="${x}" y="${46 + k * 16}" width="18" height="7" fill="${col}"/>`;
      s += T(x + 9, 160, i + 1, "svg-text");
    });
    s += T(180, 182, "contactos hacia ti, pestaña abajo · pin 1 a la izquierda", "svg-muted");
    return s + `</svg>`;
  }

  const CARDS = [
    {
      t: "XLR-3 (micrófono, línea balanceada, AES3)", short: "XLR-3", kw: "xlr microfono balanceado aes3 phantom audio",
      p: "Norma AES14 / IEC 60268-12. Igual en macho y hembra; la vista frontal de uno es el espejo del otro.",
      svg: () => circleConn([{ n: 1, x: -32, y: -18, f: "Masa / malla" }, { n: 2, x: 32, y: -18, f: "Vivo (+, hot)" }, { n: 3, x: 0, y: 34, f: "Frío (−, cold)", alt: true }], "XLR-3"),
      tbl: table(["Pin", "Audio", "DMX (XLR-3, no estándar)", "Phantom P48"], [["1", "Masa / malla", "Común", "0 V (retorno)"], ["2", "Vivo (+)", "Data −", "+48 V vía 6,81 kΩ"], ["3", "Frío (−)", "Data +", "+48 V vía 6,81 kΩ"]]),
    },
    {
      t: "XLR-5 · DMX512 (ANSI E1.11)", short: "DMX XLR-5", kw: "dmx xlr iluminacion terminador 120",
      p: "Conector estándar para DMX. Terminar el último equipo con 120 Ω entre pines 2 y 3.",
      svg: () => circleConn([{ n: 1, x: -44, y: -6, f: "Común (malla)" }, { n: 2, x: -26, y: 34, f: "Data 1 −" }, { n: 3, x: 26, y: 34, f: "Data 1 +" }, { n: 4, x: 44, y: -6, f: "Data 2 − (opcional)", alt: true }, { n: 5, x: 0, y: -10, f: "Data 2 + (opcional)", alt: true }], "XLR-5"),
      tbl: table(["Pin", "Función", "Adaptador a XLR-3"], [["1", "Común / malla", "1"], ["2", "Data 1 −", "2"], ["3", "Data 1 +", "3"], ["4", "Data 2 − (opcional)", "sin conexión"], ["5", "Data 2 + (opcional)", "sin conexión"]]),
    },
    {
      t: "TRS 6,35 mm / 3,5 mm", short: "TRS / TS", kw: "jack plug plug 1/4 auriculares insert",
      p: "Balanceado mono o estéreo no balanceado. TS: solo punta y cuerpo.",
      svg: () => jack([{ name: "Tip", fn: "Vivo / Izq", w: 70 }, { name: "Ring", fn: "Frío / Der", w: 60 }, { name: "Sleeve", fn: "Masa", w: 90 }], "TRS"),
      tbl: table(["Uso", "Tip", "Ring", "Sleeve"], [["Línea balanceada", "Vivo (+)", "Frío (−)", "Masa"], ["Auriculares estéreo", "Izquierdo", "Derecho", "Masa"], ["Inserto de consola (común)", "Envío", "Retorno", "Masa"], ["TS instrumento / altavoz", "Señal", "—", "Masa"]]),
    },
    {
      t: "TRRS 3,5 mm · CTIA vs OMTP", short: "TRRS", kw: "auriculares microfono celular ctia omtp",
      p: "CTIA (AHJ) es el estándar actual. OMTP invierte micrófono y masa.",
      svg: () => jack([{ name: "Tip", fn: "Izq", w: 52 }, { name: "Ring 1", fn: "Der", w: 52 }, { name: "Ring 2", fn: "Masa*", w: 52 }, { name: "Sleeve", fn: "Mic*", w: 64 }], "TRRS"),
      tbl: table(["Estándar", "Tip", "Ring 1", "Ring 2", "Sleeve"], [["CTIA / AHJ", "Izq", "Der", "Masa", "Mic"], ["OMTP", "Izq", "Der", "Mic", "Masa"]]) + `<p style="margin-top:8px">* Valores del diagrama según CTIA.</p>`,
    },
    {
      t: "RJ45 · T568B", short: "RJ45 T568B", kw: "ethernet red cat5 cat6 poe dante",
      p: "El más usado en AV. Cable directo = mismo estándar en ambos extremos.",
      svg: () => rj45(["wo", "o", "wg", "b", "wb", "g", "wc", "c"], "T568B"),
      tbl: table(["Pin", "Color", "10/100", "PoE modo A", "PoE modo B"], [["1", "Blanco-naranja", "TX+", "V±", "—"], ["2", "Naranja", "TX−", "V±", "—"], ["3", "Blanco-verde", "RX+", "V∓", "—"], ["4", "Azul", "—", "—", "V+"], ["5", "Blanco-azul", "—", "—", "V+"], ["6", "Verde", "RX−", "V∓", "—"], ["7", "Blanco-café", "—", "—", "V−"], ["8", "Café", "—", "—", "V−"]]),
    },
    {
      t: "RJ45 · T568A", short: "RJ45 T568A", kw: "ethernet red cat5 cat6",
      p: "Intercambia los pares naranja y verde respecto a T568B.",
      svg: () => rj45(["wg", "g", "wo", "b", "wb", "o", "wc", "c"], "T568A"),
      tbl: table(["Pin", "1", "2", "3", "4", "5", "6", "7", "8"], [["Color", "Bl-verde", "Verde", "Bl-naranja", "Azul", "Bl-azul", "Naranja", "Bl-café", "Café"]]),
    },
    {
      t: "Speakon NL4", short: "Speakon", kw: "altavoz parlante nl4 nl2 nl8",
      p: "Altavoz pasivo; en biamplificado, 1± = graves y 2± = agudos (convención habitual).",
      svg: () => circleConn([{ n: "1+", x: -30, y: -28, f: "Vía 1 positivo" }, { n: "1−", x: 30, y: -28, f: "Vía 1 negativo" }, { n: "2+", x: -30, y: 28, f: "Vía 2 positivo", alt: true }, { n: "2−", x: 30, y: 28, f: "Vía 2 negativo", alt: true }], "Speakon NL4"),
      tbl: table(["Conector", "Contactos", "Uso"], [["NL2", "1+ / 1−", "Rango completo"], ["NL4", "1± / 2±", "Rango completo o biamplificado"], ["NL8", "1± a 4±", "3–4 vías, line arrays"]]),
    },
    {
      t: "MIDI DIN-5 (MIDI 1.0)", short: "MIDI DIN", kw: "midi din trs",
      p: "UART 31 250 baud, lazo de corriente optoacoplado en la entrada. Orden de pines a lo largo del arco: 1 · 4 · 2 · 5 · 3 (la vista frontal y la de soldadura están espejadas).",
      svg: () => circleConn([{ n: 1, x: -52, y: -6, f: "Sin uso" }, { n: 4, x: -36, y: -40, f: "Fuente (+5 V vía 220 Ω)" }, { n: 2, x: 0, y: -52, f: "Malla (solo en OUT)", alt: true }, { n: 5, x: 36, y: -40, f: "Datos (sumidero)" }, { n: 3, x: 52, y: -6, f: "Sin uso" }], "MIDI DIN"),
      tbl: table(["Pin", "Función", "TRS tipo A"], [["4", "Fuente de corriente (+)", "Ring"], ["5", "Datos (sumidero)", "Tip"], ["2", "Malla / masa (solo salida)", "Sleeve"], ["1, 3", "Sin uso", "—"]]),
    },
    {
      t: "USB-C (receptáculo)", short: "USB-C", kw: "usb c type-c cc vbus pd",
      p: "Dispositivo que solo pide 5 V: 5,1 kΩ de CC1 y de CC2 a GND (sin esto, los cargadores C-a-C no entregan energía).",
      svg: () => {
        const A = ["GND", "TX1+", "TX1−", "VBUS", "CC1", "D+", "D−", "SBU1", "VBUS", "RX2−", "RX2+", "GND"];
        const B = ["GND", "RX1+", "RX1−", "VBUS", "SBU2", "D−", "D+", "CC2", "VBUS", "TX2−", "TX2+", "GND"].reverse();
        let s = `<svg viewBox="0 0 360 150" role="img" aria-label="USB-C"><rect x="10" y="20" width="340" height="110" rx="40" class="svg-body"/>`;
        A.forEach((n, i) => { const x = 36 + i * 26; s += `<rect x="${x - 10}" y="44" width="20" height="22" rx="3" class="${/VBUS|GND/.test(n) ? "svg-pin" : "svg-pin2"}"/>` + T(x, 36, "A" + (i + 1), "svg-muted") + `<text x="${x}" y="58" class="svg-text" text-anchor="middle" style="font-size:7px">${n}</text>`; });
        B.forEach((n, i) => { const x = 36 + i * 26; s += `<rect x="${x - 10}" y="84" width="20" height="22" rx="3" class="${/VBUS|GND/.test(n) ? "svg-pin" : "svg-pin2"}"/>` + T(x, 116, "B" + (12 - i), "svg-muted") + `<text x="${x}" y="98" class="svg-text" text-anchor="middle" style="font-size:7px">${n}</text>`; });
        return s + `</svg>`;
      },
      tbl: table(["Señal", "Pines", "Notas"], [["GND", "A1, A12, B1, B12", "Masa"], ["VBUS", "A4, A9, B4, B9", "5 V (hasta 48 V con PD EPR)"], ["CC1 / CC2", "A5 / B5", "Orientación, negociación de corriente y PD"], ["D+ / D−", "A6, B6 / A7, B7", "USB 2.0"], ["SBU1 / SBU2", "A8 / B8", "Modos alternos (audio analógico, DP AUX)"], ["TX/RX", "A2, A3, A10, A11, B2, B3, B10, B11", "SuperSpeed / USB4 / DP Alt Mode"]]),
    },
    {
      t: "DB25 · Tascam / AES59 (8 canales)", short: "DB25 Tascam", kw: "db25 snake multipar tascam yamaha",
      p: "Estándar para analógico y AES digital. Yamaha antiguo usa otra asignación: verifica el manual.",
      svg: () => {
        let s = `<svg viewBox="0 0 360 110" role="img" aria-label="DB25"><path d="M20 20 H340 L322 90 H38 Z" class="svg-body"/>`;
        for (let i = 0; i < 13; i++) s += `<circle cx="${42 + i * 23}" cy="42" r="7" class="svg-pin"/>`;
        for (let i = 0; i < 12; i++) s += `<circle cx="${54 + i * 23}" cy="68" r="7" class="svg-pin2"/>`;
        return s + `</svg>`;
      },
      tbl: table(["Canal", "Vivo (+)", "Frío (−)", "Masa"], [["1", "24", "12", "25"], ["2", "10", "23", "11"], ["3", "21", "9", "22"], ["4", "7", "20", "8"], ["5", "18", "6", "19"], ["6", "4", "17", "5"], ["7", "15", "3", "16"], ["8", "1", "14", "2"], ["—", "13: sin conexión", "", ""]]),
    },
  ];

  window.PINOUTS = CARDS.map((c) => ({ t: c.t, short: c.short, p: c.p, kw: c.kw }));
  window.renderPinouts = (root) => {
    root.innerHTML = CARDS.map((c, i) => `<section class="pin-card" id="pin-${i}"><h3>${c.t}</h3><p>${c.p}</p>${c.svg()}${c.tbl}</section>`).join("");
  };
})();
