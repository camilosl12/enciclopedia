// Lee [{tex, display}] por stdin y devuelve [{html, error}] usando KaTeX (render en build, sin JS en el navegador).
const katex = require("katex");
let input = "";
process.stdin.on("data", (d) => (input += d));
process.stdin.on("end", () => {
  const items = JSON.parse(input);
  const out = items.map(({ tex, display }) => {
    const opts = { displayMode: !!display, output: "html", strict: false, trust: false };
    try {
      return { html: katex.renderToString(tex, { ...opts, throwOnError: true }), error: null };
    } catch (e) {
      return { html: katex.renderToString(tex, { ...opts, throwOnError: false }), error: String(e.message || e) };
    }
  });
  process.stdout.write(JSON.stringify(out));
});
