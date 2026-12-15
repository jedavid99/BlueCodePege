# Auditoría SEO — Blue Codes (landing)

| | |
|---|---|
| **Fecha** | 2026-12-13 |
| **Alcance** | Landing (`/`), páginas legales (`/privacidad`, `/terminos`, `/seguridad`) y rutas del panel |
| **Entorno auditado** | `http://localhost:5173` (desarrollo) — la producción aún no está desplegada |
| **Herramientas** | Lighthouse (vía navegador), inspección de DOM, revisión de código fuente |
| **Puntuación Lighthouse** | SEO **100/100** · Accesibilidad **100/100** · Buenas prácticas **100/100** |

> **✅ Actualización — 2026-12-13:** aplicados los **5 hallazgos críticos** (§6, bloque 🔴).
> Resultado: **Lighthouse SEO de 83 → 100**; la falla `robots-txt` desapareció.
>
> **✅ Actualización — 2026-12-14:** aplicado el **bloque 🟠** (canonical, H1 estable,
> JSON-LD `Organization`+`WebSite`+`FAQPage`, Open Graph + Twitter Cards) y el
> **punto 11** (orden de encabezados). Resultado: **SEO 100 · Accesibilidad 95 → 97 ·
> Buenas prácticas 100**, con **0 saltos de encabezado** y 0 errores de consola.
> Pendientes: **`og:image`** (falta el archivo), `Service` schema, bloques 🟡 (resto), 🟢 y 🔵.
> **hreflang: decidido → no se declara** (cambio de idioma por JS en la misma URL; ver punto 10).
>
> **✅ Actualización — 2026-12-14 (2):** aplicado el **bloque 🟡 completo**
> (puntos 12–15: descripción a 158 car., `alt` descriptivos y localizados,
> contraste de color, nombres accesibles y `public/_redirects` para el fallback SPA).
> **Resultado: Lighthouse SEO 100 · Accesibilidad 100 · Buenas prácticas 100 — 0 fallos.**
>
> **✅ Actualización — 2026-12-14 (3):** aplicado el **bloque 🟢**
> (puntos 16–19: `og:image` pendiente por decisión, `noopener` verificado,
> fuentes separadas texto/iconos con pesos ajustados, y code-splitting del globo 3D).
> **JS inicial: 1.613 → 676 kB (gzip 469 → 220 kB); `Globe3D` en chunk propio de 937 kB
> que solo se pide al acercarse a la sección Cobertura.** Lighthouse sigue en **100/100/100
> con 0 fallos**.
>
> **✅ Actualización — 2026-12-14 (4):** añadido el **`Service` schema** (punto 8 completo):
> la home inyecta **4 bloques JSON-LD** (`Service`, `FAQPage`, `Organization`, `WebSite`),
> localizados en ES/EN/PT y regenerados al cambiar de idioma. **Lighthouse 100/100/100 ·
> 0 fallos · 0 errores de consola · `tsc` y `build` OK.**
> Quedan: `og:image` (pendiente por decisión), bloque 🔵 (estratégico) y Core Web Vitals
> sin medir (requiere la URL de producción).

> **Nota sobre métricas de rendimiento:** Lighthouse se ejecutó **sin benchmark de rendimiento**
> en esta pasada, por lo que **LCP, INP, CLS, TTFB y Speed Index quedan como NO MEDIDOS**.
> No se reportan como superados. Hacen falta datos de PageSpeed Insights o una corrida con
> emulación de dispositivo para completar el bloque de Core Web Vitals.

---

## Resumen ejecutivo

La landing tiene **bases técnicas correctas** (viewport, `lang`, `<main>`, alt en todas las
imágenes, enlaces rastreables, 1.648 palabras de contenido) pero **falla en todo lo que
Lighthouse no comprueba**: canónicas, hreflang, datos estructurados, metatítulos por página
y archivos de rastreo. Es un perfil típico de SPA bien construida a nivel de UI y **no
optimizada para buscadores**.

**Los 5 problemas prioritarios:**

1. **Todas las páginas comparten el mismo `<title>` y `<meta description>`** — las legales
   muestran literalmente el título de la home.
2. **Soft 404**: cualquier URL inexistente (`/ruta-que-no-existe`) devuelve la home con HTTP 200.
3. **No existen `robots.txt` ni `sitemap.xml`** (Lighthouse lo marca como robots.txt inválido).
4. **`/admin` es indexable** — el panel de administración no tiene `noindex`.
5. **El H1 es el texto del typewriter** («INNOVA.CONSTRUYE.ESCALA.»): sin keyword primaria
   y **cambia con la animación**, así que Google puede indexar un H1 distinto en cada rastreo.

