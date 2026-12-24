// Genera el sitio estático en dist/ a partir de los artículos en posts/.
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");
const { imageSize } = require("image-size");

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const SITE_NAME = "Tu Empleado IA";
const SITE_URL = cfg.siteUrl.replace(/\/$/, "");
const WHATSAPP = (cfg.whatsappNumber || "").replace(/\D/g, "");
const ADSENSE = cfg.adsenseClient || "";
const STATS = cfg.statsUrl || "";
const POSTS_DIR = path.join(__dirname, "posts");
const PUBLIC = path.join(__dirname, "public");
const OUT = path.join(__dirname, "dist");
const TODAY = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10); // America/Bogota

const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const u = p => SITE_URL + p;
const waLink = (txt = "Hola, quiero el PDF Tu Empleado IA con 100 prompts") => `https://wa.me/57${WHATSAPP}?text=${encodeURIComponent(txt)}`;
const precioNum = s => Number(String(s || "").replace(/\D/g, "")) || 0;
const TRUST = "Pagas por Nequi · Te llega al instante por WhatsApp · Sin registrarte";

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
  meta.kw = String(meta.keywords || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  // portada de la guía (opcional): public/portadas/<slug>.png
  meta.portada = meta.producto && fs.existsSync(path.join(PUBLIC, "portadas", `${meta.slug}.png`)) ? `/portadas/${meta.slug}.png` : "";
  return meta;
}

const posts = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith(".md")).map(parse)
  .filter(p => !p.date || p.date <= TODAY)
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const guias = posts.filter(p => p.producto);
// "oferta: <slug>" en un artículo sin producto muestra el botón de esa guía (sin repetirla en /guias/).
const ofertaDe = p => p && !p.producto && p.oferta ? guias.find(g => g.slug === p.oferta) : null;

// Imágenes de los artículos: medidas (evita saltos), carga diferida desde la segunda.
function medidas(src) {
  try { const r = imageSize(fs.readFileSync(path.join(PUBLIC, src.replace(/^.*?\/tu-empleado-ia-blog/, "")))); return ` width="${r.width}" height="${r.height}"`; } catch (e) { return ""; }
}
function imagenes(html) {
  let n = 0;
  return html.replace(/<img src="([^"]+)"/g, (m, src) => `<img src="${src}"${medidas(src)}${n++ ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}`);
}

// ---------- CTA ----------
function cta(p) {
  if (!WHATSAPP) return "";
  if (p && p.producto) {
    const precio = p.precio || "";
    return `<aside class="cta${p.portada ? " con-img" : ""}">${p.portada ? `<img src="${u(p.portada)}" alt="Portada de la guía ${esc(p.producto)}" width="180" height="254" loading="lazy">` : ""}<div>
<p class="cta-k">Guía en PDF</p>
<h3>${esc(p.producto)}</h3>
<p>${esc(p.producto_resumen || "Todo lo que necesitas, paso a paso, listo para aplicar hoy.")}</p>
<a class="btn" data-p="${esc(p.producto)}" href="${waLink(`Hola, quiero la guía ${p.producto}`)}" rel="nofollow">Quiero la guía${precio ? ` por ${esc(precio)}` : ""} →</a>
<p class="trust">${TRUST}</p></div></aside>`;
  }
  return `<aside class="cta"><div><p class="cta-k">Para dueños de negocio</p>
<h3>100 prompts listos para vender más con ChatGPT</h3>
<p>Ventas por WhatsApp, redes sociales, anuncios, atención al cliente y más. Copia, pega y listo.</p>
<a class="btn" href="${waLink()}" rel="nofollow">Quiero el PDF por $19.900 →</a>
<p class="trust">${TRUST}</p></div></aside>`;
}

// Aviso corto arriba del artículo (solo artículos de guía)
function ctaMini(p) {
  if (!WHATSAPP || !p.producto) return "";
  return `<p class="mini">📘 ¿Lo quieres todo listo? La guía <b>${esc(p.producto)}</b>${p.precio ? ` (${esc(p.precio)})` : ""}. <a data-p="${esc(p.producto)}" href="${waLink(`Hola, quiero la guía ${p.producto}`)}" rel="nofollow">Pídela por WhatsApp →</a></p>`;
}

