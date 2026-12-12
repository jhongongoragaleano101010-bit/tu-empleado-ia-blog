const http = require("http");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const PORT = process.env.PORT || 3000;
const SITE_NAME = "Tu Empleado IA";
const SITE_URL = (process.env.SITE_URL || "").replace(/\/$/, "");
const WHATSAPP = (process.env.WHATSAPP_NUMBER || "").replace(/\D/g, "");
const ADSENSE = process.env.ADSENSE_CLIENT || "";
const POSTS_DIR = path.join(__dirname, "posts");

function parse(file) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
  }
  meta.slug = meta.slug || file.replace(/\.md$/, "");
  meta.body = m ? m[2] : raw;
  return meta;
}

function posts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter(f => f.endsWith(".md")).map(parse)
    .filter(p => !p.date || p.date <= new Date().toISOString().slice(0, 10))
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const base = req => SITE_URL || `https://${req.headers.host}`;
const waLink = () => `https://wa.me/57${WHATSAPP}?text=${encodeURIComponent("Hola, quiero el PDF Tu Empleado IA con 100 prompts")}`;

function cta() {
  if (!WHATSAPP) return "";
  return `<aside class="cta">
  <p class="cta-k">Para dueños de negocio</p>
  <h3>100 prompts listos para vender más con ChatGPT</h3>
  <p>Ventas por WhatsApp, redes sociales, anuncios, atención al cliente y más. Copia, pega y listo.</p>
  <a class="btn" href="${waLink()}" rel="nofollow">Quiero el PDF por $19.900 →</a>
</aside>`;
}

function layout(req, { title, description, canonical, body, schema }) {
  const url = base(req) + canonical;
  return `<!DOCTYPE html><html lang="es-CO"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:type" content="article"><meta property="og:locale" content="es_CO">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
${ADSENSE ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ADSENSE)}" crossorigin="anonymous"></script>` : ""}
<link rel="stylesheet" href="/style.css">
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="/"><span>IA</span> Tu Empleado IA</a>${WHATSAPP ? `<a class="hbtn" href="${waLink()}" rel="nofollow">Obtener los 100 prompts</a>` : ""}</div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap">© ${new Date().getFullYear()} ${SITE_NAME} · Inteligencia artificial práctica para negocios en Colombia</div></footer>
${WHATSAPP ? `<a class="float" href="${waLink()}" rel="nofollow" aria-label="WhatsApp">WhatsApp</a>` : ""}
</body></html>`;
}

function home(req) {
  const list = posts().map(p => `<a class="card" href="/blog/${p.slug}">
  <span class="date">${esc(p.date)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Leer artículo →</span></a>`).join("");
  return layout(req, {
    title: "Tu Empleado IA | Prompts e inteligencia artificial para negocios",
    description: "Prompts listos para copiar y guías prácticas para usar ChatGPT y la inteligencia artificial en tu negocio: vender más, publicar en redes y atender clientes.",
    canonical: "/",
    body: `<section class="hero"><h1>Pon la inteligencia artificial a trabajar en tu negocio</h1>
<p>Prompts listos para copiar y guías paso a paso para vender más con ChatGPT, sin saber de tecnología.</p></section>
<section class="grid">${list || "<p>Pronto nuevos artículos.</p>"}</section>${cta()}`
  });
}

function article(req, p) {
  const html = marked.parse(p.body);
  const h2count = (html.match(/<h2/g) || []).length;
  let bodyHtml = html;
  if (h2count >= 3) {
    const idx = nthIndex(html, "<h2", Math.ceil(h2count / 2) + 1);
    if (idx > 0) bodyHtml = html.slice(0, idx) + cta() + html.slice(idx);
  }
  const related = posts().filter(x => x.slug !== p.slug).slice(0, 3)
    .map(x => `<li><a href="/blog/${x.slug}">${esc(x.title)}</a></li>`).join("");
  return layout(req, {
    title: `${p.title} | ${SITE_NAME}`,
    description: p.description,
    canonical: `/blog/${p.slug}`,
    schema: { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
      datePublished: p.date, inLanguage: "es-CO", author: { "@type": "Organization", name: SITE_NAME },
      mainEntityOfPage: base(req) + `/blog/${p.slug}` },
    body: `<article class="post"><p class="date">${esc(p.date)}</p><h1>${esc(p.title)}</h1>${bodyHtml}</article>${cta()}
${related ? `<section class="related"><h3>Sigue leyendo</h3><ul>${related}</ul></section>` : ""}`
  });
}

function nthIndex(str, sub, n) {
  let i = -1;
  while (n-- > 0) { i = str.indexOf(sub, i + 1); if (i < 0) return -1; }
  return i;
}

function sitemap(req) {
  const b = base(req);
  const urls = [`<url><loc>${b}/</loc></url>`].concat(posts().map(p =>
    `<url><loc>${b}/blog/${p.slug}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ""}</url>`));
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  const send = (code, type, body) => { res.writeHead(code, { "Content-Type": type, "Cache-Control": "public, max-age=300" }); res.end(body); };
  try {
    if (url === "/") return send(200, "text/html; charset=utf-8", home(req));
    if (url === "/style.css") return send(200, "text/css", fs.readFileSync(path.join(__dirname, "public", "style.css")));
    if (url === "/robots.txt") return send(200, "text/plain", `User-agent: *\nAllow: /\nSitemap: ${base(req)}/sitemap.xml\n`);
    if (url === "/sitemap.xml") return send(200, "application/xml", sitemap(req));
    if (url === "/ads.txt" && process.env.ADS_TXT) return send(200, "text/plain", process.env.ADS_TXT);
    const m = url.match(/^\/blog\/([a-z0-9-]+)\/?$/);
    if (m) {
      const p = posts().find(x => x.slug === m[1]);
      if (p) return send(200, "text/html; charset=utf-8", article(req, p));
    }
    send(404, "text/html; charset=utf-8", layout(req, { title: "Página no encontrada", description: "", canonical: url,
      body: `<section class="hero"><h1>Esta página no existe</h1><p><a href="/">Volver al inicio</a></p></section>` }));
  } catch (e) {
    console.error(e);
    send(500, "text/plain", "Error");
  }
}).listen(PORT, () => console.log("Blog en puerto " + PORT));
