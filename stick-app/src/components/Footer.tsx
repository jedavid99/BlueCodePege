import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../store/site';
import { es, tx, useDict } from '../i18n';
import { LangSwitch } from './LangSwitch';

/**
 * Índice de enlaces: 3 columnas primarias + newsletter.
 * Layout en 12 columnas para que las 5 bloques quepan en una fila (grid math).
 * Los textos viven en el diccionario (clave de columna + clave de enlace).
 */
const COLUMNS = [
  {
    key: 'soluciones' as const,
    links: [
      { key: 'desdeCero', href: '#servicios' },
      { key: 'ingenieria', href: '#servicios' },
      { key: 'cloud', href: '#servicios' },
      { key: 'saas', href: '#servicios' },
    ],
  },
  {
    key: 'estudio' as const,
    links: [
      { key: 'galeria', href: '#galeria' },
      { key: 'casos', href: '#casos' },
      { key: 'metodo', href: '#proceso' },
      { key: 'equipo', href: '#equipo' },
    ],
  },
  {
    // Índice secundario: secciones fuera de la barra principal de navegación
    key: 'mas' as const,
    links: [
      { key: 'clientes', href: '#clientes' },
      { key: 'faq', href: '#faq' },
      { key: 'contacto', href: '#contacto' },
    ],
  },
];

export function Footer() {
  const site = useSite();
  const d = useDict();
  const socials = site.socials.filter((s) => s.enabled && s.href.trim() !== '');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');

  // Textos por defecto traducidos; si el panel los editó, se quedan como están
  const tagline = tx(site.tagline, es.footer.tagline, d.footer.tagline);
  const copyright = tx(site.copyright, es.footer.copyright, d.footer.copyright);
  const nlTitle = tx(site.newsletter.title, es.newsletter.title, d.newsletter.title);
  const nlText = tx(site.newsletter.text, es.newsletter.text, d.newsletter.text);
  const nlButton = tx(site.newsletter.button, es.newsletter.button, d.newsletter.button);

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setStatus(valid ? 'done' : 'error');
  };

  return (
    <footer className="w-full bg-slate-50 text-slate-900 pt-16 pb-10 px-4 sm:px-8 lg:px-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12 border-b border-slate-200">
          {/* Marca + redes */}
          <div className={`md:col-span-2 ${site.newsletter.enabled ? 'lg:col-span-4' : 'lg:col-span-6'} space-y-5`}>
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              <img
                src="/images/logos/bluecode-logo.png"
                alt={`${site.brand.main} ${site.brand.accent}`}
                width={313}
                height={122}
                className="h-10 sm:h-11 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">{tagline}</p>

            <div className="flex items-center gap-2 pt-1" aria-label={d.footer.socialsAria}>
              {socials.map((social) => (
                <a
                  key={social.id}
                  className="group w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-500 hover:text-blue-700 flex items-center justify-center transition-all duration-200 shadow-sm hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.label}
                >
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
              <a
                className="group w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-500 hover:text-blue-700 flex items-center justify-center transition-all duration-200 shadow-sm hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                href="#contacto"
                aria-label={d.footer.mailAria}
                title={d.footer.mailTitle}
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </a>
            </div>

            {/* Selector de idioma (también en el pie, por si llega hasta abajo) */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                {d.footer.language}
              </span>
              <LangSwitch />
            </div>
          </div>

          {COLUMNS.map((column) => {
            const col = d.footer.columns[column.key];
            return (
              <nav key={column.key} className="lg:col-span-2" aria-label={col.title}>
                <h3 className="text-[11px] uppercase tracking-widest font-semibold text-blue-600 mb-4">{col.title}</h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {column.links.map((link) => (
                    <li key={link.key}>
                      <Link
                        className="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                        to={`/${link.href}`}
                      >
                        {col.links[link.key]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}

          {/* Newsletter */}
          {site.newsletter.enabled && (
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-widest font-semibold text-blue-600 mb-4">{nlTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{nlText}</p>

            {status === 'done' ? (
              <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2.5">
                {d.footer.newsletterDone}
              </p>
            ) : (
              <form onSubmit={subscribe} noValidate className="space-y-2">
                <input
                  className={`w-full bg-white border rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-sm ${
                    status === 'error' ? 'border-red-400' : 'border-slate-300'
                  }`}
                  placeholder={d.footer.newsletterPlaceholder}
                  type="email"
                  value={email}
                  aria-invalid={status === 'error'}
                  aria-describedby="radar-note"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                />
                <button
                  className="w-full px-3.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  type="submit"
                >
                  {nlButton}
                </button>
                <p
                  id="radar-note"
                  className={`text-xs ${status === 'error' ? 'text-red-600' : 'text-slate-500'}`}
                  role={status === 'error' ? 'alert' : undefined}
                >
                  {status === 'error' ? d.footer.newsletterError : d.footer.newsletterNote}
                </p>
              </form>
            )}
          </div>
          )}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{copyright}</div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link className="hover:text-blue-600 transition-colors" to="/privacidad">
              {d.footer.legal.privacy}
            </Link>
            <Link className="hover:text-blue-600 transition-colors" to="/terminos">
              {d.footer.legal.terms}
            </Link>
            <Link className="hover:text-blue-600 transition-colors" to="/seguridad">
              {d.footer.legal.security}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
