import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { COUNTRIES, REGION_GROUPS, type Country } from '../data';
import { useDict } from '../i18n';

/**
 * `three` + React Three Fiber + drei pesan ~1 MB: se importan de forma
 * diferida para que no entren en el bundle inicial. El chunk solo se pide
 * cuando la sección de cobertura se acerca al viewport (ver punto 19 de
 * docs/SEO-AUDIT.md).
 */
const Globe3D = lazy(() => import('./Globe3D').then((m) => ({ default: m.Globe3D })));

/** Sustituto mientras llega el chunk del globo (mismo hueco, sin salto de layout). */
function GlobePlaceholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span className="material-symbols-outlined text-blue-500/50 text-6xl animate-pulse">public</span>
    </div>
  );
}

const SLA_STATS = [
  { value: '99.99%', label: 'Uptime Global SLA', accent: true },
  { value: '<35ms', label: 'Latencia Media Edge', accent: false },
  { value: '10+', label: 'Países Activos', accent: true },
  { value: '24/7', label: 'Soporte Multizona', accent: false },
];

export function Coverage() {
  const d = useDict();
  const [selected, setSelected] = useState<Country | null>(
    COUNTRIES.find((c) => c.id === 'usa') ?? null,
  );

  // El globo solo se monta cuando su contenedor está a ~400px del viewport:
  // así la textura y three.js no se descargan si el usuario nunca baja hasta aquí.
  const globeRef = useRef<HTMLDivElement>(null);
  const [showGlobe, setShowGlobe] = useState(false);

  useEffect(() => {
    const el = globeRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShowGlobe(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowGlobe(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Nombre del país en el idioma activo. */
  const countryName = (c: Country) => d.coverage.countries[c.id] ?? c.name;

  return (
    <section className="w-full py-20 lg:py-28 relative bg-white border-y border-slate-200/80 overflow-hidden" id="cobertura">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[720px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -z-0" />

      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto relative z-10">
        {/* Encabezado de la sección */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {d.coverage.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {d.coverage.title}
          </h2>
          <p className="font-body-lg text-slate-600 mt-4 leading-relaxed">{d.coverage.intro}</p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/80 text-blue-700 text-xs font-medium shadow-sm">
            <span>{d.coverage.hint}</span>
          </div>
        </Reveal>

        {/* Grid: paneles HUD + globo 3D */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Panel lateral: desglose de países */}
          <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
            {REGION_GROUPS.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.1}>
                <div className="p-5 rounded-2xl bg-[#f8f9ff] border border-slate-200/90 shadow-sm hover:border-blue-300 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${group.dotClass}`} />
                      <h3 className="font-headline-sm text-base uppercase text-slate-900 font-semibold tracking-wide">
                        {d.coverage.regions[group.title]?.title ?? group.title}
                      </h3>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold border ${group.badgeClass}`}
                    >
                      {group.badge}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 my-2.5">
                    {COUNTRIES.filter((c) => group.ids.includes(c.id)).map((country) => (
                      <button
                        key={country.id}
                        onClick={() => setSelected(country)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all flex items-center gap-1.5 ${
                          selected?.id === country.id
                            ? 'border-blue-500 text-blue-600 bg-blue-50 shadow-sm'
                            : 'border-slate-200 hover:border-blue-400 text-slate-700 hover:text-blue-600 bg-white hover:bg-blue-50/50'
                        }`}
                      >
                        <span>
                          {country.flag} {countryName(country)}
                          {country.id === 'usa' ? d.coverage.usaSuffix : ''}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
                    <span className={`material-symbols-outlined text-[18px] ${group.iconClass}`}>{group.icon}</span>
                    <span>{d.coverage.regions[group.title]?.note ?? group.note}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Contenedor central: globo 3D */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-center">
            <Reveal className="w-full">
              <div className="w-full relative rounded-2xl bg-gradient-to-b from-white to-[#f0f4ff] border border-slate-200/90 shadow-xl overflow-hidden p-3 sm:p-5">
                {/* Badge superior */}
                <div className="absolute top-5 left-5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm">
                  <span className="material-symbols-outlined text-blue-600 text-[18px] animate-spin">sync</span>
                  <span className="text-xs font-semibold text-slate-700">
                    {d.coverage.drag}
                  </span>
                </div>
                <div className="absolute top-5 right-5 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>{d.coverage.nodes}</span>
                </div>

                {/* Globo */}
                <div className="w-full h-[460px] sm:h-[520px] flex items-center justify-center relative overflow-hidden my-2">
                  <div
                    ref={globeRef}
                    className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full shadow-[0_0_80px_rgba(37,99,235,0.25)] border border-blue-200/70 overflow-hidden flex items-center justify-center bg-blue-950/10"
                  >
                    {showGlobe && (
                      <Suspense fallback={<GlobePlaceholder />}>
                        <Globe3D className="absolute inset-0 w-full h-full" onSelect={setSelected} />
                      </Suspense>
                    )}
                  </div>

                  {/* Ficha técnica dinámica del país seleccionado */}
                  <AnimatePresence>
                    {selected && (
                      <motion.div
                        key={selected.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{ duration: 0.25 }}
                        className="absolute bottom-4 right-2 sm:right-6 max-w-sm sm:max-w-md w-[calc(100%-2rem)] z-30 bg-white/95 backdrop-blur-xl border border-blue-400/50 rounded-2xl p-5 shadow-2xl"
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3 mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl leading-none">{selected.flag}</span>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-headline-sm text-base uppercase text-slate-900 font-bold">
                                  {countryName(selected)}
                                </h3>
                                <span className="px-2 py-0.5 rounded bg-blue-100 text-[10px] font-mono text-blue-800 font-bold">
                                  {selected.code}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 font-medium mt-0.5">{selected.cities}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setSelected(null)}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                          </button>
                        </div>

                        <div className="space-y-2.5 text-xs">
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-semibold block">
                              {d.coverage.card.projects}
                            </span>
                            <p className="text-slate-800 font-medium mt-0.5">{selected.project}</p>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-semibold block">
                              {d.coverage.card.stack}
                            </span>
                            <p className="text-blue-600 font-mono mt-0.5">{selected.stack}</p>
                          </div>
                          <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-2.5 flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-600 text-[18px]">speed</span>
                            <div>
                              <span className="text-[10px] uppercase font-mono tracking-wider text-blue-600 font-semibold block">
                                {d.coverage.card.metric}
                              </span>
                              <span className="text-slate-900 font-bold">99.999% SLA | {selected.metric}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Tira de métricas SLA al pie del globo */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 pb-1 px-2 border-t border-slate-200 relative z-20 bg-white/90 backdrop-blur-md rounded-xl mt-2">
                  {SLA_STATS.map((stat) => (
                    <div key={stat.label} className="p-3 text-center sm:text-left">
                      <div
                        className={`font-headline-sm text-lg sm:text-xl font-bold leading-none ${
                          stat.accent ? 'text-blue-600' : 'text-slate-900'
                        }`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-medium text-slate-600 mt-1 uppercase tracking-wider">
                        {d.coverage.sla[stat.label] ?? stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
