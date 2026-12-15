import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useSite } from '../store/site';
import { es, tx, useDict } from '../i18n';
import { LangSwitch } from './LangSwitch';

/**
 * Navegación primaria: las secciones marcadas «en la navegación» desde el
 * panel de administración, en el orden configurado.
 */

/**
 * Barra flotante: siempre visible, despegada del borde superior (píldora redondeada)
 * para que el usuario pueda desplazarse arriba/abajo y volver a la navegación cuando quiera.
 */
export function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  const { pathname } = useLocation();
  const site = useSite();
  const d = useDict();

  const primaryLinks = useMemo(
    () =>
      site.sections
        .filter((s) => s.visible && s.inNav)
        .map((s) => ({
          href: s.anchor,
          id: s.id,
          // Etiqueta traducida solo si el panel no la ha cambiado
          label: tx(s.label, es.nav.sections[s.id], d.nav.sections[s.id]),
        })),
    [site.sections, d],
  );

  // Fuera de la home, los anclajes apuntan a /#seccion para volver a la landing
  const homeAnchor = (href: string) => (pathname === '/' ? href : `/${href}`);

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>('inicio');

  useEffect(() => {
    let raf = 0;

    // Scroll throttled con requestAnimationFrame (debounce-throttle)
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);

        // Scrollspy: la última sección primaria cuyo inicio pasó el umbral
        let current: string | null = pathname === '/' ? primaryLinks[0]?.id ?? null : null;
        for (const link of primaryLinks) {
          const el = document.getElementById(link.id);
          if (el && el.getBoundingClientRect().top <= 160) current = link.id;
        }
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname, primaryLinks]);

  return (
    <header className="fixed top-3 sm:top-4 left-0 w-full z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto relative mx-auto max-w-7xl flex items-center justify-between gap-4 h-14 sm:h-16 pl-4 pr-2 sm:pl-6 sm:pr-3 bg-white/90 backdrop-blur-xl rounded-2xl overflow-hidden border transition-all duration-300 ${
          scrolled
            ? 'border-slate-200 shadow-[0_8px_32px_rgba(15,23,42,0.14)]'
            : 'border-slate-200/80 shadow-[0_6px_24px_rgba(15,23,42,0.08)]'
        }`}
      >
        <a
          className="flex items-center group focus:outline-none shrink-0"
          href={homeAnchor('#inicio')}
          aria-label={`${site.brand.main} ${site.brand.accent}`}
        >
          {/* Logotipo Blue Code: versión en tinta sobre la píldora blanca */}
          <img
            src="/images/logos/bluecode-logo.png"
            alt={`${site.brand.main} ${site.brand.accent}`}
            width={313}
            height={122}
            className="h-9 sm:h-10 w-auto transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold uppercase tracking-wider">
          {primaryLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={homeAnchor(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-blue-700' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-lg bg-blue-50/90 border border-blue-100 shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                 
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Selector de idioma (siempre visible) */}
          <LangSwitch />
          <a
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0"
            href={homeAnchor(site.navCta.href)}
          >
            {tx(site.navCta.label, es.nav.cta, d.nav.cta)}
          </a>
         
        </div>

        {/* Barra de progreso de lectura (scroll) dentro de la píldora */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 rounded-b-2xl"
          aria-hidden="true"
        />
      </div>
    </header>
  );
}
