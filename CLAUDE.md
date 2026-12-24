# Tu Empleado IA – blog SEO + guías PDF automáticas

Blog en español (Colombia) que atrae tráfico orgánico de Google y lo lleva al WhatsApp del bot de Jhon (310), donde se venden guías en PDF que se pagan por Nequi y se entregan con un link de Google Drive.

- `build.js` genera el sitio estático en `dist/`. GitHub Actions (`.github/workflows/deploy.yml`) lo publica en GitHub Pages con cada push a `main`. Sitio: https://jhongongoragaleano101010-bit.github.io/tu-empleado-ia-blog/
- Los artículos son archivos Markdown en `posts/`. Agregar un archivo = publicar un artículo.
- El WhatsApp, el CTA y AdSense salen de `config.json`. No escribas números ni IDs en el código ni en los artículos.
- `tools/generar_pdf.py` genera las guías PDF con el diseño de la marca a partir de un JSON (el formato está al inicio del archivo).
- `investigacion/tendencias.md`: registro diario de búsquedas con intención de compra.
- `investigacion/catalogo.json`: lista pública de guías ya creadas (sin links de Drive).
- **Este repositorio es PÚBLICO.** Nunca guardes aquí los PDF, el JSON de su contenido ni los links de Drive. Los PDF se generan en `/home/claude/pdfs/` (fuera del repositorio).

- **Estadísticas**: el servicio `sync-catalogo` de Railway también mide visitas y clics al WhatsApp del blog y cruza los chats y pedidos del bot por guía. La tarea programada recibe en su mensaje el link del JSON de estadísticas (con su clave); léelo con WebFetch pidiendo el JSON completo tal cual. **Nunca escribas esa clave ni ese link en el repositorio.**
- **Pinterest es automático**: `tools/pines.js` crea la imagen de cada artículo y los canales `pinterest-regreso-a-clases.xml` y `pinterest-negocios.xml`. No hay que hacer nada al publicar.
- `investigacion/aprendizajes.md`: lo que se va aprendiendo de qué funciona (temas, formatos, precios, títulos).

## REGLAS DE CALIDAD Y SEO (aplican a todo lo que se publica)

Google castiga los sitios que publican muchas páginas hechas con IA que no aportan nada nuevo ("scaled content abuse"). Este sitio sobrevive solo si cada página es más útil que lo que ya hay en Google. Antes de publicar, la página debe cumplir TODO esto; si no, no la publiques:

1. **Intención de búsqueda**: busca la palabra clave en la web y mira qué responden los primeros resultados. Tu página debe responder lo mismo pero mejor y más concreto para Colombia.
2. **Respuesta primero**: los 2–3 primeros renglones responden directo la pregunta del título. Nada de introducciones de relleno.
3. **Valor propio** (mínimo 2 de estos): tabla de costos o comparación calculada por ti con precios consultados hoy, plantilla o mensaje listo para copiar, lista de chequeo, ejemplo resuelto con números, errores comunes con su solución, prompts de IA probados para la tarea.
4. **Datos con fuente**: todo precio, cifra, requisito o fecha sale de una búsqueda de hoy. Si no hay fuente, no lo pongas o di "verifica en tu zona".
5. **Preguntas frecuentes**: termina con `## Preguntas frecuentes` y 3–5 preguntas reales que la gente hace sobre el tema (de "Otras preguntas de los usuarios" o búsquedas relacionadas), cada una con `### pregunta` y respuesta corta.
6. **Enlaces internos**: 2–3 enlaces a artículos o guías del sitio que de verdad se relacionen, con texto descriptivo (no "clic aquí"). Formato: `[texto](/tu-empleado-ia-blog/blog/<slug>/)`.
7. **Sin duplicados**: si ya hay un artículo con la misma intención, NO crees otro: mejora ese (agrega o corrige secciones y pon `updated: AAAA-MM-DD` en su frontmatter).
8. **Título y descripción**: el título promete exactamente lo que entrega, con la palabra clave al inicio y un gancho (número, año, "paso a paso", "con precios"). Sin mayúsculas sostenidas ni promesas exageradas.
9. **Naturalidad**: escribe como un colombiano que sabe del tema hablándole a un amigo. Sin repetir la palabra clave a la fuerza, sin frases de IA ("en el mundo actual", "sin lugar a dudas", "en conclusión").

