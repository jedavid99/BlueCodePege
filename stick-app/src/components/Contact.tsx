import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Reveal } from './Reveal';
import { addMessage } from '../store/inbox';
import { useSite, whatsappHref } from '../store/site';
import { useDict } from '../i18n';

const PROJECT_TYPES = ['saas', 'cloud', 'mobile', 'security'] as const;

const BUDGETS = ['8500-15000', '18000-40000', '35000+'] as const;

export function Contact() {
  const [sent, setSent] = useState(false);
  const [ticket, setTicket] = useState('#BC-REQ-4819');
  const { t } = useTranslation();
  const d = useDict();
  const wa = whatsappHref(useSite().whatsapp);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Se guarda en la bandeja del panel (localStorage compartido)
    const data = new FormData(e.currentTarget);
    const ndaInput = document.getElementById('contact-nda') as HTMLInputElement | null;
    const created = addMessage({
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      company: String(data.get('company') ?? '').trim() || t('contact.noCompany'),
      budget: String(data.get('budget') ?? '18000-40000'),
      projectType: String(data.get('project_type') ?? 'saas'),
      message: String(data.get('message') ?? '').trim(),
      nda: Boolean(ndaInput?.checked),
    });

    setTicket(created.ticket);
    setSent(true);
  };

  const reset = () => {
    setSent(false);
  };

  /** CTA principal: vuelve al formulario y enfoca el primer campo. */
  const focusForm = () => {
    if (!sent) {
      document.getElementById('contact-name')?.focus();
      return;
    }
    setSent(false);
    window.setTimeout(() => document.getElementById('contact-name')?.focus(), 320);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400';

  return (
    <section className="w-full bg-[#f8f9ff] py-20 lg:py-24 border-t border-slate-200/80 text-center" id="contacto">
      <div className="w-full px-4 sm:px-8 max-w-4xl mx-auto">
        <Reveal>
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {d.contact.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-4 font-bold">
            {d.contact.title}
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {d.contact.intro}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-2xl mx-auto mt-10 text-left">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-name">
                      {d.contact.fields.name} <span className="text-blue-600">*</span>
                    </label>
                    <input className={inputClass} id="contact-name" name="name" placeholder={d.contact.placeholders.name} required type="text" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-email">
                      {d.contact.fields.email} <span className="text-blue-600">*</span>
                    </label>
                    <input className={inputClass} id="contact-email" name="email" placeholder={d.contact.placeholders.email} required type="email" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-company">
                      {d.contact.fields.company}
                    </label>
                    <input className={inputClass} id="contact-company" name="company" placeholder={d.contact.placeholders.company} type="text" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-budget">
                      {d.contact.fields.budget}
                    </label>
                    <select className={`${inputClass} cursor-pointer`} id="contact-budget" name="budget" defaultValue="18000-40000">
                      {BUDGETS.map((value, i) => (
                        <option key={value} value={value}>
                          {d.contact.budgets[i]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    {d.contact.fields.type}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PROJECT_TYPES.map((type, i) => (
                      <label
                        key={type}
                        className="flex items-center gap-1.5 p-2 rounded-lg border border-slate-200 hover:border-blue-300 bg-slate-50 text-slate-700 cursor-pointer text-xs transition-all"
                      >
                        <input
                          className="text-blue-600 focus:ring-0"
                          name="project_type"
                          type="radio"
                          value={type}
                          defaultChecked={i === 0}
                        />
                        <span className="truncate">{d.contact.types[type]}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-message">
                    {d.contact.fields.message} <span className="text-blue-600">*</span>
                  </label>
                  <textarea
                    className={inputClass}
                    id="contact-message"
                    name="message"
                    placeholder={d.contact.placeholders.message}
                    required
                    rows={4}
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <input defaultChecked className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-0 cursor-pointer" id="contact-nda" type="checkbox" />
                  <label className="text-xs text-slate-600 select-none cursor-pointer leading-relaxed" htmlFor="contact-nda">
                    {d.contact.nda}
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                    type="submit"
                  >
                    <span>{d.contact.submit}</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>

                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] hover:bg-[#1fbc5b] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg shadow-[#25D366]/30 transition-all"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                      <span>{d.contact.whatsapp}</span>
                    </a>
                  )}
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl border border-blue-200 shadow-xl p-8 sm:p-10 text-center"
              >
                <div className="w-14 h-14 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-3xl">check_circle</span>
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-blue-600 font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full inline-block">
                  {d.contact.success.badge}
                </span>
                <h3 className="font-headline-sm text-2xl uppercase text-slate-900 font-bold mt-3">
                  {d.contact.success.ticket} <span className="text-blue-600 font-mono">{ticket}</span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 max-w-md mx-auto leading-relaxed">
                  {d.contact.success.text}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap justify-center items-center gap-4">
                  <button
                    onClick={reset}
                    className="px-6 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {d.contact.success.again}
                  </button>
                  <a className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-colors" href="#galeria">
                    {d.contact.success.explore}
                  </a>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1fbc5b] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      {d.contact.success.wa}
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={focusForm}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg shadow-blue-600/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            {d.contact.ctaStart}
          </button>
          <a
            className="px-8 py-3.5 bg-white text-slate-700 hover:text-blue-600 border border-slate-300 font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-slate-50 transition-all shadow-sm"
            href="#galeria"
          >
            {d.contact.ctaCases}
          </a>
        </div>
      </div>
    </section>
  );
}
