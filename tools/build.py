#!/usr/bin/env python3
r"""Convierte content/enciclopedia.md en los archivos de datos del sitio.

Uso:  python3 tools/build.py
Edita SOLO content/enciclopedia.md y vuelve a ejecutar este script.
Genera: data/NN-area.js (una por área), data/meta.js y sw.js (caché offline).

Convenciones del Markdown:
  ## N. TÍTULO            área
  ### N.N Título          sección (una página de lectura)
  #### N.N.N Título       subtítulo dentro de la sección (aparece en el índice lateral)
  "Ver 3.2.1" / "ver 11.5" se convierten en enlaces con el nombre de la sección destino.
  [texto](#ref:3.2)       enlace explícito a una sección por número.
  [texto](#/pin)          enlace interno a una vista de la app.
  \(x^2\)  y  $$...$$     fórmulas LaTeX (en línea / en bloque), renderizadas con KaTeX en el build.
  ::: formula Nombre      tarjeta de fórmula: líneas $$...$$ y luego la lista de variables (oculta).
  ::: ficha CÓDIGO        ficha de norma o formato: titulo:, organismo:, ext:, tipo:, resumen:,
                          specs: Clave=valor; Clave=valor, estado:  y, tras una línea ---, el detalle.
Requiere Node y `npm install` dentro de tools/ (KaTeX).
"""
import hashlib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

import markdown
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content" / "enciclopedia.md"
DATA = ROOT / "data"

# id, nombre corto, título, descripción para la portada
AREAS = {
    0: ("acerca", "Acerca del proyecto", "Acerca del proyecto", "Convenciones, historial de cambios y documentación técnica del sitio."),
    1: ("audio", "Audio y sonido en vivo", "Audio, producción musical y sonido en vivo", "DAWs, plugins, formatos, conectores y niveles, audio digital y AoIP, micrófonos, sonido en vivo, loudness y MIDI."),
    2: ("acustica", "Acústica y altavoces", "Acústica, electroacústica y diseño de altavoces", "Medición y predicción, parámetros Thiele-Small, cajas y crossovers, acústica de salas, aislamiento y tratamiento."),
    3: ("video", "Video, LED y proyección", "Video, pantallas LED, proyección e interfaces de imagen", "HDMI, DisplayPort, SDI y video IP; pantallas LED (pitch, brillo, control); proyección, códecs y color."),
    4: ("iluminacion", "Iluminación y energía", "Iluminación escénica, show control, energía eléctrica y rigging", "Software de control, DMX, Art-Net y sACN, luminarias, conectores de energía, electricidad en Colombia y rigging."),
    5: ("electronica", "Electrónica y embebidos", "Electrónica, simulación de circuitos, PCB y sistemas embebidos", "Simulación y PCB, protocolos (UART, I²C, SPI, RS-485, I²S), USB y Thunderbolt, inalámbricos, ESP32 y componentes."),
    6: ("cad", "CAD y fabricación", "CAD, planos técnicos, modelado 3D y fabricación digital", "CAD 2D y BIM, paramétrico 3D, modelado y render, impresión 3D, láser y CNC, G-code y formatos de archivo."),
    7: ("programacion", "Programación y datos", "Programación, ciencia de datos, desarrollo web e IDEs", "Lenguajes, entornos de audio, IDEs, stack de Python, BI, Git, terminal, expresiones regulares, SQL y web."),
    8: ("redes", "Redes AV/IT", "Redes, conectividad e infraestructura AV/IT", "Direccionamiento y subredes, modelo OSI y puertos, switches para Dante, PoE, cableado, fibra y diagnóstico."),
    9: ("documentos", "Documentos y formatos", "Documentos, texto, imágenes, diseño gráfico y formatos de datos", "Formatos de texto, datos e imagen, normas de citación, tamaños de papel y software de diseño y documentación."),
    10: ("web", "Herramientas web", "Directorio de páginas web, calculadoras y herramientas online", "Sitios y calculadoras online para audio, acústica, electrónica, video, iluminación, redes y matemáticas."),
    11: ("tablas", "Tablas de referencia", "Tablas maestras de consulta inmediata", "Interfaces y velocidades, grados IP, decibeles, calibres AWG, pinouts y guía de decisión."),
    12: ("normas", "Normativas", "Normativas y estándares", "Normas de acústica, ruido ambiental y ocupacional, medición, audio profesional, sonoridad, video, espectáculos y seguridad eléctrica, cada una con una descripción breve."),
    13: ("formulas", "Fórmulas", "Fórmulas por materia", "Matemáticas, álgebra lineal, cálculo, física, electricidad, circuitos, audio digital, acústica arquitectónica y ambiental, electroacústica y video."),
    14: ("formatos", "Formatos de archivo", "Formatos de archivo de audio y video", "Fichas completas de formatos de audio (PCM, lossless, lossy, inmersivos) y de video (contenedores, códecs, RAW, subtítulos e intercambio)."),
}
AREA_TYPE = {"normas": "Norma", "formulas": "Fórmula", "formatos": "Formato"}
# Áreas de consulta: su contenido se muestra abierto (las tarjetas ya ocultan el detalle).
OPEN_AREAS = {"normas", "formulas", "formatos"}