---

Hay dos tareas programadas. Cada una dice al inicio cuál le toca.

---

## TAREA DIARIA: investigar tendencias + 1 artículo

### A. Investigar tendencias (siempre, antes del artículo)

1. Busca qué está buscando la gente en Colombia que **se pueda vender como guía PDF de $9.900 a $19.900**: Google Trends (geo=CO; "Tendencias actuales" y Explorar con consultas relacionadas y en aumento) y búsquedas web de preguntas reales ("cómo…", "plantilla…", "recetas para vender…", "requisitos para…", "ideas de negocio…").
2. **Sí sirve** (intención de compra, problema concreto, dinero, trabajo o tiempo en juego): recetas o productos para vender, emprendimientos desde casa, plantillas (Excel, cotizaciones, inventarios, contratos simples de servicios), conseguir trabajo, aprender una habilidad práctica (inglés básico para trabajo, Excel, Canva, IA), organizar finanzas personales básicas, preparar una temporada (Navidad, regreso a clases, Día de la Madre), manualidades para vender, cuidados del hogar o mascotas sin temas médicos.
3. **No sirve, descártalo**: noticias, famosos, fútbol y deportes, farándula, política, elecciones, lotería y apuestas, crimen, salud, medicamentos, dietas o bajar de peso, asesoría legal o tributaria (declaración de renta, demandas), inversiones o cripto, trámites cuyas reglas cambian seguido, y cualquier cosa que no se pueda enseñar con un PDF.
   **Solo Colombia**, en Google y en Pinterest: el pago es por Nequi, así que las búsquedas de otros países no cuentan.
   **Pinterest cuenta igual que Google.** Antes de elegir tema lee `investigacion/pinterest.md`: trae lo que busca la gente en Pinterest Colombia (se actualiza cada 3 días). Prefiere temas que tengan señal en los dos; si uno solo es fuerte en Pinterest y se puede vender como guía, también sirve. Si tienes navegador, compruébalo en https://trends.pinterest.com/?country=CO ; si no, usa ese archivo y no inventes datos de Pinterest.
4. Agrega 3 a 8 filas nuevas a la tabla de `investigacion/tendencias.md` (fecha de hoy, búsqueda, señal concreta que viste, por qué se vende). No repitas filas que ya estén.

### B. Publicar el artículo del día

**Los lunes no publiques artículo nuevo**: en su lugar mejora el artículo más viejo o el de menos visitas según las estadísticas (actualiza datos, agrega una tabla o plantilla, preguntas frecuentes y enlaces internos, y pon `updated:` con la fecha de hoy). El resto de días, sigue estos pasos:

0. Si el mensaje de la tarea trae el link de estadísticas, mira qué artículos y orígenes traen más visitas en los últimos 30 días y lee `investigacion/aprendizajes.md`; prefiere temas parecidos a los que mejor funcionan.
1. Elige UNA palabra clave con intención clara, relacionada con IA, ChatGPT, prompts para negocios o con un tema vendible del registro. Revisa títulos y `keywords` de `posts/` para no repetir.
2. Escribe el artículo (900–1.500 palabras) cumpliendo las REGLAS DE CALIDAD Y SEO:
   - Útil de verdad: pasos concretos, ejemplos de negocios colombianos y, si el tema es IA, prompts en bloques de código con [corchetes].
   - Título con la palabra clave al inicio, máximo ~65 caracteres. `description` de 140–160 caracteres.
   - `##` para secciones (mínimo 4) y `###` para subsecciones. No uses `#`.
   - Español de Colombia, tuteo, frases cortas, sin relleno. No inventes cifras, estudios ni precios: si das un dato, sácalo de una búsqueda de hoy.
   - Termina con un cierre práctico. No menciones productos ni precios: el CTA se inserta solo.
3. Formato: `posts/<slug>.md` (minúsculas, guiones, sin tildes):

```
---
title: ...
description: ...
date: AAAA-MM-DD   (hoy, zona America/Bogota)
keywords: principal, secundaria, secundaria
pin_titulo: "..."        (opcional: la frase como la buscan en Pinterest, si es distinta a la de Google; máximo ~60 caracteres)
pin_descripcion: "..."   (opcional: 1 o 2 frases con esas palabras)
---
```

