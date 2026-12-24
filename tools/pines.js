// Crea la imagen vertical (1000x1500) de cada artículo para Pinterest y los canales RSS que Pinterest lee solo.
// Si algo falla aquí, el blog se publica igual.
const fs = require("fs"), path = require("path");
const { imageSize } = require("image-size");
const COLORES = [["#0f172a", "#f97316"], ["#9f1239", "#fde047"], ["#115e59", "#fbbf24"], ["#4c1d95", "#fb923c"], ["#1e40af", "#facc15"]];
const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const limpio = s => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();
const ancho = (t, tam, negrita) => [...t].reduce((a, c) => a + (/[mwMW@%]/.test(c) ? .95 : /[A-ZÁÉÍÓÚÑ0-9¿?]/.test(c) ? .72 : /[iíljtfr.,:;'()¡! ]/.test(c) ? .38 : .64), 0) * tam * (negrita ? 1 : .94);
function lineas(t, max, tam, negrita) {
  const r = [""];
  for (const w of t.split(/\s+/)) { const c = (r[r.length - 1] + " " + w).trim(); if (ancho(c, tam, negrita) > max && r[r.length - 1]) r.push(w); else r[r.length - 1] = c; }
  return r;
}
function svg(p, i, PUBLIC) {
  const [fondo, acento] = COLORES[i % COLORES.length];
  let tam = 84, L = lineas((p.pin_titulo || p.title), 860, 84, 1);
  if (L.length > 4) { tam = 72; L = lineas((p.pin_titulo || p.title), 860, 72, 1); }
  if (L.length > 5) { tam = 60; L = lineas((p.pin_titulo || p.title), 860, 60, 1); }
  const alto = tam * 1.18, y0 = 120 + tam * 0.8;
  let s = L.map((l, k) => `<text x="70" y="${y0 + k * alto}" font-size="${tam}" font-weight="700" fill="#fff">${x(l)}</text>`).join("");
  const top = y0 + (L.length - 1) * alto + 60, fin = 1360, caja = (X, Y, W, H) => `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="24" fill="#fff"/>`;
  const img = (f, X, Y, W, H) => {
    const b = fs.readFileSync(f), d = imageSize(b), k = Math.min(W / d.width, H / d.height), w = d.width * k, h = d.height * k;
    return { h, w, t: `<image x="${X + (W - w) / 2}" y="${Y}" width="${w}" height="${h}" href="data:image/${d.type === "jpg" ? "jpeg" : "png"};base64,${b.toString("base64")}"/>` };
  };
  const enTexto = [...p.body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map(m => path.join(PUBLIC, m[1].replace(/^.*?\/tu-empleado-ia-blog/, ""))).filter(f => fs.existsSync(f));
  const ancha = enTexto.find(f => { const d = imageSize(fs.readFileSync(f)); return d.width > d.height; });
  const gratis = enTexto.find(f => /gratis|imprimir/.test(f) && f.endsWith(".png"));
  if (ancha) {
    const a = img(ancha, 90, top + 20, 820, 600);
    s += caja(70, top, 860, a.h + 40) + a.t;
    const y2 = top + a.h + 70, H = fin - y2;
    if (gratis && H > 260) {
      const g = img(gratis, 90, y2 + 20, 420, H - 40);
      s += caja(70 + (460 - g.w - 40) / 2, y2, g.w + 40, g.h + 40) + g.t;
      (/colorear/.test(gratis) ? ["Una gratis", "para imprimir", "y colorear"] : ["Lista gratis", "para imprimir"]).forEach((l, k) => { s += `<text x="545" y="${y2 + H / 2 - 40 + k * 62}" font-size="50" font-weight="700" fill="${k ? "#fff" : acento}">${l}</text>`; });
    }
  } else {
    const h2 = [...p.body.matchAll(/^## (.+)$/gm)].map(m => limpio(m[1]).replace(/:.*$/, "")).filter(t => !/preguntas frecuentes|^cierre|^primero$|^para hoy|^empieza (hoy|esta)|^tu tarea/i.test(t) && t.length > 6);
    let y = top + 85, t = "";
    for (const h of h2) {
      const l = lineas(h, 680, 40); if (y + l.length * 50 > fin - 25) break;
      t += `<circle cx="125" cy="${y - 13}" r="13" fill="${acento}"/>` + l.map((q, k) => `<text x="165" y="${y + k * 50}" font-size="40" font-weight="500" fill="#0f172a">${x(q)}</text>`).join("");
      y += l.length * 50 + 38;
    }
    s += caja(70, top, 860, y - top - 25) + t;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" font-family="Poppins"><rect width="1000" height="1500" fill="${fondo}"/><rect x="70" y="80" width="120" height="12" rx="6" fill="${acento}"/>${s}<rect y="1400" width="1000" height="100" fill="${acento}"/><text x="500" y="1464" font-size="40" font-weight="700" fill="#0f172a" text-anchor="middle">Míralo completo en Tu Empleado IA</text></svg>`;
}
module.exports = function ({ posts, temporada, OUT, PUBLIC, u, TODAY }) {
  const { Resvg } = require("@resvg/resvg-js");
  const font = { loadSystemFonts: false, defaultFontFamily: "Poppins", fontFiles: ["Bold", "Medium"].map(f => path.join(__dirname, "fonts", `Poppins-${f}.ttf`)) };
  fs.mkdirSync(path.join(OUT, "pines"), { recursive: true });
  const mmdd = TODAY.slice(5), navidad = mmdd >= "10-15" && mmdd <= "12-20"; // lo navideño solo se manda en temporada
  const orden = [...posts].sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.slug.localeCompare(b.slug));
  const items = { "regreso-a-clases": [], negocios: [] };
  orden.forEach(p => {
    try {
      const c = [...p.slug].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7); // color fijo por artículo
      const png = new Resvg(svg(p, c, PUBLIC), { font }).render().asPng();
      fs.writeFileSync(path.join(OUT, "pines", `${p.slug}.png`), png);
      if (/navidad|bunuelos/.test(p.slug) && !navidad) return;
      const l = u(`/blog/${p.slug}/`), im = u(`/pines/${p.slug}.png`);
      items[temporada.includes(p.slug) || /cuaderno|portadas|utiles|colegio|escolar/.test(p.slug) ? "regreso-a-clases" : "negocios"].push(
        `<item><title>${x(p.pin_titulo || p.title)}</title><link>${l}</link><guid isPermaLink="true">${l}</guid><description>${x(p.pin_descripcion || p.description)}</description><pubDate>${new Date((p.date || TODAY) + "T12:00:00-05:00").toUTCString()}</pubDate><enclosure url="${im}" length="${png.length}" type="image/png"/><media:content url="${im}" medium="image" type="image/png" width="1000" height="1500"/></item>`);
    } catch (e) { console.log("Pin sin crear:", p.slug, e.message); }
  });
  for (const [n, t] of [["regreso-a-clases", "Portadas y cuadernos para el colegio"], ["negocios", "Ideas para emprender y vender en Colombia"]])
    fs.writeFileSync(path.join(OUT, `pinterest-${n}.xml`), `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${t}</title><link>${u("/")}</link><description>${t} | Tu Empleado IA</description><language>es-co</language><atom:link href="${u(`/pinterest-${n}.xml`)}" rel="self" type="application/rss+xml"/>${items[n].reverse().join("")}</channel></rss>`);
  console.log(`Pinterest: ${items["regreso-a-clases"].length} de colegio, ${items.negocios.length} de negocios`);
};
