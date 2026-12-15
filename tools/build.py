#!/usr/bin/env python3
"""Convierte content/enciclopedia.md en los archivos de datos del sitio.

Uso:  python3 tools/build.py
Edita SOLO content/enciclopedia.md y vuelve a ejecutar este script.
Genera: data/NN-area.js (una por área) y sw.js (lista de caché offline).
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

AREAS = {
    0: ("guia", "Cómo usar", "Cómo usar este documento y cambios aplicados"),
    1: ("audio", "Audio y sonido en vivo", "Audio, producción musical y sonido en vivo"),
    2: ("acustica", "Acústica y altavoces", "Acústica, electroacústica y diseño de altavoces"),
    3: ("video", "Video, LED y proyección", "Video, pantallas LED, proyección e interfaces de imagen"),
    4: ("iluminacion", "Iluminación, energía y rigging", "Iluminación escénica, show control, energía eléctrica y rigging"),
    5: ("electronica", "Electrónica y embebidos", "Electrónica, simulación de circuitos, PCB y sistemas embebidos"),
    6: ("cad", "CAD y fabricación digital", "CAD, planos técnicos, modelado 3D y fabricación digital"),
    7: ("programacion", "Programación y datos", "Programación, ciencia de datos, desarrollo web e IDEs"),
    8: ("redes", "Redes AV/IT", "Redes, conectividad e infraestructura AV/IT"),
    9: ("documentos", "Documentos y formatos", "Documentos, texto, imágenes, diseño gráfico y formatos de datos"),
    10: ("web", "Herramientas web", "Directorio de páginas web, calculadoras y herramientas online"),
    11: ("tablas", "Tablas maestras", "Tablas maestras de consulta inmediata"),
    12: ("apendices", "Apéndices", "Apéndices: normas, esquema de datos y arquitectura"),
}

SO_RE = {
    "Mac": r"\bmac(os)?\b",
    "Win": r"\bwin(dows)?\b",
    "Lin": r"\blin(ux)?\b",
    "Web": r"\bweb\b",
    "iOS": r"\b(ios|ipad|iphone)\b",
    "And": r"\b(and|android)\b",
}
LIC_RE = {
    "OSS": r"\boss\b|open source|código abierto",
    "Gratis": r"\bgratis\b|\bgratuit[oa]\b",
    "Freemium": r"\bfreemium\b",
    "Pago": r"\bpago\b",
    "Sub": r"\bsub\b|suscripci",
}


def slug(text):
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9]+", "-", t).strip("-").lower()
    return t[:60]


def plain(text):
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.sub(r"\s+", " ", t).strip()


def sub_type(title):
    t = plain(title)
    rules = [
        ("Glosario", r"glosario"),
        ("WebTool", r"directorio|paginas web|herramientas online|^10\.\d"),
        ("Conector", r"conector|pinout|cableado|niveles"),
        ("Protocolo", r"protocolo|interfaces|bus(es)?\b|aoip|subnetting|osi|poe|inalambric|usb|thunderbolt|redes de audio"),
        ("Formato", r"formato|codec|contenedor"),
        ("Fórmula", r"formula|fundamentos|parametros|teoria|dsp|decibel|loudness"),
        ("Tabla", r"tabla|matriz|cheat|guia de decision|referencia rapida"),
        ("Software", r"software|daw|slicer|ide|editor|cad|modelado|simulacion|stack|bi\b|analitica|disen|control de iluminacion|previsual|notacion"),
    ]
    for name, rx in rules:
        if re.search(rx, t):
            return name
    return "Guía"


def preprocess(md):
    """Asegura líneas en blanco antes de tablas y listas (Python-Markdown lo exige)."""
    out = []
    in_code = False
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


DOMAIN_RE = re.compile(r"\b([a-z0-9][a-z0-9.-]*\.(?:com|org|net|nl|co|uk|xyz|app|io|ai|de|guru|edu|reaper\.fm|fm|gov)(?:/[\w./-]*)?)", re.I)


def linkify_cell(soup, td):
    text = td.get_text()
    if not DOMAIN_RE.search(text):
        return
    new = []
    last = 0
    for m in DOMAIN_RE.finditer(text):
        new.append(text[last:m.start()])
        a = soup.new_tag("a", href="https://" + m.group(1).rstrip("/."), target="_blank", rel="noopener")
        a.string = m.group(1)
        new.append(a)
        last = m.end()
    new.append(text[last:])
    td.clear()
    for n in new:
        td.append(n)


def enrich(html, sub_id, area_id, sub_title):
    """Asigna ids a filas/ítems, etiquetas SO/licencia y extrae el índice de búsqueda."""
    soup = BeautifulSoup(html, "html.parser")
    items = []
    n = 0
    for table in soup.find_all("table"):
        heads = [plain(th.get_text()) for th in table.find_all("th")]
        so_col = next((i for i, h in enumerate(heads) if h == "so"), None)
        lic_col = next((i for i, h in enumerate(heads) if h.startswith("licencia")), None)
        url_col = next((i for i, h in enumerate(heads) if h == "url"), None)
        head_txt = [th.get_text(" ", strip=True) for th in table.find_all("th")]
        if so_col is not None or lic_col is not None:
            table["class"] = table.get("class", []) + ["filterable"]
        for tr in table.select("tbody tr"):
            tds = tr.find_all("td")
            if url_col is not None and url_col < len(tds):
                linkify_cell(soup, tds[url_col])
            n += 1
            rid = f"{sub_id}--{n}"
            tr["id"] = rid
            so, lic = [], []
            if so_col is not None and so_col < len(tds):
                cell = plain(tds[so_col].get_text())
                so = [k for k, rx in SO_RE.items() if re.search(rx, cell)]
                tr["data-so"] = " ".join(so)
            if lic_col is not None and lic_col < len(tds):
                cell = plain(tds[lic_col].get_text())
                lic = [k for k, rx in LIC_RE.items() if re.search(rx, cell)]
                tr["data-lic"] = " ".join(lic)
            cells = [td.get_text(" ", strip=True) for td in tds]
            label = cells[0] if cells else ""
            detail = " · ".join(
                f"{head_txt[i]}: {c}" if i < len(head_txt) and i > 0 else c
                for i, c in enumerate(cells[1:], start=1)
                if c
            )
            item = {"id": rid, "l": label, "d": detail[:400], "k": "row"}
            if so_col is not None:
                item["so"] = so
            if lic_col is not None:
                item["lic"] = lic
            items.append(item)
        wrap = soup.new_tag("div", attrs={"class": "table-wrap"})
        table.wrap(wrap)
    for el in soup.find_all(["li", "p"]):
        if el.find_parent("table") or el.find_parent("li") and el.name == "p":
            continue
        txt = el.get_text(" ", strip=True)
        if len(txt) < 12:
            continue
        n += 1
        rid = f"{sub_id}--{n}"
        el["id"] = rid
        label = txt.split(":")[0][:80] if ":" in txt[:80] else txt[:80]
        items.append({"id": rid, "l": label, "d": txt[:400], "k": "txt"})
    for pre in soup.find_all("pre"):
        n += 1
        rid = f"{sub_id}--{n}"
        pre["id"] = rid
        items.append({"id": rid, "l": "Código / ejemplo", "d": pre.get_text()[:300], "k": "code"})
    return str(soup), items


def main():
    md = SRC.read_text(encoding="utf-8")
    # Cortar en áreas (## N.)
    parts = re.split(r"^## (\d+)\. (.+)$", md, flags=re.M)
    head = parts[0]
    areas = []
    for i in range(1, len(parts), 3):
        num = int(parts[i])
        title_full = parts[i + 1].strip()
        body = parts[i + 2].strip()
        body = re.sub(r"\n-{3,}\s*$", "", body).strip()
        aid, short, nice = AREAS.get(num, (slug(title_full), title_full, title_full))
        title_full = nice
        chunks = re.split(r"^### (.+)$", body, flags=re.M)
        subs = []
        intro = chunks[0].strip()
        if intro and intro != "---":
            chunks = ["", "Introducción", intro] + chunks[1:]
        for j in range(1, len(chunks), 2):
            st = chunks[j].strip()
            is_new = "(NUEVO" in st.upper()
            st = re.sub(r"\s*\((NUEVO[^)]*|movido[^)]*|orientativo[^)]*)\)", "", st, flags=re.I).strip()
            sbody = chunks[j + 1].strip()
            sbody = re.sub(r"(\n|^)-{3,}\s*$", "", sbody).strip()
            sid = f"{aid}-{slug(st)}"
            html, items = enrich(md_to_html(sbody), sid, aid, st)
            subs.append({"id": sid, "t": st, "type": sub_type(st), "new": is_new, "html": html, "items": items})
        areas.append({"n": num, "id": aid, "short": short, "title": title_full, "subs": subs})

    # Cabecera del documento (título y versión)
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

    # Service worker con lista de recursos y hash de versión
    assets = ["./", "index.html", "styles.css", "app.js", "calculators.js", "pinouts.js",
              "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg",
              "data/meta.js"] + files
    h = hashlib.sha1()
    for f in assets:
        p = ROOT / f
        if p.is_file():
            h.update(p.read_bytes())
    tpl = (ROOT / "tools" / "sw.template.js").read_text(encoding="utf-8")
    sw = tpl.replace("__VERSION__", h.hexdigest()[:10]).replace("__ASSETS__", json.dumps(assets, indent=2))
    (ROOT / "sw.js").write_text(sw, encoding="utf-8")

    n_items = sum(len(s["items"]) for a in areas for s in a["subs"])
    print(f"{len(areas)} áreas · {sum(len(a['subs']) for a in areas)} subsecciones · {n_items} ítems indexados")


if __name__ == "__main__":
    main()
