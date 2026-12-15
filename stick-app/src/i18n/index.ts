import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import { es, type Dict } from './es';
import { en } from './en';
import { pt } from './pt';

/**
 * Internacionalización de la landing (ES / EN / PT).
 *
 * - i18next + react-i18next con los tres diccionarios cargados a la vez
 *   (son textos, el coste de bundle es mínimo y el cambio es instantáneo).
 * - El idioma se guarda en localStorage (`bc-lang`); si nadie lo ha cambiado,
 *   se detecta el del navegador.
 * - `tx()` y `txFields()` traducen los textos editables del panel solo si
 *   siguen siendo los originales: si el panel los ha modificado, se muestran
 *   tal cual en los tres idiomas.
 */

export const LANGS = ['es', 'en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_LABELS: Record<Lang, string> = { es: 'ES', en: 'EN', pt: 'PT' };

const STORAGE_KEY = 'bc-lang';

/** Idioma inicial: preferencia guardada → navegador → español. */
function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && (LANGS as readonly string[]).includes(saved)) return saved as Lang;
  } catch {
    // almacenamiento no disponible (modo privado): seguimos con la detección
  }
  const nav = (typeof navigator !== 'undefined' ? navigator.language : '').toLowerCase();
  if (nav.startsWith('en')) return 'en';
  if (nav.startsWith('pt')) return 'pt';
  return 'es';
}

export const resources = {
  es: { translation: es },
  en: { translation: en },
  pt: { translation: pt },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: detectLang(),
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
  // Ninguna clave de los diccionarios contiene puntos ni dos puntos, así que
  // se pueden usar los separadores por defecto de i18next (t('lang.switch')).
});

/** Mantiene el atributo `lang` del documento y la preferencia persistida. */
function syncLang(lng: string) {
  document.documentElement.lang = lng;
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // modo privado / cuota: la preferencia solo dura esta sesión
  }
}

i18n.on('languageChanged', syncLang);
syncLang(i18n.language);

/*
 * Nota SEO: el idioma se cambia por JS en la misma URL (sin prefijos /en/ /pt/),
 * así que **no se declaran etiquetas hreflang** — hacerlo sin URLs distintas
 * sería incorrecto. Decisión registrada en docs/SEO-AUDIT.md (punto 10).
 */

/** Cambia el idioma de la página (queda guardado). */
export function setLang(lang: Lang) {
  void i18n.changeLanguage(lang);
}

/** Idioma activo normalizado («en-GB» → «en»). */
export function activeLang(lng?: string): Lang {
  const base = (lng ?? i18n.language ?? 'es').split('-')[0];
  return (LANGS as readonly string[]).includes(base) ? (base as Lang) : 'es';
}

/** Diccionario activo, para el contenido indexado por su texto original. */
export function dictFor(lng?: string): Dict {
  const base = activeLang(lng);
  return base === 'en' ? en : base === 'pt' ? pt : es;
}

/** Hook: diccionario del idioma actual (se re-renderiza al cambiarlo). */
export function useDict(): Dict {
  const { i18n } = useTranslation();
  return dictFor(i18n.language);
}

/** Hook: idioma activo normalizado (se re-renderiza al cambiarlo). */
export function useLang(): Lang {
  const { i18n } = useTranslation();
  return activeLang(i18n.language);
}

/**
 * Traduce un valor editable solo si sigue siendo el original (`es.*`).
 * Si el panel lo ha cambiado, devuelve tal cual lo guardado.
 */
export function tx<T>(stored: T, original: T | undefined, translated: T | undefined): T {
  if (original === undefined || translated === undefined) return stored;
  return JSON.stringify(stored) === JSON.stringify(original) ? translated : stored;
}

/**
 * Versión de `tx()` para elementos de lista (capacidades, fases, tarifas…):
 * traduce campo a campo, dejando intacto cualquiera que se haya editado.
 * El diccionario está indexado por el título original del elemento.
 */
export function txFields<C>(
  current: C,
  source: Record<string, unknown> | undefined,
  out: Record<string, unknown> | undefined,
): C {
  if (!source || !out) return current;
  const cur = current as Record<string, unknown>;
  const result: Record<string, unknown> = { ...cur };
  for (const key of Object.keys(cur)) {
    if (
      key in source &&
      JSON.stringify(cur[key]) === JSON.stringify(source[key]) &&
      out[key] !== undefined
    ) {
      result[key] = out[key];
    }
  }
  return result as C;
}

export { es, en, pt, type Dict };
export default i18n;
