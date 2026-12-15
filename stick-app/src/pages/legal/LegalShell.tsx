import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav } from '../../components/Nav';
import { Footer } from '../../components/Footer';
import { useLang } from '../../i18n';
import { SHELL, type LegalSection } from '../../i18n/legal';
import { useSeo } from '../../seo';

export type { LegalSection };

interface LegalShellProps {
  /** Ruta canónica, p. ej. /privacidad */
  path: string;
  eyebrow: string;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

/**
 * Plantilla de documento legal: portada + índice lateral fijo (con resaltado
 * de la sección visible) + artículo de lectura continua.
 * Ancho de línea < 80 caracteres y jerarquía tipográfica del sistema Blue Codes.
 * Los textos propios de la plantilla y el contenido del documento siguen el
 * idioma activo (ES / EN / PT).
 */
export function LegalShell({ path, eyebrow, title, summary, updated, sections }: LegalShellProps) {
  const lang = useLang();
  const s = SHELL[lang];
  const [active, setActive] = useState(sections[0]?.id);

  // Título, descripción y canónico propios de esta página (y de este idioma).
  useSeo({ title, description: summary, path, lang });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 },
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="bg-[#f8f9ff] text-slate-900 min-h-screen flex flex-col">
      <Nav />

      {/* Portada del documento */}
      <header className="w-full bg-white border-b border-slate-200 pt-28 sm:pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            {s.back}
          </Link>

          <p className="mt-8 text-xs font-mono uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
          <h1 className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl uppercase font-bold tracking-tight text-slate-900 mt-3">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">{summary}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" aria-hidden="true" />
              {s.updatedLabel} {updated}
            </span>
            <span className="text-xs text-slate-500">{s.docMeta.replace('{path}', path)}</span>
          </div>
        </div>
      </header>

      {/* Cuerpo: índice fijo + artículo */}
      <main className="flex-1 w-full py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
          <nav className="lg:col-span-4" aria-label={s.indexAria}>
            <div className="lg:sticky lg:top-28">
              <h2 className="text-[11px] uppercase tracking-widest font-semibold text-blue-600 mb-4">
                {s.indexTitle}
              </h2>
              <ol className="space-y-1 border-l border-slate-200">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                        active === section.id
                          ? 'border-blue-600 text-blue-700 font-semibold bg-blue-50/60'
                          : 'border-transparent text-slate-600 hover:text-blue-600 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400 mr-2">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-8 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-600 leading-relaxed">{s.askText}</p>
                <Link
                  to="/#contacto"
                  className="mt-3 inline-flex items-center justify-center w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                >
                  {s.askButton}
                </Link>
              </div>
            </div>
          </nav>

          <article className="lg:col-span-8 max-w-[68ch]">
            {sections.map((section, i) => (
              <section key={section.id} id={section.id} className="scroll-mt-32 first:mt-0 mt-12 first:pt-0 pt-0">
                <div className="flex items-baseline gap-3 pb-3 border-b border-slate-200">
                  <span className="font-mono text-sm text-blue-600">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="font-headline-sm text-lg sm:text-xl uppercase tracking-wide font-semibold text-slate-900">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600">
                  {section.p?.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2.5 pl-1">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 40)} className="flex gap-3">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.note?.tone === 'blue' && (
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-900">
                      {section.note.text}
                    </div>
                  )}
                  {section.note?.tone === 'dark' && (
                    <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-sm font-mono leading-relaxed overflow-x-auto">
                      <div className="text-slate-400 text-xs uppercase tracking-widest mb-2">
                        {section.note.title}
                      </div>
                      {section.note.code}
                      <div className="text-slate-400 mt-3 text-xs normal-case tracking-normal font-sans">
                        {section.note.text}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}

            <div className="mt-14 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <p className="text-sm text-slate-600 leading-relaxed">{s.closingText}</p>
              <Link
                to="/#contacto"
                className="mt-4 inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all"
              >
                {s.closingButton}
              </Link>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
