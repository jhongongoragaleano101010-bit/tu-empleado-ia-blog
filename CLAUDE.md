# Tu Empleado IA – blog SEO automático

Blog en español (Colombia) sobre prompts e inteligencia artificial para dueños de negocio. Su objetivo es atraer tráfico orgánico de Google y llevarlo al WhatsApp donde se vende el PDF "Tu Empleado IA – 100 prompts para vender más con ChatGPT" ($19.900 COP).

- `server.js` sirve el sitio (Node, sin paso de build). Railway lo despliega solo con cada push a `main`.
- Los artículos son archivos Markdown en `posts/`. Agregar un archivo = publicar un artículo.
- El botón de WhatsApp, el CTA y AdSense salen de variables de entorno (`WHATSAPP_NUMBER`, `SITE_URL`, `ADSENSE_CLIENT`, `ADS_TXT`). No escribas números ni IDs en el código.

## Cómo publicar el artículo del día

1. **Elegir el tema con datos reales.** Revisa qué se está buscando en Colombia sobre IA, ChatGPT, prompts e inteligencia artificial para negocios y emprendedores (Google Trends: consultas relacionadas y en aumento, geo=CO; y búsquedas web de lo que la gente pregunta). Elige UNA palabra clave con intención clara (ej. "prompts para Instagram", "cómo usar ChatGPT para vender", "IA para restaurantes").
2. **No repetir.** Lee los títulos y `keywords` de todos los archivos en `posts/`. Si la palabra clave ya está cubierta, elige otra.
3. **Escribir el artículo** (900–1.500 palabras):
   - Útil de verdad: cada artículo trae prompts concretos dentro de bloques de código (```) listos para copiar, con [corchetes] para los datos del lector, y ejemplos reales de negocios colombianos.
   - Título con la palabra clave al inicio, máximo ~65 caracteres. `description` de 140–160 caracteres.
   - Usa `##` para secciones (mínimo 4) y `###` para subsecciones. No uses `#` (el título ya es H1).
   - Español de Colombia, tuteo, frases cortas, sin relleno ni promesas exageradas. No inventes cifras ni estudios.
   - Termina con un cierre práctico ("empieza hoy con…"). No menciones el PDF ni su precio en el texto: el CTA se inserta solo.
4. **Formato del archivo:** `posts/<slug>.md`, slug en minúsculas con guiones y sin tildes.

```
---
title: ...
description: ...
date: AAAA-MM-DD   (fecha de hoy, zona America/Bogota)
keywords: palabra clave principal, secundaria, secundaria
---

(contenido en Markdown)
```

5. **Verificar:** `node -e "require('./server.js')"` no es necesario; basta con revisar que el frontmatter abre y cierra con `---` y que el slug no existe ya.
6. **Publicar:** `git add posts/ && git commit -m "Artículo: <título>" && git push origin main`.