// Barra fija abajo en celular (solo artículos de guía)
function barra(p) {
  if (!WHATSAPP || !p.producto) return "";
  return `<div class="sticky"><span>${esc(p.producto)}${p.precio ? ` · <b>${esc(p.precio)}</b>` : ""}</span><a data-p="${esc(p.producto)}" href="${waLink(`Hola, quiero la guía ${p.producto}`)}" rel="nofollow">Pedir</a></div>`;
}

// ---------- Plantilla ----------
function layout({ title, description, canonical, body, schema, type = "website", image = "", extra = "" }) {
  const schemas = (Array.isArray(schema) ? schema : schema ? [schema] : []);
  return `<!DOCTYPE html><html lang="es-CO"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${u(canonical)}">
<meta property="og:site_name" content="${SITE_NAME}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${u(canonical)}"><meta property="og:type" content="${type}"><meta property="og:locale" content="es_CO">
${image ? `<meta property="og:image" content="${u(image)}"><meta name="twitter:card" content="summary_large_image">` : ""}
${schemas.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n")}
${cfg.pinterestVerify ? `<meta name="p:domain_verify" content="${esc(cfg.pinterestVerify)}">` : ""}
${ADSENSE ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ADSENSE)}" crossorigin="anonymous"></script>` : ""}
<link rel="stylesheet" href="${u("/style.css")}">
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="${u("/")}"><span>IA</span> Tu Empleado IA</a>
<nav><a href="${u("/guias/")}">Guías</a><a href="${u("/sobre/")}">Nosotros</a></nav></div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap">© ${TODAY.slice(0, 4)} ${SITE_NAME} · Guías prácticas para emprender y vender más en Colombia ·
<a href="${u("/guias/")}">Guías</a> · <a href="${u("/sobre/")}">Nosotros</a> · <a href="${u("/privacidad/")}">Privacidad</a></div></footer>
${extra || (WHATSAPP ? `<a class="float" href="${waLink()}" rel="nofollow" aria-label="WhatsApp">WhatsApp</a>` : "")}
${STATS ? `<script>(function(){try{var u=${JSON.stringify("__U__")},b=${JSON.stringify(new URL(SITE_URL).pathname.replace(/\/$/, ""))};
var v;try{v=localStorage.getItem("tvid");if(!v){v=Math.random().toString(36).slice(2,12);localStorage.setItem("tvid",v)}}catch(e){v=""}
var r=location.pathname.indexOf(b)===0?location.pathname.slice(b.length)||"/":location.pathname;
function s(o){o.r=r;o.v=v;o.ref=document.referrer||"";var d=JSON.stringify(o);if(navigator.sendBeacon){navigator.sendBeacon(u,d)}else{fetch(u,{method:"POST",body:d,keepalive:true})}}
s({t:"vista"});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)s({t:"clic_whatsapp",p:a.getAttribute("data-p")||""})});}catch(e){}})();</script>`.replace("__U__", STATS) : ""}
</body></html>`;
}

const ORG = { "@type": "Organization", name: SITE_NAME, url: u("/") };
const crumbs = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: u(p) })) });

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

// Relacionados: más palabras clave en común; las guías suman un poco.
function relacionados(p, n = 4) {
  return posts.filter(x => x.slug !== p.slug)
    .map(x => ({ x, s: x.kw.filter(k => p.kw.includes(k)).length * 3 + x.kw.filter(k => p.kw.some(q => q.split(" ").some(w => w.length > 4 && k.includes(w)))).length + (x.producto ? 0.5 : 0) }))
    .sort((a, b) => b.s - a.s || (b.x.date || "").localeCompare(a.x.date || "")).slice(0, n).map(o => o.x);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
fs.cpSync(PUBLIC, OUT, { recursive: true });
write(".nojekyll", "");

// ---------- Inicio ----------
const TEMPORADA = cfg.temporada || [];
const temporada = TEMPORADA.map(s => posts.find(p => p.slug === s)).filter(Boolean);
const card = p => `<a class="card" href="${u(`/blog/${p.slug}/`)}">${p.portada ? `<img src="${u(p.portada)}" alt="" width="90" height="127" loading="lazy">` : ""}<div>
<span class="date">${esc(p.date)}${p.producto ? ` · <b class="tag">Guía ${esc(p.precio || "")}</b>` : ""}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Leer artículo →</span></div></a>`;
write("index.html", layout({
  title: "Tu Empleado IA | Guías prácticas para emprender y vender más",
  description: "Guías paso a paso, plantillas y prompts de IA para emprender desde casa, vender más y ahorrar tiempo en tu negocio en Colombia.",
  canonical: "/",
  schema: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: u("/"), inLanguage: "es-CO", publisher: ORG },
    { "@context": "https://schema.org", ...ORG }],
  body: `<section class="hero"><h1>Guías prácticas para emprender y vender más</h1>
