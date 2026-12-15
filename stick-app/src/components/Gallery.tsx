import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { IMG } from '../data';
import { useDict } from '../i18n';

const FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'web', label: 'Web & SaaS' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'fintech', label: 'Fintech & Cloud' },
];

const PROJECTS = [
  {
    cat: 'fintech',
    img: IMG.auraLedger,
    alt: 'Aura Capital Ledger',
    tag: 'Fintech & Trading',
    tagClass: 'bg-blue-600/90',
    title: 'Aura Capital Ledger',
    text: 'Terminal de negociación financiera con streaming de datos WebSocket en tiempo real y libro de órdenes ultra-baja latencia.',
    metricIcon: 'trending_up',
    metric: '$4.2B+ Procesados anualmente',
    metricClass: 'text-blue-700 bg-blue-50 border-blue-100',
    stack: ['Next.js', 'Rust'],
  },
  {
    cat: 'mobile',
    img: IMG.vitalis,
    alt: 'Vitalis BioSync Mobile',
    tag: 'HealthTech Mobile',
    tagClass: 'bg-sky-600/90',
    title: 'Vitalis BioSync Mobile',
    text: 'Aplicación médica conectada vía Bluetooth a sensores dérmicos para monitorización continua de signos vitales y ECG.',
    metricIcon: 'verified_user',
    metric: 'Certificación CE Médica IIa',
    metricClass: 'text-sky-700 bg-sky-50 border-sky-100',
    stack: ['Swift', 'React Native'],
  },
  {
    cat: 'web',
    img: IMG.soundworks,
    alt: 'Aura Soundworks E-Shop',
    tag: 'Web & SaaS',
    tagClass: 'bg-indigo-600/90',
    title: 'Aura Soundworks E-Shop',
    text: 'Plataforma de audio y hardware de lujo basada en Shopify Headless con renderizado incremental y checkout sub-segundo.',
    metricIcon: 'speed',
    metric: '+38% Conversión & 99 Vitals',
    metricClass: 'text-indigo-700 bg-indigo-50 border-indigo-100',
    stack: ['Shopify Plus', 'Next.js 15'],
  },
  {
    cat: 'fintech',
    img: IMG.shieldcore,
    alt: 'ShieldCore Zero-Trust',
    tag: 'Ciberseguridad & Cloud',
    tagClass: 'bg-blue-600/90',
    title: 'ShieldCore Zero-Trust',
    text: 'Infraestructura de control perimetral y gestión de secretos bancarios con políticas Zero-Trust automatizadas.',
    metricIcon: 'security',
    metric: '100% Cumplimiento SOC2 & GDPR',
    metricClass: 'text-blue-700 bg-blue-50 border-blue-100',
    stack: ['Vault', 'Go'],
  },
  {
    cat: 'web',
    img: IMG.kubernetes,
    alt: 'Kubernetes Mesh Multi-Region',
    tag: 'DevOps & Infra',
    tagClass: 'bg-cyan-600/90',
    title: 'Kubernetes Mesh Multi-Region',
    text: 'Despliegue multi-cloud con Istio Service Mesh, autoescalado elástico por métricas y conmutación en frío por failover.',
    metricIcon: 'cloud_done',
    metric: '99.999% Disponibilidad SLA',
    metricClass: 'text-cyan-700 bg-sky-50 border-sky-100',
    stack: ['Terraform', 'K8s'],
  },
  {
    cat: 'mobile',
    img: IMG.devops,
    alt: 'Squads Dedicados de Alto Calibre',
    tag: 'Fullstack Engineering',
    tagClass: 'bg-indigo-600/90',
    title: 'Squads Dedicados de Alto Calibre',
    text: 'Células autónomas de ingeniería embebidas en el cliente para acelerar roadmap tecnológico, refactorización y despliegues continuos.',
    metricIcon: 'groups',
    metric: '4x Velocidad de Entrega',
    metricClass: 'text-indigo-700 bg-indigo-50 border-indigo-100',
    stack: ['Agile', 'CI/CD'],
  },
];

export function Gallery() {
  const [filter, setFilter] = useState('all');
  const d = useDict();
  const visible = PROJECTS.filter((p) => filter === 'all' || p.cat === filter);

  return (
    <section className="w-full bg-[#f8f9ff] py-20 lg:py-28 border-b border-slate-200/80" id="galeria">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
              {d.gallery.eyebrow}
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
              {d.gallery.title}
            </h2>
            <p className="font-body-md text-slate-600 mt-3 max-w-2xl leading-relaxed">{d.gallery.intro}</p>
          </Reveal>

          {/* Filtros */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    filter === f.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {d.gallery.filters[f.id] ?? f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Grid de proyectos */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visible.map((project) => {
              const text = d.gallery.projects[project.title];
              return (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img
                    alt={`${project.title} — ${text}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={project.img}
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-sm ${project.tagClass}`}
                  >
                    {text?.tag ?? project.tag}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-headline-sm text-xl uppercase text-slate-900 group-hover:text-blue-600 transition-colors font-bold">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2">{text?.text ?? project.text}</p>
                    <div
                      className={`flex items-center gap-2 mt-4 text-xs font-semibold px-3 py-1.5 rounded-lg border ${project.metricClass}`}
                    >
                      <span className="material-symbols-outlined text-[16px]">{project.metricIcon}</span>
                      <span>{text?.metric ?? project.metric}</span>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-2 text-[11px] font-mono text-slate-600">
                      {project.stack.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-slate-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="material-symbols-outlined text-blue-600 text-[18px]">arrow_forward</span>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
