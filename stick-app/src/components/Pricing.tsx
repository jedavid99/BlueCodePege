import { useState } from 'react';
import { Reveal } from './Reveal';
import { useSite } from '../store/site';
import { es, tx, txFields, useDict } from '../i18n';

const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', rate: 1, symbol: '$' },
  { code: 'ARS', flag: '🇦🇷', rate: 1080, symbol: 'ARS$' },
  { code: 'BRL', flag: '🇧🇷', rate: 5.8, symbol: 'R$' },
  { code: 'CLP', flag: '🇨🇱', rate: 970, symbol: 'CLP$' },
  { code: 'COP', flag: '🇨🇴', rate: 4250, symbol: 'COP$' },
  { code: 'MXN', flag: '🇲🇽', rate: 20.3, symbol: 'MXN$' },
  { code: 'USD (EC)', flag: '🇪🇨', rate: 1, symbol: '$' },
];

export function Pricing() {
  const site = useSite();
  const d = useDict();
  const { eyebrow, title, intro, disclaimerTitle, disclaimerText } = site.pricing;
  const plans = site.pricing.plans.filter((p) => p.enabled);

  const head = {
    eyebrow: tx(eyebrow, es.pricing.eyebrow, d.pricing.eyebrow),
    title: tx(title, es.pricing.title, d.pricing.title),
    intro: tx(intro, es.pricing.intro, d.pricing.intro),
    disclaimerTitle: tx(disclaimerTitle, es.pricing.disclaimerTitle, d.pricing.disclaimerTitle),
    disclaimerText: tx(disclaimerText, es.pricing.disclaimerText, d.pricing.disclaimerText),
  };

  const [currencyIndex, setCurrencyIndex] = useState(0);
  const currency = CURRENCIES[currencyIndex];

  const format = (usd: number) => Math.round(usd * currency.rate).toLocaleString(d.pricing.locale);

  if (plans.length === 0) return null;

  return (
    <section className="w-full bg-[#f8f9ff] py-20 lg:py-28 border-y border-slate-200/80 relative" id="tarifas">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {head.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {head.title}
          </h2>
          <p className="font-body-md text-slate-600 mt-3 leading-relaxed">{head.intro}</p>

          {/* Selector de divisas interactivo */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {CURRENCIES.map((c, i) => (
              <button
                key={c.code}
                onClick={() => setCurrencyIndex(i)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  i === currencyIndex
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-base leading-none">{c.flag}</span>
                <span>{c.code}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Tarjetas de precios con conversión de divisa */}
        <div
          className={`grid grid-cols-1 gap-8 ${plans.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : plans.length === 3 ? 'md:grid-cols-3' : plans.length === 2 ? 'md:grid-cols-2' : 'max-w-md mx-auto'}`}
        >
          {plans.map((plan, i) => {
            const item = txFields(
              plan,
              es.pricing.plans[plan.title] as Record<string, unknown> | undefined,
              d.pricing.plans[plan.title] as Record<string, unknown> | undefined,
            );
            return (
            <Reveal key={plan.id} delay={Math.min(i * 0.08, 0.4)} className="h-full">
              <div
                className={`h-full bg-white rounded-2xl p-6 lg:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.featured
                    ? 'border-2 border-blue-600 shadow-xl shadow-blue-500/10 relative'
                    : 'border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider shadow-sm whitespace-nowrap">
                      {d.pricing.featured}
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-1 rounded text-xs uppercase font-semibold ${
                        plan.featured ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.duration}
                    </span>
                    <span className="text-[11px] font-mono text-blue-600 font-semibold uppercase">{d.pricing.indicative}</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-xl uppercase text-slate-900 font-bold">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-2">{item.desc}</p>
                  </div>
                  <div className="py-4 border-y border-slate-100">
                    <div
                      className={`font-headline-md text-2xl font-bold ${plan.featured ? 'text-blue-600' : 'text-slate-900'}`}
                    >
                      {plan.maxUsd !== null && plan.maxUsd > plan.minUsd
                        ? `${currency.symbol}${format(plan.minUsd)} – ${currency.symbol}${format(plan.maxUsd)}`
                        : `${d.pricing.from} ${currency.symbol}${format(plan.minUsd)}+`}
                      <span className="text-xs font-normal text-slate-500 font-mono"> {currency.code}</span>
                    </div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{item.note}</span>
                  </div>
                  <ul className="space-y-2.5 pt-2 text-slate-600 text-xs sm:text-sm">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-blue-600 text-[18px]">check_circle</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <a
                    className={`w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                      plan.featured
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700'
                    }`}
                    href="#contacto"
                  >
                    {item.cta}
                  </a>
                </div>
              </div>
            </Reveal>
            );
          })}
        </div>

        {(head.disclaimerTitle.trim() !== '' || head.disclaimerText.trim() !== '') && (
          <Reveal delay={0.1}>
            <div className="mt-12 text-center max-w-3xl mx-auto p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-blue-700 uppercase tracking-wider block mb-1">
                {head.disclaimerTitle}
              </span>
              {head.disclaimerText}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
