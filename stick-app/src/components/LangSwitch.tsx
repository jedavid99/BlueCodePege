import { useTranslation } from 'react-i18next';
import { LANGS, LANG_LABELS, activeLang, setLang, type Lang } from '../i18n';

/**
 * Píldoras ES / EN / PT para cambiar el idioma de la landing.
 * Se usa en la barra de navegación (siempre visible) y en el pie.
 */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { t, i18n } = useTranslation();
  const current = activeLang(i18n.language);

  return (
    <div
      role="group"
      aria-label={t('lang.switch')}
      className={`flex items-center gap-0.5 bg-slate-100/90 border border-slate-200 rounded-xl p-0.5 ${className}`}
    >
      {LANGS.map((code: Lang) => {
        const active = current === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={`${LANG_LABELS[code]} · ${t(`lang.names.${code}`)}`}
            title={t(`lang.names.${code}`)}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-600 hover:bg-white'
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