**Quick wins** (menos de 1 hora en total): robots.txt, sitemap, `noindex` en `/admin`,
canonical, títulos y descripciones por página, y datos estructurados `Organization` + `FAQPage`.

---

## 1. Hallazgos técnicos

### 1.1 Crawlabilidad e indexación

| # | Hallazgo | Evidencia | Impacto | Prioridad |
|---|---|---|---|---|
| T1 | **No existe `robots.txt`** | `public/` no contiene el archivo; Lighthouse `robots-txt: score=0` (Vite responde `index.html`, es decir HTML, ante `/robots.txt`) | **Alto** | **1 — Crítico** |
| T2 | **No existe `sitemap.xml`** | `public/` sin sitemap; sin referencia en robots.txt | **Alto** | **1 — Crítico** |
| T3 | **Soft 404: cualquier ruta renderiza la home** | `src/App.tsx:66` → `<Route path="*" element={<Home />} />`. Verificado: `/ruta-que-no-existe` devuelve `200` con el H1 de la home | **Alto** | **1 — Crítico** |
| T4 | **`/admin` indexable** | `/admin` (redirect a `/admin/login`) no tiene `meta robots=noindex`. El panel completo quedaría expuesto al índice | **Alto** | **1 — Crítico** |
| T5 | **Sin `<link rel="canonical">` en ninguna URL** | `canonical: null` en `/`, `/privacidad`, `/terminos`, `/seguridad` | **Alto** | **2 — Alto** |
| T6 | **Todas las legales devuelven el título de la home** | `/privacidad`, `/terminos`, `/seguridad` → `title = "Blue Codes — Arquitectura Digital & Software Studio"` y la misma descripción | **Alto** | **1 — Crítico** |
| T7 | Sin `meta robots` explícita | `robotsMeta: null` en todas las rutas (por defecto indexable, correcto para la home, incorrecto para `/admin`) | Medio | 3 — Medio |

**Arquitectura de enlaces internos:** la home enlaza por anclas (`#servicios`, `#galeria`…)
y a las 3 legales. **No hay subpáginas de contenido** (sin blog, sin páginas de servicio
individuales, sin casos de éxito propios). La profundidad real del sitio es de **1 clic** —
es correcto para una landing, pero deja **cero cobertura temática** para búsquedas de
cola larga.

### 1.2 Estructura de URL

| # | Hallazgo | Impacto | Prioridad |
|---|---|---|---|
| T8 | URLs limpias y en minúsculas (`/privacidad`, `/terminos`, `/seguridad`) — **correcto** | — | ✅ |
| T9 | **Los tres idiomas comparten la misma URL**: no hay prefijo `/en/`, `/pt/` ni parámetro `?lang=` | **Alto** | **2 — Alto** |
| T10 | Sin SPA fallback configurado para producción (recordatorio: `wrangler`/`_redirects`/nginx) | **Alto** si se despliega así | **2 — Alto** |

### 1.3 Seguridad

| # | Hallazgo | Impacto |
|---|---|---|
| T11 | En desarrollo es `http://` (esperado). **En producción debe ser HTTPS + HSTS** | Alto en prod |
| T12 | No se pudo ejecutar la prueba de *back-button hijacking* (requiere un origen de referencia controlado y producción) | **NO MEDIDO** |

---

## 2. Hallazgos on-page

### 2.1 Título y descripción

| Página | `<title>` actual | Meta description actual | ¿Correcto? |
|---|---|---|---|
| `/` | `Blue Codes — Arquitectura Digital & Software Studio` (51 car.) | `Blue Codes — Arquitectura Digital & Software Studio. Diseñamos ecosistemas digitales y software de misión crítica a medida.` (123 car.) | ⚠️ Aceptable, mejorable |
| `/privacidad` | **idéntico al home** | **idéntica al home** | ❌ |
| `/terminos` | **idéntico al home** | **idéntica al home** | ❌ |
| `/seguridad` | **idéntico al home** | **idéntica al home** | ❌ |
| `/admin*` | **idéntico al home** | **idéntica al home** | ❌ |

**Problemas concretos:**

- **Metatítulo genérico**: 51 caracteres (dentro del rango 50–60 ✅) pero contiene
  «Arquitectura Digital & Software Studio» **en inglés dentro de una página en español**.
  Mezcla de idiomas resta coherencia de señal.