4. Verifica: `npm install` (si hace falta) y `node build.js` sin errores.
5. Publica: `git add posts/ investigacion/ && git commit -m "Artículo: <título>" && git push origin main`.

---

## TAREA CADA 3 DÍAS: 3 guías PDF + productos del bot + SEO

### 0. Aprender de los resultados (antes de elegir)
- Lee el JSON de estadísticas de 30 y de 90 días (link en el mensaje de la tarea) y `investigacion/catalogo.json`, donde cada guía tiene su `variante`.
- Por cada guía con al menos 14 días publicada calcula: visitas a su artículo, clics al WhatsApp / visitas, chats y pedidos / chats. Agrupa por cada dimensión de la variante (tipo de tema, formato, precio, estilo de título) y compara.
- Solo saca conclusiones con datos suficientes (un grupo con al menos 30 visitas o 5 chats). Con menos, anótalo como "sin datos suficientes" y no cambies nada por eso.
- Escribe arriba en `investigacion/aprendizajes.md` una entrada con la fecha: qué funciona mejor, qué peor y qué vas a probar en esta tanda. Guarda el historial; no borres entradas viejas.

### 1. Elegir 3 temas
- Lee `investigacion/tendencias.md`, `investigacion/pinterest.md` y `investigacion/catalogo.json`. Elige los 3 temas con más señal de búsqueda e intención de compra que **no** estén en el catálogo. Mejor si son distintos entre sí (no 3 de recetas).
- Aplica las mismas reglas de "sí sirve / no sirve" de la tarea diaria.
- **Variaciones (para encontrar qué le gusta al público)**: cada guía lleva una `variante` con 4 dimensiones:
  - `tema`: recetas-para-vender, negocio-desde-casa, plantillas, empleo, habilidad-practica, temporada, hogar, finanzas-basicas, ia-para-negocios.
  - `formato`: paso-a-paso, plantillas-listas, recetario-con-costos, checklist, prompts-ia.
  - `precio`: 9900, 14900 o 19900.
  - `titulo`: numero ("25 recetas…"), beneficio ("Gana plata con…"), problema ("Deja de perder clientes…"), como ("Cómo…").
  - **Mientras haya pocos datos** (las primeras 4 tandas o sin conclusiones en aprendizajes): las 3 guías de la tanda deben diferir entre sí en tema, formato, precio y estilo de título, y rota las combinaciones que todavía no se han probado.
  - **Cuando ya haya ganadores** en `aprendizajes.md`: 2 guías usan la combinación ganadora (con temas nuevos) y 1 sigue probando algo distinto. Si un precio o formato sale claramente peor, deja de usarlo.
- Para cada uno define: `nombre` corto y claro (máximo 45 caracteres, será el nombre del producto y debe ser único), público, promesa (qué resuelve en 1–2 frases) y precio: $9.900 (guía corta o tema básico), $14.900 (normal) o $19.900 (muy completa o con plantillas listas).

### 2. Investigar y escribir cada guía
- Investiga cada tema con búsquedas web de hoy. Todo dato (precios de insumos, requisitos, pasos) debe venir de una fuente; si no lo encuentras, no lo pongas o pon un rango claro y di "verifica el precio en tu zona".
- Escribe el contenido como JSON con el formato de `tools/generar_pdf.py`. Mínimo: `intro` con pasos, **5 a 8 secciones**, y en total **14 a 30 páginas**. Debe valer lo que cuesta: pasos concretos, tablas de costos o comparación, listas de chequeo, plantillas de mensajes, errores comunes, y cuando aplique prompts de IA para ahorrar trabajo. Nada de relleno ni frases genéricas.
- Guarda el JSON y el PDF en `/home/claude/pdfs/` (NUNCA dentro del repositorio):
  `python3 tools/generar_pdf.py /home/claude/pdfs/<slug>.json /home/claude/pdfs/<slug>.pdf`
