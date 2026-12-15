import { useEffect } from 'react';

/**
 * SEO on-page por ruta.
 *
 * La app es una SPA: sin SSR, así que Google y el resto de rastreadores
 * reciben el mismo `index.html` para todas las rutas. Este hook escribe en
 * tiempo de ejecución lo que un rastreador con renderizado de JS leerá:
 * `<title>`, `<meta name="description">`, `<link rel="canonical">` y,
 * si procede, `<meta name="robots">`.
 *
 * Dominio canónico: cambiar `SITE_URL` al publicar.
 */
export const SITE_URL = 'https://bluecodes.dev';

export interface SeoInput {
  /** Título de la pestaña. Se le antepone «Blue Codes — » si no lo lleva. */
  title: string;
  /** Meta description, 140–160 caracteres. */
  description: string;
  /** Ruta absoluta del canónico, p. ej. '/privacidad'. Por defecto, la actual. */
  path?: string;
  /** true = noindex (páginas internas como /admin). */
  noindex?: boolean;
  /** Ruta de la imagen social (og:image). Por defecto, la portada. */
  image?: string;
}

/** Portada por defecto para compartir en redes. */
export const DEFAULT_OG_IMAGE = '/og-cover.jpg';

const BRAND = 'Blue Codes';

/**
 * Título de pestaña con la marca **primero**: en pestañas angostas el final
 * se recorta, así que así «Blue Codes» siempre queda visible.
 */
function brandTitle(title: string): string {
  return title.includes(BRAND) ? title : `${BRAND} — ${title}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Escribe una etiqueta Open Graph / Twitter creándola si no existe. */
function upsertOg(property: string, content: string) {
  upsertMeta('property', property, content);
}

/** Añade o quita la etiqueta robots. Sin ella se asume index, follow. */
function setRobots(noindex: boolean) {
  let existing = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!noindex) {
    existing?.remove();
    return;
  }
  if (!existing) {
    existing = document.createElement('meta');
    existing.setAttribute('name', 'robots');
    document.head.appendChild(existing);
  }
  existing.setAttribute('content', 'noindex, nofollow');
}

/** Normaliza la ruta: sin barra final y siempre con barra inicial. */
function normalizePath(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return `/${clean.replace(/^\/+|\/+$/g, '')}`;
}

/**
 * Aplica los metadatos al montar y los limpia (vuelve a los de la home)
 * al desmontar, para que no se filtren a la siguiente ruta.
 */
/** Mapea el idioma de la app al valor `og:locale` de Open Graph. */
const OG_LOCALE: Record<string, string> = { es: 'es_ES', en: 'en_US', pt: 'pt_PT' };

/**
 * Aplica los metadatos al montar y los limpia (vuelve a los de la home)
 * al desmontar, para que no se filtren a la siguiente ruta.
 *
 * Cubre: `<title>`, `meta description`, canonical, robots y las etiquetas
 * de compartir (Open Graph + Twitter Cards).
 */
export function useSeo({ title, description, path, noindex = false, image, lang }: SeoInput & { lang?: string }) {
  useEffect(() => {
    const previousTitle = document.title;
    const previousDesc =
      document.head.querySelector<HTMLMetaElement>('meta[name="description"]')?.getAttribute('content') ?? null;

    const fullTitle = brandTitle(title);
    const resolvedPath = normalizePath(path ?? window.location.pathname);
    const url = `${SITE_URL}${resolvedPath}`;
    const imageUrl = `${SITE_URL}${normalizePath(image ?? DEFAULT_OG_IMAGE)}`;
    const locale = OG_LOCALE[lang ?? document.documentElement.lang] ?? 'es_ES';

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertCanonical(url);
    setRobots(noindex);

    // Compartir en redes: LinkedIn, X, WhatsApp, Slack…
    upsertOg('og:type', 'website');
    upsertOg('og:site_name', 'Blue Codes');
    upsertOg('og:locale', locale);
    upsertOg('og:title', fullTitle);
    upsertOg('og:description', description);
    upsertOg('og:url', url);
    upsertOg('og:image', imageUrl);
    upsertOg('og:image:alt', fullTitle);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    return () => {
      document.title = previousTitle;
      if (previousDesc !== null) upsertMeta('name', 'description', previousDesc);
      setRobots(false);
    };
  }, [title, description, path, noindex, image, lang]);
}

/** Versión declarativa para usar fuera de componentes (no cubre el desmontado). */
export function applySeo(input: SeoInput & { lang?: string }) {
  const fullTitle = brandTitle(input.title);
  document.title = fullTitle;
  upsertMeta('name', 'description', input.description);
  const url = `${SITE_URL}${normalizePath(input.path ?? window.location.pathname)}`;
  upsertCanonical(url);
  setRobots(Boolean(input.noindex));
  upsertOg('og:title', fullTitle);
  upsertOg('og:description', input.description);
  upsertOg('og:url', url);
}

/**
 * Inyecta datos estructurados (JSON-LD) en `<head>`.
 *
 * Cada llamada reemplaza el bloque con el mismo `key`, así que si cambia el
 * idioma (y con él la FAQ) se reescribe el script. Al desmontar se elimina:
 * no debe quedar markup de una página en otra.
 *
 * Nota: `curl` no ve este bloque (se inyecta desde JS). Para validar usar
 * el navegador o Rich Results Test, que sí renderizan JavaScript.
 */
export function useJsonLd(data: unknown, key: string) {
  // `null`/`undefined` = no hay contenido visible que describir → se retira el bloque.
  const json = data === null || data === undefined ? '' : JSON.stringify(data);

  useEffect(() => {
    const id = `seo-jsonld-${key}`;
    if (!json) {
      document.getElementById(id)?.remove();
      return;
    }
    document.getElementById(id)?.remove();
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    el.textContent = json;
    document.head.appendChild(el);
    return () => document.getElementById(id)?.remove();
  }, [json, key]);
}