- **Descripción corta**: 123 caracteres, objetivo 150–160. **Sin llamada a la acción**
  y sin keyword primaria de negocio («desarrollo de software», «empresa de desarrollo»).
- **Ninguna página tiene título ni descripción propios** → competencia interna y
  snippet pobre en todas las páginas secundarias.

### 2.2 Encabezados

| # | Hallazgo | Evidencia | Impacto |
|---|---|---|---|
| O1 | **H1 no contiene keyword** y es el texto animado del typewriter | `H1 = "INNOVA.CONSTRUYE.ESCALA."` / `"DI.CONSTRUYE.ESCALA."` (varía entre rastreos) | **Alto** |
| O2 | **Salto de niveles H1 → H3** en la sección Clientes | `Clients.tsx:31` usa `<h3>` como título de sección, justo después del H1 | Medio (Lighthouse `heading-order: 0`) |
| O3 | **Salto H2 → H4** en FAQ y Cobertura | `Faq.tsx:78`, `Coverage.tsx:53` y `:130` usan `<h4>` bajo un `<h2>` | Medio |
| O4 | Un solo H1 ✅ · 9 H2 · 26 H3 · 9 H4 — jerarquía general correcta | DOM | ✅ |

**Análisis del H1:** el `<h1>` de `Hero.tsx:106` renderiza la palabra en curso del efecto
typewriter. Google renderiza JavaScript, pero el texto **cambia con el tiempo** → señal
inestable. Además **no menciona el negocio**: no dice «software», «desarrollo» ni «empresa».

### 2.3 Imágenes

| # | Hallazgo | Evidencia | Impacto |
|---|---|---|---|
| O5 | **25/25 imágenes con `alt`** — sin vacíos ni genéricos | DOM | ✅ |
| O6 | 13 con `loading="lazy"` | DOM | ✅ |
| O7 | **`alt` = nombre de marca**, no descriptivo | `alt="Aura Capital Ledger"` en vez de «Plataforma de analítica financiera para banca» | Bajo |
| O8 | Sin WebP/AVIF moderno (SVG + 1 JPG de textura) | `public/images/*.svg` | Bajo |

### 2.4 Enlaces

| # | Hallazgo | Evidencia | Impacto |
|---|---|---|---|
| O9 | **0 enlaces sin nombre accesible**, 0 botones sin nombre | DOM · Lighthouse `link-name: 1`, `button-name: 1` | ✅ |
| O10 | 5 enlaces externos (redes) | DOM | ✅ |
| O11 | **Sin enlaces a contenido externo con `rel`** verificado — revisar `rel="noopener"` | código | Bajo |

---

## 3. Contenido y calidad

| # | Hallazgo | Evidencia | Impacto |
|---|---|---|---|
| C1 | **1.648 palabras** — profundidad suficiente para una landing de servicio | DOM | ✅ |
| C2 | **9 secciones con H2 descriptivos** y contenido real (servicios, proceso, tarifas, equipo, FAQ) | DOM | ✅ |
| C3 | **FAQ visible pero SIN `FAQPage` schema** ni `<details>` | `schemaCount: 0`, `details: 0` | **Alto** (oportunidad perdida) |
| C4 | **Cero datos estructurados en todo el sitio** — ni `Organization`, ni `WebSite`, ni `Service`, ni `BreadcrumbList` | `schemaCount: 0` en las 6 rutas | **Alto** |
| C5 | **Sin `og:*` ni `twitter:*`** — compartir en LinkedIn/X/WhatsApp no muestra preview | `ogTags: []`, `twitterTags: []` | **Alto** |
| C6 | **Sin hreflang** pese a soportar 3 idiomas (`es`/`en`/`pt`) | `hreflang: []` | **Alto** |
| C7 | **El `<title>` no cambia al cambiar de idioma** — solo se actualiza `<html lang>` | `src/i18n/index.ts:57` (único punto; no hay `document.title`) | Medio |
| C8 | Sin datos de contacto visibles para E-E-A-T en el primer pantallazo (dirección, teléfono) — parcial vía WhatsApp y formulario | revisión | Medio |
| C9 | Sin blog ni páginas de servicio → **cero cobertura de cola larga** | arquitectura | Medio (estratégico) |

---

## 4. Accesibilidad (afecta a SEO)

