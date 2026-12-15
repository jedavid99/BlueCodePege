import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { useDict } from '../i18n';
import { useJsonLd } from '../seo';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const d = useDict();
  const faqs = d.faq.items;

  // Datos estructurados: las preguntas visibles se marcan como FAQPage para
  // que Google pueda mostrarlas como rich result. Se regeneran con el idioma.
  useJsonLd(
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    'faq',
  );

  return (
    <section className="w-full bg-white py-20 lg:py-28 border-t border-slate-200/80" id="faq">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-5xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {d.faq.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {d.faq.titleA} <span className="text-blue-600">{d.faq.titleB}</span>
          </h2>
          <p className="font-body-md text-slate-600 mt-3 leading-relaxed">{d.faq.intro}</p>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div
                  className={`rounded-2xl border transition-all duration-200 shadow-sm overflow-hidden ${
                    isOpen ? 'bg-white border-blue-400' : 'bg-[#f8f9ff] border-slate-200/90 hover:border-blue-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full py-5 px-6 sm:px-8 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  >
                    <span className="font-headline-sm text-base sm:text-lg uppercase text-slate-900 font-bold group-hover:text-blue-600 transition-colors">
                      {item.q}
                    </span>
                    <span
                      className={`material-symbols-outlined text-blue-600 text-[22px] transition-transform duration-300 ml-4 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-200/60">
                          <p>{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-200/90 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[20px]">support_agent</span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-sm uppercase text-slate-900 font-bold">
                    {d.faq.cta.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">{d.faq.cta.text}</p>
                </div>
              </div>
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors whitespace-nowrap"
                href="#contacto"
              >
                {d.faq.cta.button}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