- Revisa cada PDF: número de páginas (14–30) y mira la portada y 2 páginas internas como imagen (`pdftoppm -r 40 -png -f 1 -l 3`). Corrige textos cortados o páginas vacías antes de seguir.
- Saca la portada para el blog (solo la portada es pública): `pdftoppm -r 60 -png -f 1 -l 1 -singlefile /home/claude/pdfs/<slug>.pdf public/portadas/<slug>` (el nombre debe ser el mismo `<slug>` del artículo de la guía). El blog la muestra sola en el botón de compra, en el catálogo `/guias/` y al compartir en redes.

### 3. Subir a Google Drive (conector Google Drive)
- Carpeta destino: `16RIa0ZGOvfd1FPU9SNJKDn5YOvVUPzuv` ("Guías Tu Empleado IA (automático)").
- Por cada PDF: `sha256sum /home/claude/pdfs/<slug>.pdf` y luego `create_file` con `title` = "<nombre>.pdf", `contentMimeType` = `application/pdf`, `disableConversionToGoogleType` = true, `parentId` = la carpeta, y `base64Content` = `sha256:<hash>:/home/claude/pdfs/<slug>.pdf`.
- Luego `share_file` con `permissionId` = `anyoneWithLink` y `role` = `reader`. Usa el `shareableLink` como link de entrega. No compartas la carpeta.

### 4. Crear los productos en el bot (conector Railway)
- Arma un JSON con los 3 productos (solo los de esta tanda):
```
[{"nombre": "...", "precio": "$14.900", "valor": "$14.900", "palabras": ["nombre en minúsculas", "otra", "..."],
  "publico": "...", "promesa": "...", "incluye": ["Sección 1: ...", "..."], "paginas": 22,
  "link": "https://drive.google.com/file/d/.../view?usp=drivesdk", "ejemplo": "ejemplo concreto de cómo ayuda"}]
```
  `palabras`: hasta 10; la primera debe ser el `nombre` en minúsculas. No uses palabras genéricas que choquen con otros productos del bot (planos, hoja de vida, cv, bombillo, cactus, citapro, prompts).
- `set-variables` en Railway con `staged: false`: proyecto `e004c9dd-e203-4586-8693-f53a00eb1061`, servicio `sync-catalogo` (`7e43206b-68e5-4791-ba22-e03a6b584f56`), entorno production (`89b8af4d-3961-4d9b-894c-abbe23193fe8`), variable `CATALOGO` = ese JSON en una sola línea. Eso redespliega el servicio, que crea o actualiza los productos y termina.
- Espera ~60 s y revisa con `get-logs` de ese servicio que diga `3 creados` (o actualizados). Si falla, explica por qué en el resumen.
- No toques el código del bot, del panel ni de `sync-catalogo`, ni otras variables.

### 5. Un artículo SEO por guía
- Por cada guía publica `posts/<slug>.md` (900–1.400 palabras) que responda gratis la búsqueda principal con información útil de verdad (un adelanto real, no un anuncio), y agrega al frontmatter:
```
producto: <nombre exacto del producto>
precio: $14.900
producto_resumen: una frase de qué trae la guía
```
  Con eso el blog pone un botón "Quiero la guía <nombre>" que abre el WhatsApp con ese texto y el bot reconoce el producto.
- Mismas reglas de estilo y formato que el artículo diario y las REGLAS DE CALIDAD Y SEO. Además: un enlace a otra guía o artículo relacionado. No pongas links de Drive.
- El blog ya pone solo: aviso corto arriba, botón con portada a mitad y al final, barra fija en celular, schema de producto con precio y la página `/guias/`. No los repitas en el texto.

### 6. Registrar y publicar
- Agrega las 3 guías a `investigacion/catalogo.json`: `{"nombre", "slug", "fecha", "precio", "palabras", "paginas", "articulo": "/blog/<slug>/", "variante": {"tema", "formato", "precio", "titulo"}}` (sin link de Drive).
- En `investigacion/tendencias.md` marca en "Usado en guía" las filas usadas.
- `node build.js`, luego `git add posts/ investigacion/ public/portadas/ && git commit -m "Guías: <n1>, <n2>, <n3>" && git push origin main`.

### 7. Resumen final
Una línea por guía: nombre, precio, variante, páginas, link de Drive y si el producto quedó creado en el bot. Después, 2 o 3 líneas con lo aprendido de las estadísticas (o "sin datos suficientes todavía").