| # | Hallazgo | Lighthouse | Impacto |
|---|---|---|---|
| A1 | **Contraste de color insuficiente** | `color-contrast: 0` | Medio |
| A2 | **Orden de encabezados** | `heading-order: 0` | Medio (ver O2/O3) |
| A3 | **Texto visible sin nombre accesible coincidente** | `label-content-name-mismatch: 0` | Bajo |
| A4 | Puntuación general **95/100**, buenas prácticas **100/100** | — | ✅ |

---

## 5. Rendimiento — **NO MEDIDO**

| Métrica | Umbral | Valor |
|---|---|---|
| LCP | < 2,5 s | **No medido** |
| INP | < 200 ms | **No medido** |
| CLS | < 0,1 | **No medido** |
| TTFB | < 800 ms | **No medido** |
| Speed Index | — | **No medido** |

**Señales de riesgo observadas en el código (no sustituyen a la medición):**

- ~~Bundle principal de **1.607 kB (467 kB gzip)**~~ → **resuelto (2026-12-14):**
  `three` + R3F + drei pasaron a un chunk diferido; el bundle inicial bajó a
  **676 kB (220 kB gzip)** y el warning de chunks solo afecta ahora al chunk del globo
  (937 kB), que se descarga bajo demanda.
- **62 elementos con `style` inline** en la home (sin cambios; son de la animación del
  carrusel y del velo radial).
- ~~Carga de **4 familias tipográficas** con `display=block`~~ → **mejorado
  (2026-12-14):** texto con `display=swap` e iconos en una petición aparte con
  `display=block`; pesos recortados a los realmente usados.

**Acción:** correr PageSpeed Insights en la URL de producción y etiquetar los resultados
como *field data* / *lab data* según corresponda.

---

## 6. Plan de acción priorizado

### 🔴 Crítico — bloquea indexación ✅ APLICADO

1. **Crear `public/robots.txt`** ✅
   ```
   User-agent: *
   Allow: /
   Disallow: /admin

   Sitemap: https://TU-DOMINIO/sitemap.xml
   ```
2. **Crear `public/sitemap.xml`** ✅ — `/`, `/privacidad`, `/terminos`, `/seguridad`
   (`lastmod`, `changefreq`, `priority`).
3. **`<meta name="robots" content="noindex, nofollow">` en `/admin*`** ✅ — vía `useSeo`
   en `AdminLayout` y `AdminLogin`; se retira automáticamente al salir (verificado: 0 etiquetas residuales).
4. **Título y descripción propios por página** ✅ — hook nuevo `src/seo.ts` (`useSeo`):
   actualiza `document.title`, `meta[name=description]`, canonical y robots al montar,
   y restaura los valores anteriores al desmontar.
   - `/` → `Desarrollo de Software y Arquitectura Cloud | Blue Codes` (56 car., desc. 143 car.)
   - `/privacidad` → `Política de privacidad | Blue Codes` (título y resumen localizados por idioma)
   - `/terminos` → `Términos de servicio | Blue Codes`
   - `/seguridad` → `Seguridad & Compliance | Blue Codes`
   - *Las 3 legales se resuelven con un solo `useSeo` dentro de `LegalShell`, ya que
     recibe `title` y `summary` localizados → 3 páginas × 3 idiomas cubiertos.*
5. **Página 404 real** ✅ — `src/pages/NotFound.tsx` con H1 «Página no encontrada»,
   enlaces de vuelta y `noindex`. Sustituye al `<Route path="*" element={<Home />} />`
   que devolvía la home con HTTP 200 (soft 404).

> **Nota:** `SITE_URL` en `src/seo.ts` y el dominio de `robots.txt`/`sitemap.xml`
> están como `https://bluecodes.dev` — **confirmar el dominio real antes de publicar**.

### 🟠 Alto — impacto directo en posicionamiento ✅ APLICADO (salvo 10)

6. **`<link rel="canonical">` self-referencing** ✅ — en las 4 páginas públicas, vía
   `useSeo` (verificado: 1 sola etiqueta canonical por ruta).
7. **H1 estable y con keyword** ✅ — `Hero.tsx`: el `<h1>` ahora contiene un
   `<span class="sr-only">` con el título fijo (nueva clave `hero.a11yTitle` en
   `es`/`en`/`pt`) y el typewriter queda envuelto en `aria-hidden="true"`.
   La animación visual no cambia; lo que cambia es lo que lee Google, que ahora
   ve siempre «Ingeniería de software y arquitectura cloud a medida».