SO_RE = {
    "Mac": r"\bmac(os)?\b", "Win": r"\bwin(dows)?\b", "Lin": r"\blin(ux)?\b",
    "Web": r"\bweb\b", "iOS": r"\b(ios|ipad|iphone)\b", "And": r"\b(and|android)\b",
}
LIC_RE = {
    "OSS": r"\boss\b|open source|codigo abierto",
    "Gratis": r"\bgratis\b|\bgratuit[oa]\b",
    "Freemium": r"\bfreemium\b",
    "Pago": r"\bpago\b",
    "Sub": r"\bsub\b|suscripci",
}


def slug(text):
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-zA-Z0-9]+", "-", t).strip("-").lower()[:60]


def plain(text):
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.sub(r"\s+", " ", t).strip()


def split_num(title):
    m = re.match(r"^(\d+(?:\.\d+)*)\s+(.*)$", title.strip())
    return (m.group(1), m.group(2)) if m else ("", title.strip())


TYPE_OVERRIDES = {"2.3": "Software", "1.7": "Guía", "11.6": "Conector", "11.7": "Guía de decisión", "11.8": "Fórmula"}


def sub_type(title):
    num = split_num(title)[0]
    if num in TYPE_OVERRIDES:
        return TYPE_OVERRIDES[num]
    t = plain(title)
    rules = [
        ("Glosario", r"glosario"),
        ("Guía de decisión", r"guia de decision"),
        ("Herramienta web", r"^10\.\d"),
        ("Conector", r"conector|pinout|cableado|niveles"),
        ("Protocolo", r"protocolo|interfaces|bus(es)?\b|aoip|subnetting|osi|poe|inalambric|usb|thunderbolt|redes de audio"),
        ("Formato", r"formato|codec|contenedor"),
        ("Fórmula", r"formula|fundamentos|parametros|teoria|dsp|decibel|loudness|crossover"),
        ("Tabla", r"tabla|matriz|cheat|referencia rapida|grado de proteccion|calibres"),
        ("Software", r"software|daw|slicer|ide|editor|cad|modelado|simulacion|stack|\bbi\b|analitica|disen|control de iluminacion|previsual|notacion|lenguajes"),
    ]
    for name, rx in rules:
        if re.search(rx, t):
            return name
    return "Guía"


def preprocess(md):
    """Asegura líneas en blanco antes de tablas y listas (Python-Markdown lo exige)."""
    out, in_code = [], False
    for line in md.split("\n"):
        if line.startswith("```"):
            in_code = not in_code
        if not in_code and out:
            prev = out[-1]
            is_table = line.startswith("|")
            is_list = bool(re.match(r"^(\s*[-*] |\s*\d+\. )", line))
            prev_table = prev.startswith("|")
            prev_list = bool(re.match(r"^(\s*[-*] |\s*\d+\. )", prev))
            if prev.strip() and ((is_table and not prev_table) or (is_list and not prev_list and not prev_table and not prev.startswith("#"))):
                if not (is_list and prev.startswith(" ")):
                    out.append("")
        out.append(line)
    return "\n".join(out)


# ---------- Fórmulas (KaTeX) ----------
MATH = []  # [{tex, display}]; el índice es el número del token


def _mtok(tex, display):
    MATH.append({"tex": tex.strip(), "display": display})
    return f"MATH{'D' if display else 'I'}TOK{len(MATH) - 1}Z"


TOK_RE = re.compile(r"MATH([DI])TOK(\d+)Z")


def split_top(tex):
    """Divide una fórmula en bloque por los \\quad y \\qquad de primer nivel (cada parte se acomoda sola)."""
    parts, depth, i, start = [], 0, 0, 0
    while i < len(tex):
        m = re.match(r"\\q?quad(?![A-Za-z])", tex[i:i + 7])
        if m and depth == 0:
            parts.append(tex[start:i])
            i += len(m.group(0))
            start = i
            continue
        if tex.startswith("\\begin{", i) or re.match(r"\\left(?![A-Za-z])", tex[i:i + 6]):
            depth += 1
        elif tex.startswith("\\end{", i) or re.match(r"\\right(?![A-Za-z])", tex[i:i + 7]):
            depth -= 1
        c = tex[i]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
        elif c == "\\":
            i += 2
            continue
        i += 1
    parts.append(tex[start:])
    return [x.strip() for x in parts if x.strip()]


