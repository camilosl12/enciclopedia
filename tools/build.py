#!/usr/bin/env python3
"""Convierte content/enciclopedia.md en los archivos de datos del sitio.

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
"""
import hashlib
import json
import re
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
    11: ("tablas", "Tablas de referencia", "Tablas maestras de consulta inmediata", "Interfaces y velocidades, grados IP, decibeles, calibres AWG, pinouts, guía de decisión y fórmulas."),
    12: ("normas", "Normas y organismos", "Normas y organismos de referencia", "AES, IEC, ISO, SMPTE, ESTA, IEEE, ICONTEC, RETIE y demás organismos que definen los estándares."),
}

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


def md_to_html(md):
    return markdown.markdown(preprocess(md), extensions=["tables", "fenced_code", "sane_lists"], output_format="html5")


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


def enrich(html, sub_id, refs):
    soup = BeautifulSoup(html, "html.parser")
    items, toc = [], []
    n = 0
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
        toc.append({"id": hid, "t": split_num(txt)[1]})
    for table in soup.find_all("table"):
        heads_raw = [th.get_text(" ", strip=True) for th in table.find_all("th")]
        heads = [plain(h) for h in heads_raw]
        so_col = next((i for i, h in enumerate(heads) if h == "so"), None)
        lic_col = next((i for i, h in enumerate(heads) if h.startswith("licencia")), None)
        url_col = next((i for i, h in enumerate(heads) if h == "url"), None)
        classes = list(table.get("class", []))
        if so_col is not None or lic_col is not None:
            classes.append("filterable")
        if len(heads) >= 4:
            classes.append("wide")
            table["style"] = f"min-width:{len(heads) * 165}px"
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
            cells = [td.get_text(" ", strip=True) for td in tds]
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
        wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
        table.wrap(wrap)
    for el in soup.find_all(["li", "p"]):
        if el.find_parent("table") or (el.name == "p" and el.find_parent("li")):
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
        items.append({"id": rid, "l": label[:90], "d": txt[:600], "k": "txt"})
    for pre in soup.find_all("pre"):
        n += 1
        rid = f"{sub_id}--{n}"
        pre["id"] = rid
        items.append({"id": rid, "l": "Código / ejemplo", "d": pre.get_text()[:300], "k": "code"})
    return str(soup), items, toc


def describe(html, toc):
    if toc:
        names = [t["t"] for t in toc]
        return "Incluye: " + " · ".join(names[:5]) + (" …" if len(names) > 5 else "")
    soup = BeautifulSoup(html, "html.parser")
    first = soup.find(["p", "table", "ul"])
    if first is not None and first.name == "p":
        t = first.get_text(" ", strip=True)
        return (t[:150] + "…") if len(t) > 150 else t
    ths = [th.get_text(" ", strip=True) for th in soup.find_all("th")][:5]
    if ths:
        rows = [tr.find("td").get_text(" ", strip=True) for tr in soup.select("tbody tr") if tr.find("td")][:5]
        return " · ".join(rows) + (" …" if len(rows) == 5 else "")
    li = soup.find("li")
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
            html, items, toc = enrich(md_to_html(sbody), sid, refs)
            subs.append({
                "id": sid, "num": snum, "t": sname, "type": sub_type(st), "new": is_new,
                "desc": describe(html, toc), "toc": toc, "html": html, "items": items,
            })
        areas.append({"n": num, "id": aid, "short": short, "title": title, "desc": adesc, "subs": subs})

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
              "fonts/source-sans-3-latin-700-normal.woff2", "data/meta.js"] + files
    h = hashlib.sha1()
    for f in assets:
        p = ROOT / f
        if p.is_file():
            h.update(p.read_bytes())
    tpl = (ROOT / "tools" / "sw.template.js").read_text(encoding="utf-8")
    sw = tpl.replace("__VERSION__", h.hexdigest()[:10]).replace("__ASSETS__", json.dumps(assets, indent=2))
    (ROOT / "sw.js").write_text(sw, encoding="utf-8")

    n_items = sum(len(s["items"]) for a in areas for s in a["subs"])
    print(f"{len(areas)} áreas · {sum(len(a['subs']) for a in areas)} secciones · {n_items} entradas · {len(refs)} referencias")


if __name__ == "__main__":
    main()