8. **Datos estructurados JSON-LD** ✅ — hook nuevo `useJsonLd(data, key)` en
   `src/seo.ts` (inyecta, reemplaza por `key` y elimina al desmontar):
   - `Organization` en `Home.tsx` (nombre, logo, `sameAs` con las redes del panel)
   - `WebSite` en `Home.tsx` (`inLanguage: ['es','en','pt']`)
   - `FAQPage` en `Faq.tsx` (las 9 preguntas, regeneradas al cambiar de idioma)
   - `Service` en `Services.tsx` ✅ — `serviceType` localizado + `provider`
     (`Organization`) + `areaServed` (10 países de la sección Cobertura) +
     `hasOfferCatalog` con las **4 capacidades visibles** (`Offer` → `itemOffered`
     con nombre, descripción y `keywords` de sus etiquetas), todo traducido al
     idioma activo. Si el panel oculta todas las capacidades, `useJsonLd(null, …)`
     **retira** el bloque (no queda schema sin contenido visible).
9. **Open Graph + Twitter Cards** ✅ — 8 etiquetas `og:*` + 4 `twitter:*`
   (`title`, `description`, `url`, `image`, `locale` según idioma,
   `twitter:card=summary_large_image`).
   ⚠️ `og:image` apunta a `/og-cover.jpg`, **que todavía no existe** (falta
   generar la imagen social 1200×630).
10. **hreflang `es` / `en` / `pt` + `x-default`** ✅ **DECIDIDO: no se declara.**
    **Decisión del propietario (2026-12-14):** se mantiene el cambio de idioma por
    JS en la misma URL y **no se emiten etiquetas hreflang**, porque declararlas
    sin URLs distintas (`/`, `/en/`, `/pt/`) sería incorrecto y penaliza más que
    omitirlas. Si en el futuro se añaden prefijos de idioma, aquí es donde
    habría que declarar `es` / `en` / `pt` + `x-default` con recíproco.

### 🟡 Medio

11. **Corregir el orden de encabezados** ✅ — `Clients.tsx` `h3`→`h2`,
    `Faq.tsx` y `Coverage.tsx` `h4`→`h3`, `Footer.tsx` `h4`→`h3`.
    Resultado: **0 saltos de nivel** (antes `2->4`) y Lighthouse accesibilidad
    **95 → 97**.
12. **Meta description de la home a ~155 caracteres** ✅ — **158 caracteres** con
    keyword + CTA: «Estudio de desarrollo de software y arquitectura cloud: creamos
    SaaS, apps y plataformas de misión crítica a medida. Pide tu blueprint técnico
    sin compromiso.»
13. **Mejorar `alt` de imágenes** ✅ — 25/25 con alt descriptivo y **0 cortos**:
    - Hero (6): del panel, defaults en `store/site.ts` («Aura Capital Ledger:
      terminal de negociación financiera con datos en tiempo real»…)
    - Galería (6): `` `${title} — ${text}` `` → **localizado** por idioma
    - Casos (3): `` `${title} — ${text}` `` (el destacado, con su descripción)
    - Equipo (4): `` `${name} — ${role}` ``
14. **Contraste de color** ✅ — fallos de Lighthouse corregidos:
    - Píldoras de idioma inactivas: `text-slate-500` → `text-slate-600`
      (4.38 → 6.8:1)
    - Etiqueta del FAB de WhatsApp: texto `#111B21` sobre `#25D366`
      (1.98 → 9.1:1); el icono mantiene el blanco (`text-white` en su span)
    - `label-content-name-mismatch`: `aria-label` ahora incluye el texto visible
      («PT · Português» en vez de «Português»)
15. **Configurar SPA fallback** ✅ parcial — creado `public/_redirects`
    (`/* /index.html 200`) para Cloudflare Pages / Netlify, con los equivalentes
    de nginx, Apache, Vercel y Node documentados en el propio fichero.
    **Falta elegir el hosting** para dejarlo configurado de forma definitiva.

### 🟢 Rápidos (quick wins)

16. `og:image` y favicon ya existen (`favicon.svg`) — **⏳ pendiente por decisión del
    propietario** (dejarlo anotado hasta tener la imagen social 1200×630).
17. `rel="noopener noreferrer"` en los enlaces externos ✅ — verificado en los 5 de la
    landing (Footer × redes, WhatsAppFab, Contact × 2). Los `<Link to="/" target="_blank">`
    del panel son **internos** (mismo origen), no necesitan `noopener`.