<p>Paso a paso, plantillas y prompts de inteligencia artificial para tu negocio en Colombia, sin saber de tecnología.</p></section>
${guias.length ? `<p class="seeall"><a href="${u("/guias/")}">Ver todas las guías en PDF →</a></p>` : ""}
${temporada.length ? `<section class="temporada"><h2>Regreso a clases 2027</h2><ul>${temporada.map(p => `<li><a href="${u(`/blog/${p.slug}/`)}">${esc(p.title)}</a></li>`).join("")}</ul></section>` : ""}
<section class="grid">${posts.map(card).join("") || "<p>Pronto nuevos artículos.</p>"}</section>${cta()}`
}));

// ---------- Catálogo de guías ----------
write("guias/index.html", layout({
  title: "Guías en PDF para emprender y vender más | Tu Empleado IA",
  description: "Todas nuestras guías en PDF: recetas para vender, plantillas, empleo, IA para negocios y más. Pagas por Nequi y te llegan al instante por WhatsApp.",
  canonical: "/guias/",
  schema: [crumbs([["Inicio", "/"], ["Guías", "/guias/"]]),
    { "@context": "https://schema.org", "@type": "ItemList", itemListElement: guias.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: u(`/blog/${p.slug}/`), name: p.producto })) }],
  body: `<section class="hero"><h1>Guías en PDF</h1><p>Cada guía trae pasos concretos, tablas y plantillas listas para usar. ${TRUST}.</p></section>
<section class="grid">${guias.map(p => `<div class="card guia">${p.portada ? `<img src="${u(p.portada)}" alt="Portada de ${esc(p.producto)}" width="90" height="127" loading="lazy">` : ""}<div>
<h2>${esc(p.producto)}</h2><p>${esc(p.producto_resumen || p.description)}</p>
<p><b>${esc(p.precio || "")}</b> · <a href="${u(`/blog/${p.slug}/`)}">Ver detalles</a></p>
${WHATSAPP ? `<a class="btn" data-p="${esc(p.producto)}" href="${waLink(`Hola, quiero la guía ${p.producto}`)}" rel="nofollow">Quiero esta guía →</a>` : ""}</div></div>`).join("") || "<p>Pronto nuevas guías.</p>"}</section>
<section class="grid"><div class="card"><div><h2>100 prompts para vender más con ChatGPT</h2><p>Ventas por WhatsApp, redes sociales, anuncios y atención al cliente.</p><p><b>$19.900</b></p>
${WHATSAPP ? `<a class="btn" href="${waLink()}" rel="nofollow">Quiero los 100 prompts →</a>` : ""}</div></div></section>`
}));

// ---------- Artículos ----------
for (const p of posts) {
  let html = imagenes(marked.parse(p.body));
  const of = ofertaDe(p);
  // aviso corto después del primer párrafo
  if (p.producto) { const i = html.indexOf("</p>"); if (i > 0) html = html.slice(0, i + 4) + ctaMini(p) + html.slice(i + 4); }
  const h2 = (html.match(/<h2/g) || []).length;
  if (h2 >= 3) {
    const idx = nthIndex(html, "<h2", Math.ceil(h2 / 2) + 1);
    if (idx > 0) html = html.slice(0, idx) + cta(of || p) + html.slice(idx);
  }
  const rel = relacionados(p).map(x => `<li><a href="${u(`/blog/${x.slug}/`)}">${esc(x.title)}</a>${x.producto ? " <small>(guía)</small>" : ""}</li>`).join("");
  const schema = [crumbs([["Inicio", "/"], [p.producto ? "Guías" : "Blog", p.producto ? "/guias/" : "/"], [p.title, `/blog/${p.slug}/`]]),
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
      datePublished: p.date, dateModified: p.updated || p.date, inLanguage: "es-CO", author: ORG, publisher: ORG,
      mainEntityOfPage: u(`/blog/${p.slug}/`), ...(p.portada || p.imagen ? { image: u(p.portada || p.imagen) } : {}) }];
  if (p.producto && precioNum(p.precio)) {
    schema.push({ "@context": "https://schema.org", "@type": "Product", name: p.producto, description: p.producto_resumen || p.description,
      ...(p.portada ? { image: u(p.portada) } : {}), brand: { "@type": "Brand", name: SITE_NAME },
      offers: { "@type": "Offer", price: precioNum(p.precio), priceCurrency: "COP", availability: "https://schema.org/InStock",
        url: u(`/blog/${p.slug}/`), seller: ORG } });
  }
  write(`blog/${p.slug}/index.html`, layout({
    title: p.title.length <= 43 ? `${p.title} | ${SITE_NAME}` : p.title,
    description: p.description,
    canonical: `/blog/${p.slug}/`,
    type: "article",
    image: p.portada || p.imagen || "/portadas/tu-empleado-ia.png",
    schema,
    extra: p.producto || of ? barra(of || p) : "",
    body: `<article class="post"><p class="date">${esc(p.date)}${p.updated ? ` · actualizado ${esc(p.updated)}` : ""}</p><h1>${esc(p.title)}</h1>${html}</article>${cta(of || p)}
