import { Reveal } from './Reveal';
import { useSite } from '../store/site';
import { es, tx, txFields, useDict } from '../i18n';

export function Process() {
  const site = useSite();
  const d = useDict();
  const { eyebrow, title, intro } = site.methodology;
  const phases = site.methodology.phases.filter((p) => p.enabled);

  const head = {
    eyebrow: tx(eyebrow, es.process.eyebrow, d.process.eyebrow),
    title: tx(title, es.process.title, d.process.title),
    intro: tx(intro, es.process.intro, d.process.intro),
  };

  if (phases.length === 0) return null;

  return (
    <section className="w-full bg-white py-20 lg:py-28" id="proceso">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {head.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {head.title}
          </h2>
          <p className="font-body-md text-slate-600 mt-3 leading-relaxed">{head.intro}</p>
        </Reveal>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${phases.length >= 4 ? 'lg:grid-cols-4' : phases.length === 3 ? 'lg:grid-cols-3' : ''}`}
        >
          {phases.map((phase, i) => {
            const item = txFields(
              phase,
              es.process.phases[phase.title] as Record<string, unknown> | undefined,
              d.process.phases[phase.title] as Record<string, unknown> | undefined,
            );
            return (
              <Reveal key={phase.id} delay={Math.min(i * 0.08, 0.4)}>
                <div className="h-full p-8 rounded-2xl bg-[#f8f9ff] border border-slate-200/90 flex flex-col justify-between shadow-sm hover:border-blue-300 hover:shadow-md transition-all">
                  <div>
                    <div className="font-display-hero text-4xl text-blue-600 mb-4 font-bold">{phase.num}</div>
                    <h3 className="font-headline-sm text-lg uppercase text-slate-900 font-bold">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.text}</p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-200 flex items-center gap-2 text-blue-600 text-xs uppercase font-semibold">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>{item.deliverable}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