18. Fuentes ✅ — separadas en dos peticiones en `index.html`:
    - texto (DM Sans, Oswald, JetBrains Mono) con `display=swap` → el texto no espera
      a la fuente para pintar (antes `display=block` se aplicaba a todo);
    - iconos (Material Symbols) con `display=block` → evita mostrar los glifos como
      texto literal mientras cargan.
    Además: DM Sans recortado de `100..1000` a `400..700` (pesos usados: 400/500/600/700)
    y añadido **JetBrains Mono 700** (antes `font-bold` en mono se sintetizaba).
19. **Code-splitting del chunk de 1,6 MB** ✅ — `Globe3D` (`three` + R3F + drei) pasa a
    importarse con `React.lazy` y **solo se monta cuando la sección Cobertura está a
    400 px del viewport** (`IntersectionObserver`), con un placeholder que conserva el
    hueco. La textura `earth-day.jpg` también se difiere.
    | Métrica | Antes | Después |
    |---|---|---|
    | JS inicial (min) | 1.613,86 kB | **676,56 kB** |
    | JS inicial (gzip) | 468,92 kB | **219,50 kB** |
    | Chunk del globo | — | 937,43 kB (248,24 kB gzip), bajo demanda |

### 🔵 Largo plazo (estratégico)

20. **Blog / páginas de servicio** para capturar cola larga
    («desarrollo de software para fintech», «migración a Kubernetes», etc.).
21. Páginas de caso de éxito individuales (hoy solo existen como tarjetas en la home).
22. Declarar dominio en **Google Search Console** y **Bing Webmaster Tools** al publicar;
    enviar el sitemap y revisar el informe de cobertura.
23. Integrar la landing con la sección de servicios del panel para generar páginas
    optimizadas por servicio (puente con `programmatic-seo`).

---

## 7. Lo que ya está bien

- ✅ `<html lang="es">` válido y **se actualiza** al cambiar de idioma
- ✅ `<meta name="viewport">` correcto, sin scroll horizontal
- ✅ **Un solo `<h1>`** por página y landmark `<main>` único
- ✅ **25/25 imágenes con `alt`**, 0 enlaces ni botones sin nombre
- ✅ `<title>` y `<meta description>` presentes en la home
- ✅ **1.648 palabras** de contenido real y específico
- ✅ Anclas internas rastreables (`crawlable-anchors: 1`)
- ✅ **0 errores de consola** en todas las rutas
- ✅ Buenas prácticas Lighthouse **100/100**, accesibilidad **95/100**
- ✅ URLs limpias, en minúsculas y descriptivas
- ✅ Contenido legal completo (privacidad, términos, seguridad) en 3 idiomas

---

## 8. Criterios de verificación tras aplicar los fixes

- [x] `https://TU-DOMINIO/robots.txt` devuelve `200` y `text/plain`
- [x] `https://TU-DOMINIO/sitemap.xml` devuelve `200` y lista 4 URLs
- [x] Lighthouse SEO ≥ **95** → **alcanzado: 100** (antes 83)
- [x] Cada página pública tiene `<title>`, meta description y canonical **propios**
- [x] `/admin` y `/admin/login` devuelven `noindex`
- [x] Una URL inexistente devuelve **404** (o `noindex`), nunca la home con 200
- [x] `document.querySelectorAll('script[type="application/ld+json"]')` ≥ 2 en la home → **4** (`Service`, `FAQPage`, `Organization`, `WebSite`)
- [x] Lighthouse accesibilidad **100** (0 fallos: contraste, nombres accesibles, jerarquía)
- [x] 25/25 imágenes con `alt` descriptivo (0 vacíos, 0 cortos)
- [x] Meta description de la home en rango 150–160 → **158 caracteres**
- [x] Fallback SPA preparado (`public/_redirects`; falta elegir el hosting)
- [ ] Rich Results Test sin errores en `FAQPage` y `Organization` (herramienta externa, pendiente de ejecutar)
- [x] Code-splitting del bundle inicial → **1.613 → 676 kB** (gzip **469 → 220 kB**)
- [x] Fuentes: texto con `display=swap`, iconos aparte con `display=block`, pesos ajustados
- [x] `rel="noopener noreferrer"` en todos los enlaces externos de la landing
- [x] hreflang → **decidido: no declarar** (sin URLs por idioma; punto 10)
- [ ] `og:image` → **pendiente**: falta crear `public/og-cover.jpg` (1200×630)
- [ ] PageSpeed Insights con datos de campo → LCP < 2,5 s · INP < 200 ms · CLS < 0,1
- [ ] **Confirmar el dominio real** y sustituir `bluecodes.dev` en `src/seo.ts`,
      `public/robots.txt` y `public/sitemap.xml`
