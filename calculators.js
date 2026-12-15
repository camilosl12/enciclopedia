/* Calculadoras de la enciclopedia. Para agregar una: añade un objeto a CALCS con fields y run(v). */
(() => {
  "use strict";
  const f = (x, d = 2) => (Number.isFinite(x) ? x.toLocaleString("es-CO", { maximumFractionDigits: d }) : "—");
  const log10 = Math.log10, PI = Math.PI;
  const c0 = (T) => 331.3 + 0.606 * T;
  const NOTES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  const NOTES_ES = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
  const AWG = { "24": 84.2, "22": 52.9, "20": 33.3, "18": 20.9, "16": 13.2, "14": 8.28, "12": 5.21, "10": 3.28, "8": 2.06, "6": 1.30, "4": 0.815, "2": 0.513, "1/0": 0.323, "2/0": 0.256, "4/0": 0.161 };
  const MM2 = { "1,5 mm²": 12.1, "2,5 mm²": 7.41, "4 mm²": 4.61, "6 mm²": 3.08, "10 mm²": 1.83, "16 mm²": 1.15, "25 mm²": 0.727, "35 mm²": 0.524 };
  const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  const E24 = [1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
  const nextE = (r, series) => { const dec = Math.pow(10, Math.floor(log10(r))); for (const m of series.concat([10])) if (m * dec >= r * 0.9999) return m * dec; return 10 * dec; };
  const ohmFmt = (r) => (r >= 1e6 ? f(r / 1e6, 2) + " MΩ" : r >= 1e3 ? f(r / 1e3, 2) + " kΩ" : f(r, 1) + " Ω");
  const ipToInt = (s) => { const p = s.trim().split(".").map(Number); if (p.length !== 4 || p.some((x) => !(x >= 0 && x <= 255))) return null; return ((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]; };
  const intToIp = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");

  const CALCS = [
    {
      id: "niveles", cat: "Audio", ico: "dB", title: "dBu · dBV · voltios",
      desc: "Convierte niveles de señal. 0 dBu = 0,775 V; 0 dBV = 1 V.",
      fields: [{ k: "v", label: "Valor", v: 4 }, { k: "u", label: "Unidad", type: "select", v: "dBu", opts: ["dBu", "dBV", "Vrms", "Vpp"] }],
      run: ({ v, u }) => {
        const V = u === "dBu" ? 0.7746 * 10 ** (v / 20) : u === "dBV" ? 10 ** (v / 20) : u === "Vrms" ? v : v / (2 * Math.SQRT2);
        return { rows: [["dBu", f(20 * log10(V / 0.7746), 2)], ["dBV", f(20 * log10(V), 2)], ["V RMS", f(V, 4), "V"], ["V pico", f(V * Math.SQRT2, 4), "V"], ["V pico a pico", f(V * 2 * Math.SQRT2, 4), "V"]] };
      },
    },
    {
      id: "sumadb", cat: "Audio", ico: "Σ", title: "Suma de niveles (dB)",
      desc: "Suma energética (fuentes incoherentes) y suma coherente en fase.",
      fields: [{ k: "l", label: "Niveles (separados por espacio o ;)", type: "textarea", v: "90 87 85", wide: true }],
      run: ({ l }) => {
        const arr = String(l).replace(/,/g, ".").split(/[\s;]+/).map(Number).filter(Number.isFinite);
        if (!arr.length) return { rows: [] };
        const inc = 10 * log10(arr.reduce((s, x) => s + 10 ** (x / 10), 0));
        const coh = 20 * log10(arr.reduce((s, x) => s + 10 ** (x / 20), 0));
        return { rows: [["Fuentes", arr.length], ["Suma incoherente", f(inc, 2), "dB"], ["Suma coherente (en fase)", f(coh, 2), "dB"], ["Promedio energético", f(inc - 10 * log10(arr.length), 2), "dB"]] };
      },
    },
    {
      id: "razondb", cat: "Audio", ico: "×", title: "Razón ↔ decibeles",
      desc: "Ganancia entre dos valores o razón equivalente a un valor en dB.",
      fields: [{ k: "a", label: "Valor de referencia", v: 1 }, { k: "b", label: "Valor medido", v: 2 }, { k: "db", label: "dB a convertir", v: 6, wide: true }],
      run: ({ a, b, db }) => ({ rows: [["Voltaje/presión: 20·log", f(20 * log10(b / a), 2), "dB"], ["Potencia: 10·log", f(10 * log10(b / a), 2), "dB"], [`${f(db, 2)} dB en voltaje`, "× " + f(10 ** (db / 20), 3)], [`${f(db, 2)} dB en potencia`, "× " + f(10 ** (db / 10), 3)]] }),
    },
    {
      id: "delay", cat: "Sonido en vivo", ico: "ms", title: "Distancia → delay",
      desc: "Retardo para torres de delay o alineación. Opcional: +10–15 ms para conservar la localización en el escenario.",
      fields: [{ k: "d", label: "Distancia", unit: "m", v: 25 }, { k: "T", label: "Temperatura", unit: "°C", v: 22 }, { k: "fs", label: "Frecuencia de muestreo", unit: "Hz", v: 48000, wide: true }],
      run: ({ d, T, fs }) => { const c = c0(T), t = (d / c) * 1000; return { rows: [["Velocidad del sonido", f(c, 1), "m/s"], ["Retardo", f(t, 2), "ms"], ["En muestras", f((t / 1000) * fs, 0), "muestras"], ["Con efecto Haas (+10 ms)", f(t + 10, 2), "ms"], ["Distancia en pies", f(d * 3.2808, 1), "ft"]] }; },
    },
    {
      id: "tempo", cat: "Música", ico: "♩", title: "Tempo → tiempos de delay",
      desc: "ms por figura para delays, reverbs y LFO.",
      fields: [{ k: "bpm", label: "Tempo", unit: "BPM", v: 120, wide: true }],
      run: ({ bpm }) => { const q = 60000 / bpm; const r = (lab, m) => [lab, `${f(q * m, 1)} · ${f(q * m * 1.5, 1)} · ${f((q * m * 2) / 3, 1)}`, "ms"]; return { rows: [["Figura", "normal · puntillo · tresillo"], r("Redonda", 4), r("Blanca", 2), r("Negra", 1), r("Corchea", 0.5), r("Semicorchea", 0.25), r("Fusa", 0.125), ["Negra en Hz (LFO)", f(bpm / 60, 3), "Hz"]] }; },
    },
    {
      id: "nota", cat: "Música", ico: "A4", title: "Nota ↔ frecuencia",
      desc: "Temperamento igual. Convención MIDI 60 = C4 (Do central).",
      fields: [{ k: "fr", label: "Frecuencia", unit: "Hz", v: 82.41 }, { k: "m", label: "Nota MIDI", v: 60 }, { k: "a4", label: "Afinación A4", unit: "Hz", v: 440, wide: true }],
      run: ({ fr, m, a4 }) => {
        const n = 69 + 12 * Math.log2(fr / a4), nr = Math.round(n), cents = (n - nr) * 100;
        const name = (k) => `${NOTES[((k % 12) + 12) % 12]}${Math.floor(k / 12) - 1} (${NOTES_ES[((k % 12) + 12) % 12]})`;
        return { rows: [["Frecuencia → nota", name(nr)], ["Desviación", (cents >= 0 ? "+" : "") + f(cents, 1), "cents"], ["Nota MIDI más cercana", nr], [`MIDI ${m} → nota`, name(Math.round(m))], [`MIDI ${m} → frecuencia`, f(a4 * 2 ** ((m - 69) / 12), 2), "Hz"]] };
      },
    },
    {
      id: "lambda", cat: "Acústica", ico: "λ", title: "Longitud de onda",
      desc: "λ = c / f. Útil para tratamiento (λ/4), separación de subs y SBIR.",
      fields: [{ k: "fr", label: "Frecuencia", unit: "Hz", v: 100 }, { k: "T", label: "Temperatura", unit: "°C", v: 20 }],
      run: ({ fr, T }) => { const l = c0(T) / fr; return { rows: [["λ", f(l, 3), "m"], ["λ/2", f(l / 2, 3), "m"], ["λ/4", f(l / 4, 3), "m"], ["Período", f(1000 / fr, 3), "ms"]] }; },
    },
    {
      id: "rt60", cat: "Acústica", ico: "RT", title: "RT60 · Sabine y Eyring",
      desc: "Sala rectangular con coeficiente de absorción medio. Distancia crítica con Q = 2.",
      fields: [{ k: "L", label: "Largo", unit: "m", v: 6 }, { k: "W", label: "Ancho", unit: "m", v: 4 }, { k: "H", label: "Alto", unit: "m", v: 2.6 }, { k: "a", label: "α medio", v: 0.15 }, { k: "Ax", label: "Absorción extra (público, paneles)", unit: "m² Sab", v: 0, wide: true }],
      run: ({ L, W, H, a, Ax }) => {
        const V = L * W * H, S = 2 * (L * W + L * H + W * H), A = S * a + Ax, am = A / S;
        const sab = (0.161 * V) / A, ey = (0.161 * V) / (-S * Math.log(1 - Math.min(am, 0.99)));
        return { rows: [["Volumen", f(V, 1), "m³"], ["Superficie", f(S, 1), "m²"], ["Absorción total", f(A, 2), "m² Sab"], ["RT60 Sabine", f(sab, 2), "s"], ["RT60 Eyring", f(ey, 2), "s"], ["Frecuencia de Schroeder", f(2000 * Math.sqrt(sab / V), 0), "Hz"], ["Distancia crítica (Q=2)", f(0.057 * Math.sqrt((2 * V) / sab), 2), "m"]] };
      },
    },
    {
      id: "modos", cat: "Acústica", ico: "〰", title: "Modos axiales de sala",
      desc: "Lista los modos axiales hasta la frecuencia máxima y marca coincidencias (< 5 %).",
      fields: [{ k: "L", label: "Largo", unit: "m", v: 5 }, { k: "W", label: "Ancho", unit: "m", v: 3.6 }, { k: "H", label: "Alto", unit: "m", v: 2.5 }, { k: "fmax", label: "Hasta", unit: "Hz", v: 250 }, { k: "T", label: "Temperatura", unit: "°C", v: 20, wide: true }],
      run: ({ L, W, H, fmax, T }) => {
        const c = c0(T), list = [];
        for (const [lab, d] of [["L", L], ["W", W], ["H", H]]) for (let n = 1; n < 60; n++) { const fr = (n * c) / (2 * d); if (fr > fmax) break; list.push([fr, `${lab}${n}`]); }
        list.sort((x, y) => x[0] - y[0]);
        const lines = list.map(([fr, lab], i) => { const near = list.some(([g], j) => j !== i && Math.abs(g - fr) / fr < 0.05); return `${f(fr, 1).padStart(7)} Hz  ${lab}${near ? "  ⚠ coincide" : ""}`; });
        return { rows: [["Primer modo (largo)", f(c / (2 * L), 1), "Hz"], ["Modos axiales encontrados", list.length], ["Proporción H:W:L", `1 : ${f(W / H, 2)} : ${f(L / H, 2)}`]], note: lines.join("\n") };
      },
    },
    {
      id: "puerto", cat: "Altavoces", ico: "◯", title: "Puerto bass-reflex",
      desc: "Longitud de puerto circular (fórmula práctica con corrección de un extremo con brida).",
      fields: [{ k: "Vb", label: "Volumen neto", unit: "L", v: 50 }, { k: "Fb", label: "Sintonía", unit: "Hz", v: 40 }, { k: "Dv", label: "Diámetro del puerto", unit: "cm", v: 7.5 }, { k: "Np", label: "Número de puertos", v: 1 }],
      run: ({ Vb, Fb, Dv, Np }) => { const Lv = (23562.5 * Dv * Dv * Np) / (Fb * Fb * Vb) - 0.732 * Dv; const A = PI * (Dv / 2) ** 2 * Np; return { rows: [["Longitud del puerto", f(Lv, 1), "cm"], ["Área total de puerto", f(A, 1), "cm²"]], warn: Lv <= 0 ? "Longitud negativa: usa un puerto de menor diámetro o más volumen." : Lv > 60 ? "Puerto muy largo: considera puerto plegado o ranura." : "" }; },
    },
    {
      id: "sellada", cat: "Altavoces", ico: "▢", title: "Caja sellada (T/S)",
      desc: "Qtc y Fc para un volumen dado, y volumen necesario para un Qtc objetivo.",
      fields: [{ k: "Vas", label: "Vas", unit: "L", v: 40 }, { k: "Qts", label: "Qts", v: 0.38 }, { k: "Fs", label: "Fs", unit: "Hz", v: 32 }, { k: "Qes", label: "Qes", v: 0.42 }, { k: "Vb", label: "Volumen de caja", unit: "L", v: 25 }, { k: "Qt", label: "Qtc objetivo", v: 0.707 }],
      run: ({ Vas, Qts, Fs, Qes, Vb, Qt }) => { const al = Vas / Vb, k = Math.sqrt(al + 1), alT = (Qt / Qts) ** 2 - 1; const ebp = Fs / Qes; return { rows: [["α = Vas/Vb", f(al, 2)], ["Qtc", f(Qts * k, 3)], ["Fc", f(Fs * k, 1), "Hz"], [`Volumen para Qtc ${f(Qt, 3)}`, alT > 0 ? f(Vas / alT, 1) : "—", "L"], ["EBP = Fs/Qes", f(ebp, 0)]], note: ebp < 50 ? "EBP < 50: driver apto para caja sellada." : ebp > 100 ? "EBP > 100: driver más apto para bass-reflex." : "EBP 50–100: sirve para ambos tipos." }; },
    },
    {
      id: "crossover", cat: "Altavoces", ico: "⨯", title: "Crossover pasivo (2 vías)",
      desc: "Valores teóricos con impedancia nominal. Mide la impedancia real y simula antes de construir.",
      fields: [{ k: "fc", label: "Frecuencia de cruce", unit: "Hz", v: 2500 }, { k: "R", label: "Impedancia", unit: "Ω", v: 8 }, { k: "t", label: "Tipo", type: "select", v: "lr2", opts: [["o1", "1er orden (6 dB/oct)"], ["bw2", "Butterworth 2º (12 dB/oct)"], ["lr2", "Linkwitz-Riley 2º (12 dB/oct)"]], wide: true }],
      run: ({ fc, R, t }) => {
        let L, C;
        if (t === "o1") { L = R / (2 * PI * fc); C = 1 / (2 * PI * fc * R); }
        else if (t === "bw2") { L = (Math.SQRT2 * R) / (2 * PI * fc); C = 1 / (2 * Math.SQRT2 * PI * fc * R); }
        else { L = R / (PI * fc); C = 1 / (4 * PI * fc * R); }
        const rows = t === "o1"
          ? [["Pasa-bajos: L en serie (woofer)", f(L * 1000, 3), "mH"], ["Pasa-altos: C en serie (tweeter)", f(C * 1e6, 2), "µF"]]
          : [["Pasa-bajos: L serie", f(L * 1000, 3), "mH"], ["Pasa-bajos: C paralelo", f(C * 1e6, 2), "µF"], ["Pasa-altos: C serie", f(C * 1e6, 2), "µF"], ["Pasa-altos: L paralelo", f(L * 1000, 3), "mH"]];
        return { rows, note: t === "lr2" ? "LR2: invertir la polaridad del tweeter." : t === "bw2" ? "BW2: +3 dB en el cruce; usualmente se invierte el tweeter." : "" };
      },
    },
    {
      id: "lpad", cat: "Altavoces", ico: "↓", title: "L-pad (atenuador)",
      desc: "Atenúa una vía manteniendo la impedancia vista por el filtro.",
      fields: [{ k: "A", label: "Atenuación", unit: "dB", v: 3 }, { k: "R", label: "Impedancia", unit: "Ω", v: 8 }],
      run: ({ A, R }) => { const k = 10 ** (-A / 20); return { rows: [["Rs (serie)", f(R * (1 - k), 2), "Ω"], ["Rp (paralelo al driver)", f((R * k) / (1 - k), 2), "Ω"], ["Potencia disipada en Rs ≈", f((1 - k * k) * 100, 0), "% de la entrada"]] }; },
    },
    {
      id: "spl", cat: "Sonido en vivo", ico: "📢", title: "SPL a distancia",
      desc: "Campo libre, fuente puntual. N cajas: +10·log N (conservador) a +20·log N (coherente en graves).",
      fields: [{ k: "s", label: "Sensibilidad (1 W/1 m)", unit: "dB", v: 98 }, { k: "P", label: "Potencia", unit: "W", v: 1000 }, { k: "d", label: "Distancia", unit: "m", v: 30 }, { k: "n", label: "Número de cajas", v: 1 }, { k: "cf", label: "Factor de cresta / headroom", unit: "dB", v: 0, wide: true }],
      run: ({ s, P, d, n, cf }) => { const b = s + 10 * log10(P) - 20 * log10(d) - cf; return { rows: [["SPL a 1 m (1 caja)", f(s + 10 * log10(P) - cf, 1), "dB"], ["SPL a la distancia", f(b + 10 * log10(n), 1), "dB"], ["Si suma coherente", f(b + 20 * log10(n), 1), "dB"]] }; },
    },
    {
      id: "led", cat: "Video / LED", ico: "▦", title: "Pantalla LED",
      desc: "Resolución, tamaño, energía, peso, distancias de visión y puertos (≈650 000 px por puerto Gigabit a 60 Hz 8 bit).",
      fields: [{ k: "p", label: "Pixel pitch", unit: "mm", v: 2.976 }, { k: "cw", label: "Gabinete ancho", unit: "mm", v: 500 }, { k: "ch", label: "Gabinete alto", unit: "mm", v: 500 }, { k: "nx", label: "Columnas", v: 12 }, { k: "ny", label: "Filas", v: 7 }, { k: "wm", label: "W máx. por gabinete", unit: "W", v: 180 }, { k: "wa", label: "W promedio por gabinete", unit: "W", v: 60 }, { k: "kg", label: "Peso por gabinete", unit: "kg", v: 7.5 }],
      run: ({ p, cw, ch, nx, ny, wm, wa, kg }) => {
        const rx = Math.round(cw / p) * nx, ry = Math.round(ch / p) * ny, n = nx * ny, W = (cw * nx) / 1000, H = (ch * ny) / 1000;
        return { rows: [["Resolución", `${rx} × ${ry} px`], ["Píxeles totales", f(rx * ry, 0)], ["Tamaño", `${f(W, 2)} × ${f(H, 2)} m (${f(W * H, 1)} m²)`], ["Relación de aspecto", f(rx / ry, 3) + " : 1"], ["Gabinetes", n], ["Potencia máxima", f((n * wm) / 1000, 2), "kW"], ["Potencia promedio", f((n * wa) / 1000, 2), "kW"], ["Corriente máx. a 120 V (FP 0,95)", f((n * wm) / (120 * 0.95), 1), "A"], ["Peso total", f(n * kg, 0), "kg"], ["Distancia mínima / óptima", `${f(p, 1)} m / ${f(p * 2, 1)}–${f(p * 3, 1)} m`], ["Puertos Gigabit (60 Hz 8 bit)", Math.ceil((rx * ry) / 650000)]] };
      },
    },
    {
      id: "carga", cat: "Energía", ico: "⚡", title: "Carga eléctrica y circuitos",
      desc: "Corriente por fase y circuitos necesarios al 80 % del breaker (carga continua).",
      fields: [{ k: "P", label: "Potencia total", unit: "W", v: 12000 }, { k: "pf", label: "Factor de potencia", v: 0.95 }, { k: "sys", label: "Sistema", type: "select", v: "3f208", opts: [["1f120", "1φ 120 V"], ["1f208", "1φ 208 V (2 fases de Y)"], ["1f240", "1φ 240 V (split-phase)"], ["3f208", "3φ 120/208 V Y"], ["3f220", "3φ 127/220 V Y"]], wide: true }, { k: "brk", label: "Breaker por circuito", unit: "A", v: 20 }, { k: "vc", label: "Tensión de los circuitos", unit: "V", v: 120 }],
      run: ({ P, pf, sys, brk, vc }) => {
        const map = { "1f120": [120, 1], "1f208": [208, 1], "1f240": [240, 1], "3f208": [208, 3], "3f220": [220, 3] };
        const [V, ph] = map[sys];
        const I = ph === 3 ? P / (Math.sqrt(3) * V * pf) : P / (V * pf);
        const circ = Math.ceil(P / (vc * pf * brk * 0.8));
        return { rows: [["Potencia aparente", f(P / pf / 1000, 2), "kVA"], [ph === 3 ? "Corriente por fase (balanceado)" : "Corriente", f(I, 1), "A"], [`Circuitos de ${brk} A a ${vc} V`, circ], ["Carga útil por circuito (80 %)", f(brk * 0.8 * vc * pf, 0), "W"]], note: ph === 3 ? `Reparte ≈ ${Math.ceil(circ / 3)} circuitos por fase y verifica el neutro (armónicos).` : "" };
      },
    },
    {
      id: "caida", cat: "Energía", ico: "ΔV", title: "Caída de tensión",
      desc: "Conductores de cobre a 20 °C. Objetivo ≤ 3 % en ramales, ≤ 5 % total.",
      fields: [{ k: "L", label: "Longitud (ida)", unit: "m", v: 40 }, { k: "I", label: "Corriente", unit: "A", v: 16 }, { k: "g", label: "Calibre", type: "select", v: "12", opts: [...Object.keys(AWG).map((k) => [k, k + " AWG"]), ...Object.keys(MM2).map((k) => [k, k])] }, { k: "V", label: "Tensión", unit: "V", v: 120 }, { k: "s", label: "Sistema", type: "select", v: "1", opts: [["1", "Monofásico"], ["3", "Trifásico"]], wide: true }],
      run: ({ L, I, g, V, s }) => { const R = AWG[g] ?? MM2[g]; const dv = (s === "3" ? Math.sqrt(3) : 2) * L * I * R / 1000; const pct = (dv / V) * 100; return { rows: [["Resistencia del conductor", f(R, 2), "Ω/km"], ["Caída de tensión", f(dv, 2), "V"], ["Porcentaje", f(pct, 2), "%"], ["Tensión en la carga", f(V - dv, 1), "V"]], warn: pct > 5 ? "Excesiva: sube el calibre o acorta el tramo." : pct > 3 ? "Aceptable solo si el total no supera 5 %." : "" }; },
    },
    {
      id: "ohm", cat: "Electrónica", ico: "Ω", title: "Ley de Ohm y potencia",
      desc: "Escribe dos valores cualesquiera; deja los otros vacíos.",
      fields: [{ k: "V", label: "Voltaje", unit: "V", v: 12, type: "text" }, { k: "I", label: "Corriente", unit: "A", v: "", type: "text" }, { k: "R", label: "Resistencia", unit: "Ω", v: 8, type: "text" }, { k: "P", label: "Potencia", unit: "W", v: "", type: "text" }],
      run: (v) => {
        const n = (x) => { const y = parseFloat(String(x).replace(",", ".")); return Number.isFinite(y) ? y : null; };
        let V = n(v.V), I = n(v.I), R = n(v.R), P = n(v.P);
        const k = [V, I, R, P].filter((x) => x !== null).length;
        if (k < 2) return { rows: [], warn: "Ingresa al menos dos valores." };
        if (V !== null && I !== null) { R = V / I; P = V * I; }
        else if (V !== null && R !== null) { I = V / R; P = (V * V) / R; }
        else if (V !== null && P !== null) { I = P / V; R = (V * V) / P; }
        else if (I !== null && R !== null) { V = I * R; P = I * I * R; }
        else if (I !== null && P !== null) { V = P / I; R = P / (I * I); }
        else { I = Math.sqrt(P / R); V = Math.sqrt(P * R); }
        return { rows: [["Voltaje", f(V, 4), "V"], ["Corriente", f(I, 4), "A"], ["Resistencia", f(R, 4), "Ω"], ["Potencia", f(P, 4), "W"]], note: k > 2 ? "Se usaron los dos primeros valores (V, I, R, P en ese orden)." : "" };
      },
    },
    {
      id: "ledr", cat: "Electrónica", ico: "◐", title: "Resistencia para LED",
      desc: "R = (Vs − Vf) / I, con el valor comercial siguiente.",
      fields: [{ k: "Vs", label: "Alimentación", unit: "V", v: 5 }, { k: "Vf", label: "Vf del LED", unit: "V", v: 2 }, { k: "I", label: "Corriente", unit: "mA", v: 10 }, { k: "n", label: "LEDs en serie", v: 1 }],
      run: ({ Vs, Vf, I, n }) => { const dv = Vs - Vf * n; if (dv <= 0) return { rows: [], warn: "La alimentación no supera la caída de los LEDs." }; const R = dv / (I / 1000), r12 = nextE(R, E12), r24 = nextE(R, E24); return { rows: [["R exacta", ohmFmt(R)], ["Comercial E12", ohmFmt(r12)], ["Comercial E24", ohmFmt(r24)], ["Corriente real (E12)", f((dv / r12) * 1000, 1), "mA"], ["Potencia en R", f((dv * dv) / r12 * 1000, 1), "mW"]] }; },
    },
    {
      id: "rc", cat: "Electrónica", ico: "RC", title: "Filtro RC / constante de tiempo",
      desc: "Frecuencia de corte de primer orden y τ.",
      fields: [{ k: "R", label: "Resistencia", unit: "kΩ", v: 10 }, { k: "C", label: "Capacitancia", unit: "nF", v: 100 }],
      run: ({ R, C }) => { const r = R * 1e3, c = C * 1e-9; return { rows: [["Frecuencia de corte", f(1 / (2 * PI * r * c), 2), "Hz"], ["τ = R·C", f(r * c * 1000, 4), "ms"], ["5τ (≈99 %)", f(5 * r * c * 1000, 3), "ms"]] }; },
    },
    {
      id: "t555", cat: "Electrónica", ico: "555", title: "Timer 555",
      desc: "Astable (R1, R2, C) y monostable (R1, C).",
      fields: [{ k: "R1", label: "R1", unit: "kΩ", v: 1 }, { k: "R2", label: "R2", unit: "kΩ", v: 10 }, { k: "C", label: "C", unit: "nF", v: 100 }],
      run: ({ R1, R2, C }) => { const r1 = R1 * 1e3, r2 = R2 * 1e3, c = C * 1e-9; const fr = 1.44 / ((r1 + 2 * r2) * c); return { rows: [["Astable: frecuencia", f(fr, 2), "Hz"], ["Ciclo útil", f(((r1 + r2) / (r1 + 2 * r2)) * 100, 1), "%"], ["t alto", f(0.693 * (r1 + r2) * c * 1000, 3), "ms"], ["t bajo", f(0.693 * r2 * c * 1000, 3), "ms"], ["Monostable (R1, C)", f(1.1 * r1 * c * 1000, 3), "ms"]] }; },
    },
    {
      id: "pista", cat: "Electrónica", ico: "PCB", title: "Ancho de pista PCB (IPC-2221)",
      desc: "Para un aumento de temperatura dado.",
      fields: [{ k: "I", label: "Corriente", unit: "A", v: 2 }, { k: "dT", label: "Aumento de temperatura", unit: "°C", v: 10 }, { k: "oz", label: "Cobre", unit: "oz", v: 1 }, { k: "ly", label: "Capa", type: "select", v: "e", opts: [["e", "Externa"], ["i", "Interna"]] }],
      run: ({ I, dT, oz, ly }) => { const k = ly === "e" ? 0.048 : 0.024; const A = (I / (k * dT ** 0.44)) ** (1 / 0.725); const w = A / (1.378 * oz); return { rows: [["Sección", f(A, 1), "mil²"], ["Ancho", f(w, 1), "mil"], ["Ancho", f(w * 0.0254, 3), "mm"]] }; },
    },
    {
      id: "subred", cat: "Redes", ico: "IP", title: "Subred IPv4",
      desc: "Red, broadcast, rango de hosts y máscara.",
      fields: [{ k: "ip", label: "Dirección IP", type: "text", v: "192.168.1.130" }, { k: "cidr", label: "Prefijo CIDR", unit: "/", v: 24 }],
      run: ({ ip, cidr }) => {
        const n = ipToInt(String(ip)); const p = Math.round(cidr);
        if (n === null || !(p >= 0 && p <= 32)) return { rows: [], warn: "IP o prefijo no válidos." };
        const mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0, net = (n & mask) >>> 0, bc = (net | (~mask >>> 0)) >>> 0;
        const hosts = p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2;
        const priv = (n >>> 24 === 10) || (n >>> 20 === 0xac1) || (n >>> 16 === 0xc0a8) ? "Privada (RFC 1918)" : (n >>> 16 === 0xa9fe) ? "Link-local / APIPA" : (n >>> 24 === 127) ? "Loopback" : (n >>> 24 === 2) ? "Pública (rango Art-Net 2.x)" : "Pública";
        return { rows: [["Máscara", intToIp(mask)], ["Wildcard", intToIp(~mask >>> 0)], ["Red", `${intToIp(net)}/${p}`], ["Broadcast", intToIp(bc)], ["Primer host", p >= 31 ? intToIp(net) : intToIp(net + 1)], ["Último host", p >= 31 ? intToIp(bc) : intToIp(bc - 1)], ["Hosts utilizables", f(hosts, 0)], ["Tipo", priv]] };
      },
    },
    {
      id: "audiofile", cat: "Audio", ico: "WAV", title: "Tamaño de grabación PCM",
      desc: "Grabación multipista sin compresión.",
      fields: [{ k: "fs", label: "Frecuencia de muestreo", unit: "Hz", v: 48000 }, { k: "b", label: "Profundidad", unit: "bit", v: 24 }, { k: "ch", label: "Canales", v: 32 }, { k: "min", label: "Duración", unit: "min", v: 120 }],
      run: ({ fs, b, ch, min }) => { const Bps = fs * (b / 8) * ch; const tot = Bps * min * 60; const perCh = tot / ch; return { rows: [["Bitrate", f((Bps * 8) / 1e6, 2), "Mbps"], ["Por minuto", f(Bps * 60 / 1e6, 1), "MB"], ["Total", f(tot / 1e9, 2), "GB"], ["Por pista mono", f(perCh / 1e9, 2), "GB"], ["Horas por TB", f(1e12 / Bps / 3600, 1), "h"]], warn: perCh > 4e9 ? "Cada archivo supera 4 GB: usa RF64/BW64 o divide la grabación." : "" }; },
    },
    {
      id: "video", cat: "Video / LED", ico: "Gb", title: "Bitrate de video",
      desc: "Ancho de banda sin comprimir y almacenamiento de un códec.",
      fields: [{ k: "w", label: "Ancho", unit: "px", v: 1920 }, { k: "h", label: "Alto", unit: "px", v: 1080 }, { k: "fps", label: "Cuadros por segundo", v: 59.94 }, { k: "bits", label: "Profundidad", unit: "bit", v: 10 }, { k: "sub", label: "Submuestreo", type: "select", v: "2", opts: [["3", "4:4:4"], ["2", "4:2:2"], ["1.5", "4:2:0"]] }, { k: "mbps", label: "Bitrate del códec", unit: "Mbps", v: 147 }],
      run: ({ w, h, fps, bits, sub, mbps }) => { const g = (w * h * fps * bits * Number(sub)) / 1e9; const iface = g <= 1.4 ? "HD-SDI" : g <= 2.9 ? "3G-SDI" : g <= 5.8 ? "6G-SDI" : g <= 11.5 ? "12G-SDI" : "24G-SDI / fibra / IP"; return { rows: [["Sin comprimir (activo)", f(g, 3), "Gbps"], ["Interfaz SDI aproximada", iface], ["Códec: por hora", f((mbps * 3600) / 8 / 1000, 1), "GB"], ["Códec: por minuto", f((mbps * 60) / 8, 0), "MB"]] }; },
    },
  ];

  /* ---------- Render ---------- */
  function parse(v, type) {
    if (type === "select" || type === "text" || type === "textarea") return v;
    const n = parseFloat(String(v).replace(",", "."));
    return Number.isFinite(n) ? n : NaN;
  }
  function load(id) { try { return JSON.parse(localStorage.getItem("enc-calc-" + id) || "{}"); } catch (e) { return {}; } }
  function save(id, vals) { try { localStorage.setItem("enc-calc-" + id, JSON.stringify(vals)); } catch (e) {} }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function renderCalculators(root, focusId, list) {
    const items = list || CALCS;
    root.innerHTML = items.map((c) => {
      const saved = load(c.id);
      const fields = c.fields.map((fd) => {
        const val = saved[fd.k] ?? fd.v;
        let input;
        if (fd.type === "select") input = `<select data-k="${fd.k}">${fd.opts.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(val) ? " selected" : ""}>${esc(l)}</option>`; }).join("")}</select>`;
        else if (fd.type === "textarea") input = `<textarea data-k="${fd.k}" rows="2">${esc(val)}</textarea>`;
        else input = `<input data-k="${fd.k}" type="text" inputmode="${fd.type === "text" ? "text" : "decimal"}" value="${esc(val)}">`;
        return `<div class="field${fd.wide ? " wide" : ""}"><label>${esc(fd.label)}</label><div class="inp">${input}${fd.unit ? `<span class="unit">${esc(fd.unit)}</span>` : ""}</div></div>`;
      }).join("");
      return `<div class="calc${c.id === focusId ? " focus" : ""}" id="calc-${c.id}" data-id="${c.id}">
        <div class="cat">${esc(c.cat)}</div><h3>${esc(c.title)}</h3><div class="desc">${esc(c.desc)}</div>
        <div class="fields">${fields}</div><div class="out"></div></div>`;
    }).join("");
    root.querySelectorAll(".calc").forEach((el) => {
      const calc = CALCS.find((c) => c.id === el.dataset.id);
      const update = () => {
        const vals = {}, raw = {};
        el.querySelectorAll("[data-k]").forEach((inp) => {
          const fd = calc.fields.find((x) => x.k === inp.dataset.k);
          raw[fd.k] = inp.value; vals[fd.k] = parse(inp.value, fd.type);
        });
        save(calc.id, raw);
        let res;
        try { res = calc.run(vals); } catch (e) { res = { rows: [], warn: "Revisa los valores." }; }
        const out = el.querySelector(".out");
        out.innerHTML = (res.rows || []).map(([l, v, u]) => `<div class="out-row"><span>${esc(l)}</span><b>${esc(v)}${u ? " " + esc(u) : ""}</b></div>`).join("")
          + (res.warn ? `<div class="out-note out-warn">${esc(res.warn)}</div>` : "")
          + (res.note ? `<div class="out-note">${esc(res.note)}</div>` : "");
      };
      el.addEventListener("input", update);
      el.addEventListener("change", update);
      update();
    });
    if (focusId) { const el = document.getElementById("calc-" + focusId); if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); }
  }

  window.CALCS = CALCS;
  window.renderCalculators = renderCalculators;
})();