def protect_math(md):
    """Sustituye $$..$$ y \\(..\\) por tokens alfanuméricos (fuera de bloques de código)."""
    parts = re.split(r"(^```.*?^```)", md, flags=re.M | re.S)
    for i in range(0, len(parts), 2):
        t = re.sub(r"\$\$(.+?)\$\$", lambda m: " ".join(_mtok(x, True) for x in split_top(m.group(1))), parts[i], flags=re.S)
        t = re.sub(r"\\\((.+?)\\\)", lambda m: _mtok(m.group(1), False), t, flags=re.S)
        parts[i] = t
    return "".join(parts)


GREEK = {
    "alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "epsilon": "ε", "varepsilon": "ε", "zeta": "ζ", "eta": "η",
    "theta": "θ", "vartheta": "θ", "kappa": "κ", "lambda": "λ", "mu": "μ", "nu": "ν", "xi": "ξ", "pi": "π", "rho": "ρ",
    "sigma": "σ", "tau": "τ", "phi": "φ", "varphi": "φ", "chi": "χ", "psi": "ψ", "omega": "ω", "Gamma": "Γ", "Delta": "Δ",
    "Theta": "Θ", "Lambda": "Λ", "Pi": "Π", "Sigma": "Σ", "Phi": "Φ", "Psi": "Ψ", "Omega": "Ω",
    "cdot": "·", "times": "×", "approx": "≈", "le": "≤", "leq": "≤", "ge": "≥", "geq": "≥", "neq": "≠", "pm": "±", "mp": "∓",
    "sum": "Σ", "prod": "Π", "int": "∫", "iint": "∬", "oint": "∮", "oiint": "∯", "partial": "∂", "nabla": "∇",
    "infty": "∞", "to": "→", "rightarrow": "→", "Rightarrow": "⇒", "leftrightarrow": "↔", "propto": "∝", "sim": "∼",
    "bar": "", "hat": "", "vec": "", "tilde": "", "mathbf": "", "boldsymbol": "", "displaystyle": "", "limits": "",
    "ell": "ℓ", "hbar": "ħ", "angle": "∠", "perp": "⊥", "parallel": "∥", "cap": "∩", "cup": "∪", "forall": "∀", "exists": "∃",
    "equiv": "≡", "in": "∈", "circ": "°", "deg": "°", "ldots": "…", "cdots": "…", "dots": "…",
}


def tex_plain(tex):
    """Versión en texto plano de una expresión LaTeX (para búsqueda y lectores de pantalla)."""
    t = tex.replace("{,}", ",")
    t = re.sub(r"\\(?:text|mathrm|operatorname|mathbf|boldsymbol|mathit|textbf|mathcal|vec|hat|bar|overline|dot|ddot|tilde)\s*\{([^{}]*)\}", r"\1", t)
    for _ in range(5):
        t = re.sub(r"([\^_])\{([^{}]*)\}", lambda m: m.group(1) + (m.group(2) if len(m.group(2)) <= 2 else "(" + m.group(2) + ")"), t)
        t = re.sub(r"\\(?:text|mathrm|operatorname|mathbf|boldsymbol|mathit|textbf|mathcal|vec|hat|bar|overline|dot|ddot|tilde)\s*\{([^{}]*)\}", r"\1", t)
        t = re.sub(r"\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}", r"(\1)/(\2)", t)
        t = re.sub(r"\\sqrt\s*(?:\[([^\]]*)\])?\s*\{([^{}]*)\}", lambda m: ("√" if not m.group(1) else m.group(1) + "√") + "(" + m.group(2) + ")", t)
    t = re.sub(r"\\begin\{\w+\*?\}|\\end\{\w+\*?\}", " ", t)
    t = re.sub(r"\\(left|right|big|Big|bigg|Bigg)\b", "", t)
    t = t.replace("{,}", ",").replace("\\,", " ").replace("\\;", " ").replace("\\!", "").replace("\\quad", "  ").replace("\\qquad", "   ")
    t = t.replace("\\\\", "; ").replace("&", " ").replace("\\lVert", "‖").replace("\\rVert", "‖").replace("\\|", "‖")
    t = re.sub(r"\\([A-Za-z]+)", lambda m: GREEK.get(m.group(1), " " + m.group(1) + " "), t)
    t = re.sub(r"\^\{([^{}]*)\}", r"^\1", t)
    t = re.sub(r"_\{([^{}]*)\}", r"_\1", t)
    t = t.replace("{", "").replace("}", "").replace("\\", "")
    return re.sub(r"\s+", " ", t).strip()


def untoken_plain(text):
    return TOK_RE.sub(lambda m: tex_plain(MATH[int(m.group(2))]["tex"]), text)


def render_math():
    """Renderiza todas las fórmulas en un solo llamado a Node + KaTeX."""
    if not MATH:
        return []
    proc = subprocess.run(["node", str(ROOT / "tools" / "katex-render.js")], input=json.dumps(MATH),
                          capture_output=True, text=True, check=True)
    out = json.loads(proc.stdout)
    for i, r in enumerate(out):
        if r["error"]:
            print(f"  ! LaTeX {i}: {r['error'][:140]}\n    {MATH[i]['tex'][:140]}")
    return [r["html"] for r in out]


