# Enciclopedia Técnica Personal

Guía de consulta técnica personal: audio, acústica, video y pantallas LED, iluminación y energía, electrónica, CAD y fabricación, programación y redes, más páginas de consulta rápida con fórmulas por materia, normativas y formatos de archivo. Sitio estático para GitHub Pages, sin dependencias externas, instalable como app (PWA) y utilizable sin internet.

## Cómo editar el contenido

1. Edita **`content/enciclopedia.md`** (única fuente de contenido).
   - `## N. Título` = área · `### N.N Título` = sección · tablas Markdown normales.
   - Justo debajo de `### N.N Título` puede ir `<!-- desc: Una frase. -->`: es la descripción que aparece en el índice del área.
   - `#### N.N.N Título` = apartado; en secciones con 3 o más apartados se muestran como bloques desplegables (el primero abierto, salvo en glosarios).
   - Glosarios con listas de definición (término, significado y uso); cada término queda indexado en la búsqueda:
     ```
     Compresor
     :   Qué es y cómo funciona.
     :   **Uso:** para qué sirve en la práctica.
     ```
   - Las tablas con columnas **SO** y **Licencia** se vuelven filtrables automáticamente.
   - Tablas de 6+ columnas con texto largo: las columnas a partir de la 5.ª se pliegan en una fila que se abre al tocarla.
   - Fórmulas en LaTeX: `\(x^2\)` en línea y `$$...$$` en bloque (se renderizan con KaTeX al construir; no hay JS de fórmulas en el navegador). Un `\quad` o `\qquad` de primer nivel separa ecuaciones que se acomodan solas en pantallas angostas.
   - Tarjeta de fórmula:
     ```
     ::: formula Ley de masa
     $$TL\approx20\log_{10}(mf)-47$$
     - \(m\): masa superficial [kg/m²]
     :::
     ```
   - Ficha de norma o formato (claves: `titulo`, `organismo`, `ext`, `tipo`, `resumen`, `specs`, `estado`; lo que va después de `---` queda en «Descripción completa»):
     ```
     ::: ficha ISO 3382-1
     titulo: Parámetros acústicos de salas de espectáculos
     organismo: ISO
     resumen: Cómo medir T20/T30, EDT, C80…
     specs: Clave=valor; Otra clave=valor
     ---
     Detalle en Markdown.
     :::
     ```
2. Regenera los datos (requiere Python 3 y Node):
   ```bash
   pip install markdown beautifulsoup4
   (cd tools && npm install)      # una sola vez: instala KaTeX
   python3 tools/build.py
   ```
3. Sube los cambios (`git add . && git commit -m "docs: ..." && git push`). GitHub Pages se actualiza en 1–2 minutos.

## Estructura

```
index.html            interfaz
styles.css            diseño: tema claro (por defecto) y oscuro, un color por área
app.js                rutas, búsqueda, filtros
calculators.js        calculadoras (agregar objetos al arreglo CALCS)
pinouts.js            diagramas SVG de conectores
data/                 generado por tools/build.py (no editar a mano)
content/enciclopedia.md   fuente
tools/build.py        conversor Markdown → datos
tools/katex-render.js render de fórmulas (lo llama build.py)
katex/                hoja de estilos y fuentes de KaTeX (locales, funcionan sin internet)
sw.js                 caché offline (generado)
```

## Probar localmente

```bash
python3 -m http.server 8000   # y abrir http://localhost:8000
```

## Rutas

`#/` inicio · `#/a/<área>` índice de un área · `#/s/<sección>` lectura · `#/i/<entrada>` abre y resalta una fila · `#/q/<texto>` búsqueda · `#/a/formulas`, `#/a/normas`, `#/a/formatos` consulta rápida · `#/calc/<id>` calculadora · `#/pin/<n>` pinout.

La búsqueda prioriza títulos y siglas (ver `CANON` y `SYN` en `app.js` para añadir sinónimos o entradas principales).

## Atajos

`/` buscar · `Enter` abrir el primer resultado · `Esc` limpiar.
