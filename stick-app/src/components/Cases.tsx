import { Reveal } from './Reveal';
import { IMG } from '../data';
import { useDict } from '../i18n';

const SMALL_CASES = [
  {
    img: IMG.kubernetes,
    alt: 'ScaleNet Global Mesh',
    tag: 'DEVOPS & INFRAESTRUCTURA',
    tagClass: 'bg-blue-50 text-blue-700 border-blue-100',
    title: 'SCALENET GLOBAL MESH',
    text: 'Migración completa de arquitectura monolítica a más de 80 microservicios orquestados en clústeres Kubernetes con autoescalado dinámico.',
    metric: '-62% COSTES DE COMPUTACIÓN AWS',
    metricClass: 'text-blue-600',
  },
  {
    img: IMG.vitalis,
    alt: 'CardioPulse Companion',
    tag: 'HEALTHTECH MOBILE',
    tagClass: 'bg-sky-50 text-sky-700 border-sky-100',
    title: 'CARDIOPULSE COMPANION',
    text: 'Aplicación móvil certificada CE Class IIa para monitorización remota de arritmias cardíacas con sincronización hospitalaria de baja latencia.',
    metric: '250K+ PACIENTES MONITORIZADOS',
    metricClass: 'text-sky-700',
  },
];

export function Cases() {
  const d = useDict();
  const featured = d.cases.featured;

  return (
    <section className="w-full bg-white py-20 lg:py-28 border-b border-slate-200/80" id="casos">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
              {d.cases.eyebrow}
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-bold tracking-tight">
              {d.cases.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors group"
              href="#galeria"
            >
              <span>{d.cases.viewAll}</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </Reveal>
        </div>

        <div className="space-y-8">
          {/* Caso principal destacado */}
          <Reveal>
            <div className="bg-[#f8f9ff] border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:border-blue-300 hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[380px] bg-slate-900 overflow-hidden">
                <img
                  alt={`KRYPTON THREAT GUARD — ${featured.text}`}
                  className="w-full h-full object-cover"
                  src={IMG.shieldcore}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                  <p className="text-xs font-mono text-blue-200 uppercase tracking-widest">
                    {featured.caption}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-5 p-8 flex flex-col justify-between bg-white">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-blue-50 text-[11px] font-mono text-blue-700 font-bold uppercase border border-blue-100">
                      CYBERSECURITY SUITE
                    </span>
                    <span className="text-xs text-slate-500 font-mono">· 2024</span>
                  </div>
                  <h3 className="font-headline-sm text-2xl sm:text-3xl uppercase text-slate-900 font-bold tracking-tight">
                    KRYPTON THREAT GUARD
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {featured.text}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100">
                      <div className="font-headline-md text-xl font-bold text-blue-600 font-mono">{featured.detectValue}</div>
                      <div className="text-[11px] text-slate-600 uppercase tracking-wider font-medium mt-0.5">
                        {featured.detect}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100">
                      <div className="font-headline-md text-xl font-bold text-slate-900 font-mono">100%</div>
                      <div className="text-[11px] text-slate-600 uppercase tracking-wider font-medium mt-0.5">
                        {featured.nis2}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100">
                  <a
                    className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md shadow-blue-600/25 transition-all"
                    href="#contacto"
                  >
                    {featured.cta}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Dos casos secundarios */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SMALL_CASES.map((item, i) => {
              const text = d.cases.small[item.title];
              return (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="h-full bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                  <div className="relative h-60 overflow-hidden bg-slate-900">
                    <img
                      alt={`${item.title} — ${text?.text ?? item.text}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={item.img}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase border ${item.tagClass}`}
                        >
                          {text?.tag ?? item.tag}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-xl uppercase text-slate-900 font-bold">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{text?.text ?? item.text}</p>
                    </div>
                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                      <div className={`text-xs font-mono font-bold ${item.metricClass}`}>
                        {text?.metric ?? item.metric}
                      </div>
                      <span className="material-symbols-outlined text-blue-600 text-[18px]">arrow_forward</span>
                    </div>
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