${rel ? `<section class="related"><h3>Sigue leyendo</h3><ul>${rel}</ul></section>` : ""}`
  }));
}

// ---------- Páginas fijas ----------
write("sobre/index.html", layout({
  title: "Quiénes somos | Tu Empleado IA", description: "Tu Empleado IA crea guías prácticas para emprendedores y dueños de negocio en Colombia.",
  canonical: "/sobre/", schema: crumbs([["Inicio", "/"], ["Nosotros", "/sobre/"]]),
  body: `<article class="post"><h1>Quiénes somos</h1>
<p>Tu Empleado IA es un proyecto colombiano hecho por un emprendedor que trabaja todos los días con servicios digitales, anuncios, bots de WhatsApp y herramientas de inteligencia artificial.</p>
<p>Creamos guías prácticas para emprendedores y dueños de negocio en Colombia: cómo vender un producto, organizar tu negocio, conseguir trabajo o usar la IA para ahorrar tiempo. Usamos inteligencia artificial para investigar y redactar, y cada guía se arma con información consultada en fuentes actuales.</p>
<h2>Cómo comprar una guía</h2><p>Escoges la guía, nos escribes por WhatsApp, pagas por Nequi y te llega el PDF al instante por el mismo chat.</p>
<h2>Contacto</h2><p>${WHATSAPP ? `Escríbenos por <a href="${waLink("Hola, tengo una pregunta")}" rel="nofollow">WhatsApp</a>.` : ""}</p></article>`
}));
write("privacidad/index.html", layout({
  title: "Política de privacidad | Tu Empleado IA", description: "Cómo usa Tu Empleado IA los datos de quienes visitan el sitio.",
  canonical: "/privacidad/",
  body: `<article class="post"><h1>Política de privacidad</h1>
<p>Este sitio cuenta de forma anónima las visitas y los clics al botón de WhatsApp para saber qué contenido es útil. Para eso guarda en tu navegador un identificador al azar que no contiene tu nombre ni datos personales. No vendemos ni compartimos esa información.</p>
<p>Cuando nos escribes por WhatsApp, usamos tu número y lo que nos cuentes solo para atender tu compra. Puedes pedir que borremos tus datos escribiéndonos por el mismo chat.</p></article>`
}));

// 404, sitemap, robots, ads.txt
write("404.html", layout({ title: "Página no encontrada", description: "", canonical: "/404.html",
  body: `<section class="hero"><h1>Esta página no existe</h1><p><a href="${u("/")}">Volver al inicio</a></p></section>` }));
const urls = [["/", TODAY], ["/guias/", guias[0]?.date || TODAY], ["/sobre/", ""], ["/privacidad/", ""]]
  .concat(posts.map(p => [`/blog/${p.slug}/`, p.updated || p.date, [...p.body.matchAll(/!\[[^\]]*\]\((\/tu-empleado-ia-blog)?([^)]+)\)/g)].map(m => u(m[2]))]));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">` +
  urls.map(([l, d, im]) => `<url><loc>${u(l)}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}${(im || []).map(i => `<image:image><image:loc>${i}</image:loc></image:image>`).join("")}</url>`).join("") + `</urlset>`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${u("/sitemap.xml")}\n`);
if (cfg.adsTxt) write("ads.txt", cfg.adsTxt + "\n");

try { require("./tools/pines")({ posts, temporada: TEMPORADA, OUT, PUBLIC, u, TODAY }); } catch (e) { console.log("Pinterest omitido:", e.message); }

console.log(`Sitio generado: ${posts.length} artículos, ${guias.length} guías`);
