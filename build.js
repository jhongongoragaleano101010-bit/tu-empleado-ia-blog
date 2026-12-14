// Genera el sitio estático en dist/ a partir de los artículos en posts/.
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const SITE_NAME = "Tu Empleado IA";
const SITE_URL = cfg.siteUrl.replace(/\/$/, "");
const WHATSAPP = (cfg.whatsappNumber || "").replace(/\D/g, "");
const ADSENSE = cfg.adsenseClient || "";
const STATS = cfg.statsUrl || "";
const POSTS_DIR = path.join(__dirname, "posts");
const OUT = path.join(__dirname, "dist");
const TODAY = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10); // America/Bogota

const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const u = p => SITE_URL + p;
const waLink = (txt = "Hola, quiero el PDF Tu Empleado IA con 100 prompts") => `https://wa.me/57${WHATSAPP}?text=${encodeURIComponent(txt)}`;

function parse(file) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  if (m) for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  meta.slug = meta.slug || file.replace(/\.md$/, "");
  meta.body = m ? m[2] : raw;
  return meta;
}

const posts = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith(".md")).map(parse)
  .filter(p => !p.date || p.date <= TODAY)
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

// p: artículo actual. Si trae "producto" en el frontmatter, el CTA vende esa guía.
function cta(p) {
  if (!WHATSAPP) return "";
  if (p && p.producto) {
    const precio = p.precio || "";
    return `<aside class="cta"><p class="cta-k">Guía en PDF</p>
<h3>${esc(p.producto)}</h3>
<p>${esc(p.producto_resumen || "Todo lo que necesitas, paso a paso, listo para aplicar hoy.")}</p>
<a class="btn" data-p="${esc(p.producto)}" href="${waLink(`Hola, quiero la guía ${p.producto}`)}" rel="nofollow">Quiero la guía${precio ? ` por ${esc(precio)}` : ""} →</a></aside>`;
  }
  return `<aside class="cta"><p class="cta-k">Para dueños de negocio</p>
<h3>100 prompts listos para vender más con ChatGPT</h3>
<p>Ventas por WhatsApp, redes sociales, anuncios, atención al cliente y más. Copia, pega y listo.</p>
<a class="btn" href="${waLink()}" rel="nofollow">Quiero el PDF por $19.900 →</a></aside>`;
}

function layout({ title, description, canonical, body, schema, type = "website" }) {
  return `<!DOCTYPE html><html lang="es-CO"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${u(canonical)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${u(canonical)}"><meta property="og:type" content="${type}"><meta property="og:locale" content="es_CO">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
${ADSENSE ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ADSENSE)}" crossorigin="anonymous"></script>` : ""}
<link rel="stylesheet" href="${u("/style.css")}">
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="${u("/")}"><span>IA</span> Tu Empleado IA</a>${WHATSAPP ? `<a class="hbtn" href="${waLink()}" rel="nofollow">Obtener los 100 prompts</a>` : ""}</div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap">© ${TODAY.slice(0, 4)} ${SITE_NAME} · Inteligencia artificial práctica para negocios en Colombia</div></footer>
${WHATSAPP ? `<a class="float" href="${waLink()}" rel="nofollow" aria-label="WhatsApp">WhatsApp</a>` : ""}
${STATS ? `<script>(function(){try{var u=${JSON.stringify("__U__")},b=${JSON.stringify(new URL(SITE_URL).pathname.replace(/\/$/, ""))};
var v;try{v=localStorage.getItem("tvid");if(!v){v=Math.random().toString(36).slice(2,12);localStorage.setItem("tvid",v)}}catch(e){v=""}
var r=location.pathname.indexOf(b)===0?location.pathname.slice(b.length)||"/":location.pathname;
function s(o){o.r=r;o.v=v;o.ref=document.referrer||"";var d=JSON.stringify(o);if(navigator.sendBeacon){navigator.sendBeacon(u,d)}else{fetch(u,{method:"POST",body:d,keepalive:true})}}
s({t:"vista"});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)s({t:"clic_whatsapp",p:a.getAttribute("data-p")||""})});}catch(e){}})();</script>`.replace("__U__", STATS) : ""}
</body></html>`;
}

function nthIndex(str, sub, n) {
  let i = -1;
  while (n-- > 0) { i = str.indexOf(sub, i + 1); if (i < 0) return -1; }
  return i;
}

function write(rel, content) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of fs.readdirSync(path.join(__dirname, "public"))) fs.copyFileSync(path.join(__dirname, "public", f), path.join(OUT, f));
write(".nojekyll", "");

// Inicio
const cards = posts.map(p => `<a class="card" href="${u(`/blog/${p.slug}/`)}">
<span class="date">${esc(p.date)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Leer artículo →</span></a>`).join("");
write("index.html", layout({
  title: "Tu Empleado IA | Prompts e inteligencia artificial para negocios",
  description: "Prompts listos para copiar y guías prácticas para usar ChatGPT y la inteligencia artificial en tu negocio: vender más, publicar en redes y atender clientes.",
  canonical: "/",
  body: `<section class="hero"><h1>Pon la inteligencia artificial a trabajar en tu negocio</h1>
<p>Prompts listos para copiar y guías paso a paso para vender más con ChatGPT, sin saber de tecnología.</p></section>
<section class="grid">${cards || "<p>Pronto nuevos artículos.</p>"}</section>${cta()}`
}));

// Artículos
for (const p of posts) {
  let html = marked.parse(p.body);
  const h2 = (html.match(/<h2/g) || []).length;
  if (h2 >= 3) {
    const idx = nthIndex(html, "<h2", Math.ceil(h2 / 2) + 1);
    if (idx > 0) html = html.slice(0, idx) + cta(p) + html.slice(idx);
  }
  const related = posts.filter(x => x.slug !== p.slug).slice(0, 3)
    .map(x => `<li><a href="${u(`/blog/${x.slug}/`)}">${esc(x.title)}</a></li>`).join("");
  write(`blog/${p.slug}/index.html`, layout({
    title: `${p.title} | ${SITE_NAME}`,
    description: p.description,
    canonical: `/blog/${p.slug}/`,
    type: "article",
    schema: { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
      datePublished: p.date, inLanguage: "es-CO", author: { "@type": "Organization", name: SITE_NAME },
      mainEntityOfPage: u(`/blog/${p.slug}/`) },
    body: `<article class="post"><p class="date">${esc(p.date)}</p><h1>${esc(p.title)}</h1>${html}</article>${cta(p)}
${related ? `<section class="related"><h3>Sigue leyendo</h3><ul>${related}</ul></section>` : ""}`
  }));
}

// 404, sitemap, robots, ads.txt
write("404.html", layout({ title: "Página no encontrada", description: "", canonical: "/404.html",
  body: `<section class="hero"><h1>Esta página no existe</h1><p><a href="${u("/")}">Volver al inicio</a></p></section>` }));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
  [`<url><loc>${u("/")}</loc></url>`].concat(posts.map(p =>
    `<url><loc>${u(`/blog/${p.slug}/`)}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ""}</url>`)).join("") + `</urlset>`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${u("/sitemap.xml")}\n`);
if (cfg.adsTxt) write("ads.txt", cfg.adsTxt + "\n");

console.log(`Sitio generado: ${posts.length} artículos`);
