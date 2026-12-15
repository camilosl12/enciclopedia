# Enciclopedia Técnica Personal

Guía de consulta técnica: audio, acústica, video y pantallas LED, iluminación y energía, electrónica, CAD y fabricación, programación, redes y formatos. Sitio estático para GitHub Pages, sin dependencias externas, instalable como app (PWA) y utilizable sin internet.

## Cómo editar el contenido

1. Edita **`content/enciclopedia.md`** (única fuente de contenido).
   - `## N. Título` = área · `### N.N Título` = sección · tablas Markdown normales.
   - Las tablas con columnas **SO** y **Licencia** se vuelven filtrables automáticamente.
2. Regenera los datos:
   ```bash
   pip install markdown beautifulsoup4
   python3 tools/build.py
   ```
3. Sube los cambios (`git add . && git commit -m "docs: ..." && git push`). GitHub Pages se actualiza en 1–2 minutos.

## Estructura

```
index.html            interfaz
styles.css            tema claro/oscuro
app.js                rutas, búsqueda, filtros
calculators.js        calculadoras (agregar objetos al arreglo CALCS)
pinouts.js            diagramas SVG de conectores
data/                 generado por tools/build.py (no editar a mano)
content/enciclopedia.md   fuente
tools/build.py        conversor Markdown → datos
sw.js                 caché offline (generado)
```

## Probar localmente

```bash
python3 -m http.server 8000   # y abrir http://localhost:8000
```

## Rutas

`#/` inicio · `#/a/<área>` índice de un área · `#/s/<sección>` lectura · `#/i/<entrada>` abre y resalta una fila · `#/q/<texto>` búsqueda · `#/calc/<id>` calculadora · `#/pin/<n>` pinout.

La búsqueda prioriza títulos y siglas (ver `CANON` y `SYN` en `app.js` para añadir sinónimos o entradas principales).

## Atajos

`/` buscar · `Enter` abrir el primer resultado · `Esc` limpiar.