def inline_md(text):
    h = markdown.markdown(text, output_format="html5").strip()
    return re.sub(r"^<p>(.*)</p>$", r"\1", h, flags=re.S)


# ---------- Bloques ::: formula / ::: ficha ----------
BLOCKS = {}  # token -> html
FICHA_KEYS = ("titulo", "organismo", "ext", "tipo", "resumen", "specs", "estado")


def _btok(html):
    k = f"BLOCKTOK{len(BLOCKS)}Z"
    BLOCKS[k] = html
    return f"\n\n{k}\n\n"


def esc_html(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def formula_html(name, body):
    math_lines, rest = [], []
    for line in body.strip("\n").split("\n"):
        if re.fullmatch(r"\s*(MATHDTOK\d+Z\s*)+", line):
            math_lines += re.findall(r"MATHDTOK\d+Z", line)
        else:
            rest.append(line)
    more = md_to_html("\n".join(rest).strip()) if "".join(rest).strip() else ""
    items_ = re.findall(r"^\s*- (.*)$", "\n".join(rest), flags=re.M)
    has_vars = any(x.startswith("MATHITOK") for x in items_)
    label = ("Variables y notas" if len(items_) > 1 else "Variables") if has_vars else ("Notas" if len(items_) > 1 else "Nota")
    h = f'<div class="fcard" data-name="{esc_html(name)}"><div class="fc-name">{inline_md(name)}</div>'
    h += '<div class="fc-math">' + "".join(math_lines) + "</div>"
    if more:
        h += f'<details class="fc-more"><summary>{label}</summary>{more}</details>'
    return h + "</div>"


def ficha_html(code, body):
    lines = body.strip("\n").split("\n")
    meta, i = {}, 0
    while i < len(lines):
        m = re.match(r"^([a-z]+):\s*(.*)$", lines[i])
        if not m or m.group(1) not in FICHA_KEYS:
            break
        meta[m.group(1)] = m.group(2).strip()
        i += 1
    if i < len(lines) and lines[i].strip() == "---":
        i += 1
    detail = "\n".join(lines[i:]).strip()
    chips = []
    if meta.get("organismo"):
        chips.append(f'<span class="fi-chip org">{inline_md(meta["organismo"])}</span>')
    if meta.get("ext"):
        chips.append(f'<span class="fi-chip ext">{inline_md(meta["ext"])}</span>')
    if meta.get("tipo"):
        chips.append(f'<span class="fi-chip">{inline_md(meta["tipo"])}</span>')
    if meta.get("estado"):
        chips.append(f'<span class="fi-chip warn">{inline_md(meta["estado"])}</span>')
    h = f'<article class="ficha{" fi-norma" if meta.get("organismo") else ""}" data-code="{esc_html(code)}">'
    h += f'<header class="fi-head"><span class="fi-code">{inline_md(code)}</span>'
    if meta.get("titulo"):
        h += f'<span class="fi-title">{inline_md(meta["titulo"])}</span>'
    h += "</header>"
    if chips:
        h += '<div class="fi-chips">' + "".join(chips) + "</div>"
    if meta.get("resumen"):
        h += f'<p class="fi-sum">{inline_md(meta["resumen"])}</p>'
    if meta.get("specs"):
        pairs = [p.split("=", 1) for p in re.split(r";\s*", meta["specs"]) if "=" in p]
        h += '<dl class="fi-specs">' + "".join(f"<div><dt>{inline_md(k.strip())}</dt><dd>{inline_md(v.strip())}</dd></div>" for k, v in pairs) + "</dl>"
    if detail:
        h += f'<details class="fi-more"><summary>Descripción completa</summary>{md_to_html(detail)}</details>'
    return h + "</article>"


BLOCK_RE = re.compile(r"^::: (formula|ficha) (.+?)\n(.*?)^:::[ \t]*$", re.M | re.S)


def extract_blocks(md):
    def rep(m):
        kind, name, body = m.group(1), m.group(2).strip(), m.group(3)
        return _btok(formula_html(name, body) if kind == "formula" else ficha_html(name, body))
    return BLOCK_RE.sub(rep, md)


def md_to_html(md):
    return markdown.markdown(preprocess(md), extensions=["tables", "fenced_code", "sane_lists", "def_list"], output_format="html5")


DOMAIN_RE = re.compile(r"\b([a-z0-9][a-z0-9.-]*\.(?:com|org|net|nl|co|uk|xyz|app|io|ai|de|guru|edu|fm|gov)(?:/[\w./-]*)?)", re.I)


def linkify_cell(soup, td):
    text = td.get_text()
    if not DOMAIN_RE.search(text):
        return
    parts, last = [], 0
    for m in DOMAIN_RE.finditer(text):
        parts.append(text[last:m.start()])
        a = soup.new_tag("a", href="https://" + m.group(1).rstrip("/."), target="_blank", rel="noopener")
        a.string = m.group(1)
        parts.append(a)
        last = m.end()
    parts.append(text[last:])
    td.clear()
    for p in parts:
        td.append(p)


TAG_RE = r"\s*\((NUEVO[^)]*|movido[^)]*|orientativo[^)]*)\)"


def build_refs(md):
    """Mapa número de sección/subtítulo → destino y nombre."""
    refs = {}
    area_id, sub_id = None, None
    for line in md.split("\n"):
        m = re.match(r"^## (\d+)\. ", line)
        if m:
            area_id = AREAS.get(int(m.group(1)), (slug(line),))[0]
            continue
        m = re.match(r"^### (.+)$", line)
        if m and area_id:
            num, name = split_num(m.group(1))
            sub_id = f"{area_id}-{slug(m.group(1))}"
            if num:
                refs[num] = {"sub": sub_id, "h": None, "t": re.sub(TAG_RE, "", name, flags=re.I).strip()}
            continue
        m = re.match(r"^#### (.+)$", line)
        if m and sub_id:
            num, name = split_num(m.group(1))
            if num:
                refs[num] = {"sub": sub_id, "h": f"{sub_id}--h-{slug(m.group(1))}", "t": name}
    return refs


REF_TEXT_RE = re.compile(r"\b(Ver sección|ver sección|Ver tabla completa en|Tabla completa en|Ver|ver) \**(\d+\.\d+(?:\.\d+)?)\**")


def link_refs(md, refs):
    def rep(m):
        word, num = m.group(1), m.group(2)
        r = refs.get(num)
        if not r:
            return m.group(0)
        verb = "Ver" if word[0].isupper() else "ver"
        return f"{verb} [{r['t']}](#ref:{num})"
    return REF_TEXT_RE.sub(rep, md)


def href_for(num, refs):
    r = refs.get(num)
    if not r:
        return "#/"
    return f"#/s/{r['sub']}" + (f"/{r['h']}" if r["h"] else "")


def place_blocks(soup):
    """Coloca las tarjetas de fórmula y fichas y agrupa las contiguas en una cuadrícula."""
    for p in soup.find_all("p"):
        k = p.get_text(strip=True)
        if k in BLOCKS:
            frag = BeautifulSoup(BLOCKS[k], "html.parser")
            p.replace_with(frag)
    for cls, wrap_cls in (("fcard", "fgrid"), ("ficha", "figrid")):
        for el in soup.find_all(class_=cls):
            if el.parent is not None and wrap_cls in (el.parent.get("class") or []):
                continue
            group = [el]
            sib = el.next_sibling
            while sib is not None:
                if isinstance(sib, str) and not sib.strip():
                    sib = sib.next_sibling
                    continue
                if getattr(sib, "get", None) and cls in (sib.get("class") or []):
                    group.append(sib)
                    sib = sib.next_sibling
                    continue
                break
            w = soup.new_tag("div", attrs={"class": wrap_cls})
            el.insert_before(w)
            for g in group:
                w.append(g.extract())


LONG_COL = 22  # longitud media a partir de la cual una columna extra se pliega


def fold_columns(soup, table, heads_raw):
    """Tablas de 6+ columnas: las columnas de texto largo más allá de la 4.ª pasan a una fila desplegable."""
    if len(heads_raw) < 6:
        return 0
    rows = table.select("tbody tr")
    extra = list(range(4, len(heads_raw)))
    avg = sum(len(td.get_text(strip=True)) for tr in rows for td in tr.find_all("td")[4:]) / max(1, len(rows) * len(extra))
    if avg < LONG_COL:
        return 0
    ths = table.find_all("th")
    for th in ths[4:]:
        th.decompose()
    for tr in rows:
        tds = tr.find_all("td")
        dl = soup.new_tag("dl", attrs={"class": "xdl"})
        for i, td in enumerate(tds[4:], start=4):
            if td.get_text(strip=True) in ("", "—", "-"):
                td.decompose()
                continue
            d = soup.new_tag("div")
            dt = soup.new_tag("dt")
            dt.string = heads_raw[i] if i < len(heads_raw) else ""
            dd = soup.new_tag("dd")
            for c in list(td.contents):
                dd.append(c.extract())
            d.append(dt)
            d.append(dd)
            dl.append(d)
            td.decompose()
        x = soup.new_tag("tr", attrs={"class": "xrow", "hidden": ""})
        cell = soup.new_tag("td", attrs={"colspan": "4"})
        cell.append(dl)
        x.append(cell)
        tr.insert_after(x)
        tr["class"] = tr.get("class", []) + ["has-x"]
        btn = soup.new_tag("button", attrs={"class": "xbtn", "type": "button", "aria-expanded": "false", "aria-label": "Ver más"})
        tds[0].append(btn)
    hint = soup.new_tag("p", attrs={"class": "x-hint"})
    hint.string = "Toca una fila para ver: " + ", ".join(heads_raw[4:]) + "."
    return hint


def collapse_blocks(soup, open_all):
    """Cada subtítulo h4 y su contenido pasa a un bloque desplegable."""
    h4s = soup.find_all("h4")
    if len(h4s) < 2:
        return
    closed = not open_all and len(h4s) >= 3
    # En secciones de contenido el primer bloque queda abierto; en glosarios, todos cerrados.
    open_first = closed and soup.find("dl", class_="gloss") is None
    for idx, h in enumerate(h4s):
        if h.parent is not soup:
            continue
        det = soup.new_tag("details", attrs={"class": "block"})
        if not closed or (open_first and idx == 0):
            det["open"] = ""
        summ = soup.new_tag("summary")
        h.insert_before(det)
        nodes = []
        sib = h.next_sibling
        while sib is not None and not (getattr(sib, "name", None) in ("h4", "h3", "h2")):
            nodes.append(sib)
            sib = sib.next_sibling
        summ.append(h.extract())
        det.append(summ)
        body = soup.new_tag("div", attrs={"class": "block-body"})
        for nd in nodes:
            body.append(nd.extract())
        det.append(body)


def enrich(html, sub_id, refs, open_all=False):
    soup = BeautifulSoup(html, "html.parser")
    place_blocks(soup)
    items, toc = [], []
    n = 0
    used = set()
    for card in soup.find_all(class_=["fcard", "ficha"]):
        is_f = "fcard" in card["class"]
        key = card.get("data-name") if is_f else card.get("data-code")
        fid = f"{sub_id}--f-{slug(key)}"
        while fid in used:
            fid += "-b"
        used.add(fid)
        card["id"] = fid
        if is_f:
            maths = [untoken_plain(t) for t in re.findall(r"MATHDTOK\d+Z", str(card.find(class_="fc-math")))]
            more = card.find(class_="fc-more")
            vars_txt = untoken_plain(" ".join(x.get_text(" ", strip=True) for x in more.find_all(["li", "p"]))) if more else ""
            items.append({"id": fid, "l": untoken_plain(key), "d": (" · ".join(maths) + (" — " + vars_txt if vars_txt else ""))[:600], "k": "formula"})
        else:
            title = card.find(class_="fi-title")
            summ = card.find(class_="fi-sum")
            specs = card.find(class_="fi-specs")
            label = key + (" · " + title.get_text(" ", strip=True) if title else "")
            spec_txt = " · ".join(f"{dv.find('dt').get_text(' ', strip=True)}: {dv.find('dd').get_text(' ', strip=True)}" for dv in specs.find_all("div")) if specs else ""
            d = " · ".join(x for x in ((summ.get_text(" ", strip=True) if summ else ""), spec_txt) if x)
            items.append({"id": fid, "l": untoken_plain(label)[:120], "d": untoken_plain(d)[:600], "k": "ficha"})
    for a in soup.find_all("a", href=True):
        if a["href"].startswith("#ref:"):
            a["href"] = href_for(a["href"][5:], refs)
            a["class"] = a.get("class", []) + ["xref"]
        elif a["href"].startswith("#/"):
            a["class"] = a.get("class", []) + ["xref"]
    for h in soup.find_all("h4"):
        txt = h.get_text(" ", strip=True)
        hid = f"{sub_id}--h-{slug(txt)}"
        h["id"] = hid
        toc.append({"id": hid, "t": untoken_plain(split_num(txt)[1])})
        # El número del subtítulo (1.1.1) se muestra discreto
        first = h.contents[0] if h.contents else None
        if isinstance(first, str):
            m = re.match(r"^(\d+(?:\.\d+)+)\s+(.*)$", first, flags=re.S)
            if m:
                num_span = soup.new_tag("span", attrs={"class": "hn"})
                num_span.string = m.group(1)
                first.replace_with(m.group(2))
                h.insert(0, num_span)
    # Glosarios (listas de definición): término, significado y uso
    for dl in soup.find_all("dl"):
        if dl.get("class"):
            continue
        dl["class"] = ["gloss"]
        for dt in dl.find_all("dt", recursive=False):
            term = dt.get_text(" ", strip=True)
            tid = f"{sub_id}--t-{slug(term)}"
            while tid in used:
                tid += "-b"
            used.add(tid)
            dt["id"] = tid
            defs = []
            sib = dt.find_next_sibling()
            while sib is not None and sib.name == "dd":
                strong = sib.find("strong")
                if strong is not None and strong.get_text(strip=True).lower().startswith("uso") and sib.get_text(strip=True).lower().startswith("uso"):
                    sib["class"] = ["use"]
                defs.append(sib.get_text(" ", strip=True))
                sib = sib.find_next_sibling()
            items.append({"id": tid, "l": untoken_plain(term)[:90], "d": untoken_plain(" ".join(defs))[:600], "k": "term"})
    for table in soup.find_all("table"):
        heads_raw = [th.get_text(" ", strip=True) for th in table.find_all("th")]
        heads = [plain(h) for h in heads_raw]
        so_col = next((i for i, h in enumerate(heads) if h == "so"), None)
        lic_col = next((i for i, h in enumerate(heads) if h.startswith("licencia")), None)
        url_col = next((i for i, h in enumerate(heads) if h == "url"), None)
        classes = list(table.get("class", []))
        if so_col is not None or lic_col is not None:
            classes.append("filterable")
        in_card = table.find_parent(class_=["ficha", "fcard"]) is not None
        if len(heads) >= 4 and not in_card:
            classes.append("wide")
        if classes:
            table["class"] = classes
        for tr in table.select("tbody tr"):
            tds = tr.find_all("td")
            for i, td in enumerate(tds):
                if i < len(heads_raw):
                    td["data-label"] = heads_raw[i]
            if url_col is not None and url_col < len(tds):
                linkify_cell(soup, tds[url_col])
            n += 1
            rid = f"{sub_id}--{n}"
            tr["id"] = rid
            so, lic = [], []
            if so_col is not None and so_col < len(tds):
                so = [k for k, rx in SO_RE.items() if re.search(rx, plain(tds[so_col].get_text()))]
                tr["data-so"] = " ".join(so)
            if lic_col is not None and lic_col < len(tds):
                lic = [k for k, rx in LIC_RE.items() if re.search(rx, plain(tds[lic_col].get_text()))]
                tr["data-lic"] = " ".join(lic)
            cells = [untoken_plain(td.get_text(" ", strip=True)) for td in tds]
            label = cells[0] if cells else ""
            detail = " · ".join(
                (f"{heads_raw[i]}: {c}" if i < len(heads_raw) else c)
                for i, c in enumerate(cells[1:], start=1) if c and c not in ("—", "-")
            )
            item = {"id": rid, "l": label, "d": detail[:600], "k": "row"}
            if so_col is not None:
                item["so"] = so
            if lic_col is not None:
                item["lic"] = lic
            items.append(item)
        hint = fold_columns(soup, table, heads_raw)
        vis = min(len(heads), 4) if hint else len(heads)
        if "wide" in classes:
            table["style"] = f"min-width:{max(vis, 4) * 165}px"
        wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
        table.wrap(wrap)
        if hint:
            wrap.insert_before(hint)
    for el in soup.find_all(["li", "p"]):
        if el.find_parent("table") or (el.name == "p" and el.find_parent("li")) or el.find_parent(class_=["fcard", "ficha"]) or el.find_parent("dl") or "x-hint" in (el.get("class") or []):
            continue
        txt = el.get_text(" ", strip=True)
        if len(txt) < 12:
            continue
        if re.match(r"^(Ver|ver|Versión interactiva)\b", txt) and el.find("a", class_="xref"):
            continue  # remisiones a otra sección: no compiten en la búsqueda
        n += 1
        rid = f"{sub_id}--{n}"
        el["id"] = rid
        strong = el.find("strong")
        if strong and txt.startswith(strong.get_text(strip=True)[:3]):
            label = strong.get_text(" ", strip=True)
        else:
            label = txt.split(":")[0] if ":" in txt[:70] else txt[:70]
        items.append({"id": rid, "l": untoken_plain(label)[:90], "d": untoken_plain(txt)[:600], "k": "txt"})
    for pre in soup.find_all("pre"):
        n += 1
        rid = f"{sub_id}--{n}"
        pre["id"] = rid
        items.append({"id": rid, "l": "Código / ejemplo", "d": pre.get_text()[:300], "k": "code"})
    collapse_blocks(soup, open_all)
    return str(soup), items, toc


def nat_join(names, n=4):
    names = [x for x in names if x]
    if not names:
        return ""
    head = names[:n]
    if len(names) > n:
        return ", ".join(head) + " y más"
    return head[0] if len(head) == 1 else ", ".join(head[:-1]) + " y " + head[-1]


def describe(html, toc):
    """Descripción de respaldo para el índice (cuando la sección no trae <!-- desc: … -->)."""
    soup0 = BeautifulSoup(html, "html.parser")
    cards = soup0.select(".fcard")
    if cards:
        return nat_join([untoken_plain(c["data-name"]) for c in cards]) + "."
    fichas = soup0.select(".ficha")
    if fichas:
        return nat_join([c["data-code"] for c in fichas], 5) + "."
    if toc:
        return nat_join([t["t"] for t in toc]) + "."
    first = soup0.find(["p", "table", "ul", "dl"])
    if first is not None and first.name == "p":
        t = first.get_text(" ", strip=True)
        return (t[:150].rsplit(" ", 1)[0] + "…") if len(t) > 150 else t
    if first is not None and first.name == "dl":
        return nat_join([dt.get_text(" ", strip=True) for dt in first.find_all("dt")], 5) + "."
    rows = [tr.find("td").get_text(" ", strip=True) for tr in soup0.select("tbody tr") if tr.find("td")]
    if rows:
        return nat_join(rows, 5) + "."
    li = soup0.find("li")
    return li.get_text(" ", strip=True)[:150] if li else ""


def main():
    md = SRC.read_text(encoding="utf-8")
    refs = build_refs(md)
    md = link_refs(md, refs)
    parts = re.split(r"^## (\d+)\. (.+)$", md, flags=re.M)
    head = parts[0]
    areas = []
    for i in range(1, len(parts), 3):
        num = int(parts[i])
        raw_title = parts[i + 1].strip()
        body = re.sub(r"\n-{3,}\s*$", "", parts[i + 2].strip()).strip()
        aid, short, title, adesc = AREAS.get(num, (slug(raw_title), raw_title, raw_title, ""))
        chunks = re.split(r"^### (.+)$", body, flags=re.M)
        subs = []
        intro = chunks[0].strip()
        if intro and intro != "---":
            chunks = ["", "Introducción", intro] + chunks[1:]
        for j in range(1, len(chunks), 2):
            raw = chunks[j].strip()
            sid = f"{aid}-{slug(raw)}"
            is_new = "(NUEVO" in raw.upper()
            st = re.sub(TAG_RE, "", raw, flags=re.I).strip()
            snum, sname = split_num(st)
            sbody = re.sub(r"(\n|^)-{3,}\s*$", "", chunks[j + 1].strip()).strip()
            mdesc = re.match(r"^<!--\s*desc:\s*(.*?)\s*-->\s*", sbody, flags=re.S)
            sdesc = mdesc.group(1) if mdesc else None
            if mdesc:
                sbody = sbody[mdesc.end():]
            sbody = extract_blocks(protect_math(sbody))
            html, items, toc = enrich(md_to_html(sbody), sid, refs, open_all=aid in OPEN_AREAS)
            subs.append({
                "id": sid, "num": snum, "t": sname, "type": AREA_TYPE.get(aid) or sub_type(st), "new": is_new,
                "desc": sdesc or describe(html, toc), "toc": toc, "html": html, "items": items,
            })
        areas.append({"n": num, "id": aid, "short": short, "title": title, "desc": adesc, "subs": subs})

    # Fórmulas: sustituye los tokens por el HTML de KaTeX (con texto alternativo).
    rendered = render_math()

    def sub_math(m):
        i = int(m.group(2))
        alt = esc_html(tex_plain(MATH[i]["tex"]))
        tag = "div" if m.group(1) == "D" else "span"
        return f'<{tag} class="m{"d" if tag == "div" else "i"}" role="img" aria-label="{alt}">{rendered[i]}</{tag}>'

    for a in areas:
        for sub in a["subs"]:
            sub["html"] = re.sub(r"<p>((?:MATHDTOK\d+Z\s*)+)</p>", r'<div class="fc-math">\1</div>', sub["html"])
            sub["html"] = TOK_RE.sub(sub_math, sub["html"])
            sub["desc"] = untoken_plain(sub["desc"])
            sub["t"] = untoken_plain(sub["t"])

    m = re.search(r"Versión de contenido: ([^·\n]+)", head)
    version_txt = m.group(1).strip() if m else ""

    for old in DATA.glob("*.js"):
        old.unlink()
    files = []
    for a in areas:
        fn = f"{a['n']:02d}-{a['id']}.js"
        payload = json.dumps(a, ensure_ascii=False, separators=(",", ":"))
        (DATA / fn).write_text(f"(window.ENC=window.ENC||[]).push({payload});\n", encoding="utf-8")
        files.append(f"data/{fn}")
    meta = {"version": version_txt, "files": files}
    (DATA / "meta.js").write_text("window.ENC_META=" + json.dumps(meta, ensure_ascii=False) + ";\n", encoding="utf-8")

    assets = ["./", "index.html", "styles.css", "app.js", "calculators.js", "pinouts.js",
              "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg",
              "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2",
              "fonts/source-sans-3-latin-700-normal.woff2", "fonts/archivo-latin-wdth-normal.woff2", "katex/katex.min.css"] + \
             sorted(f"katex/fonts/{p.name}" for p in (ROOT / "katex" / "fonts").glob("*.woff2")) + ["data/meta.js"] + files
    h = hashlib.sha1()
    for f in assets:
        p = ROOT / f
        if p.is_file():
            h.update(p.read_bytes())
    tpl = (ROOT / "tools" / "sw.template.js").read_text(encoding="utf-8")
    sw = tpl.replace("__VERSION__", h.hexdigest()[:10]).replace("__ASSETS__", json.dumps(assets, indent=2))
    (ROOT / "sw.js").write_text(sw, encoding="utf-8")

    n_items = sum(len(s["items"]) for a in areas for s in a["subs"])
    print(f"{len(areas)} áreas · {sum(len(a['subs']) for a in areas)} secciones · {n_items} entradas · {len(refs)} referencias · {len(MATH)} fórmulas")


if __name__ == "__main__":
    main()
