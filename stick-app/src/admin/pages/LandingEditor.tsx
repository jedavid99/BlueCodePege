import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CATALOG_PHASES,
  CATALOG_PLANS,
  CATALOG_SERVICES,
  DEFAULT_SETTINGS,
  resetSite,
  setSite,
  useSite,
  whatsappHref,
  type MethodPhase,
  type PricePlan,
  type SectionSetting,
  type ServiceItem,
  type SocialLink,
} from '../../store/site';
import { useProjects } from '../store';
import { OrderButtons, Switch, hintClass, inputClass, labelClass, sectionClass, titleClass, move, Combobox } from '../ui';

type Tab = 'portada' | 'servicios' | 'metodologia' | 'tarifas' | 'secciones' | 'redes' | 'whatsapp' | 'marca';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'portada', label: 'Portada', icon: 'image' },
  { id: 'servicios', label: 'Capacidades', icon: 'construction' },
  { id: 'metodologia', label: 'Metodología', icon: 'route' },
  { id: 'tarifas', label: 'Tarifas', icon: 'payments' },
  { id: 'secciones', label: 'Secciones', icon: 'view_agenda' },
  { id: 'redes', label: 'Redes sociales', icon: 'public' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat' },
  { id: 'marca', label: 'Marca y pie', icon: 'palette' },
];

const uid = () => `x-${Math.random().toString(36).slice(2, 7)}`;

const validUrl = (value: string) => /^https?:\/\/\S+\.\S+/i.test(value.trim());

export function LandingEditor() {
  const site = useSite();
  const { notify } = useProjects();
  const [tab, setTab] = useState<Tab>('portada');
  const [word, setWord] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [urlErrors, setUrlErrors] = useState<Record<string, boolean>>({});

  const patchHero = (patch: Partial<typeof site.hero>) => setSite({ hero: { ...site.hero, ...patch } });
  const patchNewsletter = (patch: Partial<typeof site.newsletter>) =>
    setSite({ newsletter: { ...site.newsletter, ...patch } });

  const patchServices = (items: ServiceItem[]) => setSite({ services: { ...site.services, items } });
  const patchMethod = (phases: MethodPhase[]) => setSite({ methodology: { ...site.methodology, phases } });
  const patchPlans = (plans: PricePlan[]) => setSite({ pricing: { ...site.pricing, plans } });

  const setSocials = (socials: SocialLink[]) => setSite({ socials });
  const setSections = (sections: SectionSetting[]) => setSite({ sections });

  const addWord = () => {
    const value = word.trim().toUpperCase();
    if (!value) return;
    if (site.hero.words.includes(value)) {
      notify('Esa palabra ya está en la lista.');
      return;
    }
    patchHero({ words: [...site.hero.words, value] });
    setWord('');
  };

  const updateUrl = (id: string, value: string) => {
    setSocials(site.socials.map((s) => (s.id === id ? { ...s, href: value } : s)));
    setUrlErrors((e) => ({ ...e, [id]: value.trim() !== '' && !validUrl(value) }));
  };

  const navCount = site.sections.filter((s) => s.visible && s.inNav).length;
  const imagesOn = site.heroImages.filter((i) => i.enabled).length;
  const socialsOn = site.socials.filter((s) => s.enabled && s.href.trim() !== '' && validUrl(s.href)).length;

  return (
    <div className="space-y-5">
      {/* Barra de estado + navegación de pestañas */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bloques del editor">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
                tab === t.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
            <span className="material-symbols-outlined text-[15px]">bolt</span>
            Los cambios se aplican solos
          </span>
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            Ver la landing
          </Link>
        </div>
      </div>

      {/* ============ PORTADA ============ */}
      {tab === 'portada' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
          <div className="xl:col-span-2 space-y-5">
            {/* Palabras del typewriter */}
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">keyboard</span>
                Palabras del titular animado
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Son las que se escriben y borran en la portada antes del punto: {site.hero.words.join(' · ')}.
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {site.hero.words.map((w, i) => (
                  <li key={w} className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">
                    <span className="font-mono text-[10px] text-blue-400">{i + 1}</span>
                    {w}
                    <button
                      type="button"
                      onClick={() => patchHero({ words: site.hero.words.filter((x) => x !== w) })}
                      className="w-5 h-5 rounded-full flex items-center justify-center text-blue-500 hover:bg-blue-100 hover:text-blue-800"
                      aria-label={`Quitar ${w}`}
                    >
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex gap-2">
                <input
                  className={inputClass}
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addWord();
                    }
                  }}
                  placeholder="Escribe una palabra y pulsa Intro"
                  aria-label="Nueva palabra del titular"
                />
                <button
                  type="button"
                  onClick={addWord}
                  className="px-4 rounded-lg bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                >
                  Añadir
                </button>
              </div>
            </section>

            {/* Titular + textos */}
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">title</span>
                Titular y textos
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="hero-line2">
                    Segunda línea
                  </label>
                  <input id="hero-line2" className={inputClass} value={site.hero.line2} onChange={(e) => patchHero({ line2: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="hero-line3">
                    Tercera línea (con degradado)
                  </label>
                  <input id="hero-line3" className={inputClass} value={site.hero.line3} onChange={(e) => patchHero({ line3: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="hero-subtitle">
                    Párrafo de entrada
                  </label>
                  <textarea
                    id="hero-subtitle"
                    rows={3}
                    className={inputClass}
                    value={site.hero.subtitle}
                    onChange={(e) => patchHero({ subtitle: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="hero-note">
                    Nota bajo los botones
                  </label>
                  <input id="hero-note" className={inputClass} value={site.hero.note} onChange={(e) => patchHero({ note: e.target.value })} />
                </div>
              </div>
            </section>

            {/* Botones */}
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">smart_button</span>
                Botones de acción
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="cta1-label">Botón principal · texto</label>
                  <input
                    id="cta1-label"
                    className={inputClass}
                    value={site.hero.ctaPrimary.label}
                    onChange={(e) => patchHero({ ctaPrimary: { ...site.hero.ctaPrimary, label: e.target.value } })}
                  />
                  <label className={`${labelClass} mt-3`} htmlFor="cta1-href">Destino</label>
                  <input
                    id="cta1-href"
                    className={inputClass}
                    value={site.hero.ctaPrimary.href}
                    onChange={(e) => patchHero({ ctaPrimary: { ...site.hero.ctaPrimary, href: e.target.value } })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="cta2-label">Botón secundario · texto</label>
                  <input
                    id="cta2-label"
                    className={inputClass}
                    value={site.hero.ctaSecondary.label}
                    onChange={(e) => patchHero({ ctaSecondary: { ...site.hero.ctaSecondary, label: e.target.value } })}
                  />
                  <label className={`${labelClass} mt-3`} htmlFor="cta2-href">Destino</label>
                  <input
                    id="cta2-href"
                    className={inputClass}
                    value={site.hero.ctaSecondary.href}
                    onChange={(e) => patchHero({ ctaSecondary: { ...site.hero.ctaSecondary, href: e.target.value } })}
                  />
                </div>
              </div>
              <p className={hintClass}>Usa anclas (#contacto, #galeria) o URLs completas (https://…).</p>
            </section>

            {/* Animación */}
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">animation</span>
                Velocidad de la animación
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="hero-speed">
                    Escritura: {site.hero.speed} ms por carácter
                  </label>
                  <input
                    id="hero-speed"
                    type="range"
                    min={40}
                    max={260}
                    step={10}
                    value={site.hero.speed}
                    onChange={(e) => patchHero({ speed: Number(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400"><span>rápido</span><span>lento</span></div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="hero-pause">
                    Pausa final: {(site.hero.pause / 1000).toFixed(1)} s
                  </label>
                  <input
                    id="hero-pause"
                    type="range"
                    min={600}
                    max={5000}
                    step={100}
                    value={site.hero.pause}
                    onChange={(e) => patchHero({ pause: Number(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400"><span>0,6 s</span><span>5 s</span></div>
                </div>
              </div>
            </section>
          </div>

          {/* Imágenes de portada */}
          <aside className="space-y-4">
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">photo_library</span>
                Orden de las imágenes
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Este es el orden en el que aparecen en el carrusel de fondo de la portada. Sube, baja o esconde las que
                no quieras ({imagesOn} de {site.heroImages.length} visibles).
              </p>

              <ol className="mt-4 space-y-2">
                {site.heroImages.map((img, i) => (
                  <li
                    key={img.id}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${
                      img.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-dashed border-slate-200 opacity-70'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 ${img.enabled ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>
                      {i + 1}
                    </span>
                    <img src={img.src} alt="" className="w-16 h-11 rounded-md object-cover border border-slate-200 bg-white shrink-0" />
                    <div className="min-w-0 flex-1">
                      <input
                        className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none text-xs font-semibold text-slate-700 px-0 py-0.5"
                        value={img.alt}
                        onChange={(e) =>
                          setSite({ heroImages: site.heroImages.map((x) => (x.id === img.id ? { ...x, alt: e.target.value } : x)) })
                        }
                        aria-label="Texto alternativo de la imagen"
                      />
                      <p className="text-[11px] text-slate-400 truncate">{img.src}</p>
                    </div>
                    <OrderButtons
                      label={`imagen ${i + 1}`}
                      onUp={() => setSite({ heroImages: move(site.heroImages, i, -1) })}
                      onDown={() => setSite({ heroImages: move(site.heroImages, i, 1) })}
                      disabledUp={i === 0}
                      disabledDown={i === site.heroImages.length - 1}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSite({ heroImages: site.heroImages.map((x) => (x.id === img.id ? { ...x, enabled: !x.enabled } : x)) })
                      }
                      aria-pressed={img.enabled}
                      aria-label={`${img.enabled ? 'Ocultar' : 'Mostrar'} ${img.alt}`}
                      title={img.enabled ? 'Ocultar' : 'Mostrar'}
                      className={`w-8 h-8 rounded-md flex items-center justify-center border transition-colors ${
                        img.enabled
                          ? 'border-blue-200 text-blue-600 bg-blue-50 hover:bg-blue-100'
                          : 'border-slate-200 text-slate-400 bg-white hover:text-slate-600'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">{img.enabled ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500">Se repiten en bucle continuo, por eso el orden importa.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSite({ heroImages: DEFAULT_SETTINGS.heroImages });
                    notify('Orden de portada restaurado.');
                  }}
                  className="text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
                >
                  Orden original
                </button>
              </div>
            </section>
          </aside>
        </div>
      )}

      {/* ============ SECCIONES ============ */}
      {tab === 'secciones' && (
        <section className={sectionClass}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">view_agenda</span>
                Orden y visibilidad de secciones
              </h2>
              <p className="mt-2 text-sm text-slate-500 max-w-2xl">
                El orden de esta lista es el orden en que se pintan en la landing. «Navegación» decide cuáles aparecen
                en la barra superior.
              </p>
            </div>
            <span className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider border ${navCount === 0 ? 'bg-red-50 border-red-200 text-red-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
              {navCount} enlaces en la nav
            </span>
          </div>

          <ol className="mt-5 space-y-2">
            {site.sections.map((section, i) => (
              <li
                key={section.id}
                className={`flex flex-wrap items-center gap-3 p-3 rounded-xl border ${
                  section.visible ? 'bg-white border-slate-200' : 'bg-slate-50 border-dashed border-slate-200'
                }`}
              >
                <span className={`w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 ${section.visible ? 'bg-slate-900 text-white' : 'bg-slate-300 text-slate-600'}`}>
                  {i + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <input
                    className="w-full sm:max-w-[220px] bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none text-sm font-bold text-slate-800 px-0 py-0.5"
                    value={section.label}
                    onChange={(e) =>
                      setSections(site.sections.map((s) => (s.id === section.id ? { ...s, label: e.target.value } : s)))
                    }
                    aria-label={`Nombre de la sección ${section.label}`}
                  />
                  <p className="text-[11px] font-mono text-slate-400">{section.anchor}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={section.visible}
                      onChange={() =>
                        setSections(
                          site.sections.map((s) => (s.id === section.id ? { ...s, visible: !s.visible, inNav: s.visible ? s.inNav : false } : s)),
                        )
                      }
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    Visible
                  </label>

                  <label className={`flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer ${section.visible ? '' : 'opacity-40'}`}>
                    <input
                      type="checkbox"
                      checked={section.inNav}
                      disabled={!section.visible}
                      onChange={() => setSections(site.sections.map((s) => (s.id === section.id ? { ...s, inNav: !s.inNav } : s)))}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:cursor-not-allowed"
                    />
                    Navegación
                  </label>
                </div>

                <OrderButtons
                  label={`sección ${section.label}`}
                  onUp={() => setSections(move(site.sections, i, -1))}
                  onDown={() => setSections(move(site.sections, i, 1))}
                  disabledUp={i === 0}
                  disabledDown={i === site.sections.length - 1}
                />
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* ============ REDES ============ */}
      {tab === 'redes' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
          <section className={`${sectionClass} xl:col-span-2`}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">public</span>
              Redes sociales del pie
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Aquí van las URLs reales de vuestros perfiles. Se muestran las {socialsOn} que tengan enlace válido.
            </p>

            <ul className="mt-5 space-y-3">
              {site.socials.map((social, i) => (
                <li key={social.id} className="p-3.5 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        social.enabled ? 'bg-slate-900 border-slate-900 text-white' : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                        <path d={social.path} />
                      </svg>
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-bold text-slate-900">{social.label}</p>
                        <span className="flex items-center gap-2">
                          <OrderButtons
                            label={`red ${social.label}`}
                            onUp={() => setSocials(move(site.socials, i, -1))}
                            onDown={() => setSocials(move(site.socials, i, 1))}
                            disabledUp={i === 0}
                            disabledDown={i === site.socials.length - 1}
                          />
                          <Switch
                            checked={social.enabled}
                            onChange={(v) => setSocials(site.socials.map((s) => (s.id === social.id ? { ...s, enabled: v } : s)))}
                            label=""
                          />
                        </span>
                      </div>

                      <label className="sr-only" htmlFor={`url-${social.id}`}>
                        Enlace de {social.label}
                      </label>
                      <input
                        id={`url-${social.id}`}
                        className={`${inputClass} mt-2 ${urlErrors[social.id] ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                        value={social.href}
                        placeholder="https://…"
                        disabled={!social.enabled}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => updateUrl(social.id, e.target.value)}
                        aria-invalid={Boolean(urlErrors[social.id])}
                      />
                      {urlErrors[social.id] ? (
                        <p className="mt-1.5 text-xs text-red-600">Ese enlace debe empezar por https:// y apuntar a un dominio.</p>
                      ) : (
                        <p className={hintClass}>Se abre en pestaña nueva y con rel="noreferrer".</p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Previsualización del pie */}
          <aside className="space-y-4">
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                Así se verá
              </h2>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center gap-2" aria-label="Vista previa de redes">
                  {site.socials
                    .filter((s) => s.enabled && s.href.trim() !== '' && validUrl(s.href))
                    .map((s) => (
                      <span
                        key={s.id}
                        className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center shadow-sm"
                        title={s.label}
                      >
                        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                          <path d={s.path} />
                        </svg>
                      </span>
                    ))}
                  <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">mail</span>
                  </span>
                </div>
                <p className="mt-3 text-[11px] text-slate-500">
                  {socialsOn} de {site.socials.length} redes visibles · el botón de correo siempre está.
                </p>
              </div>
            </section>
          </aside>
        </div>
      )}

      {/* ============ MARCA Y PIE ============ */}
      {tab === 'marca' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">branding_watermark</span>
              Marca
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="brand-main">Nombre</label>
                <input id="brand-main" className={inputClass} value={site.brand.main} onChange={(e) => setSite({ brand: { ...site.brand, main: e.target.value } })} />
              </div>
              <div>
                <label className={labelClass} htmlFor="brand-accent">Segunda palabra (en azul)</label>
                <input id="brand-accent" className={inputClass} value={site.brand.accent} onChange={(e) => setSite({ brand: { ...site.brand, accent: e.target.value } })} />
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="font-headline-sm text-2xl uppercase tracking-wider text-slate-900 font-bold">
                {site.brand.main}
                <span className="text-blue-600"> {site.brand.accent}</span>
              </span>
              <p className="mt-1 text-[11px] text-slate-500">Vista previa en la navegación y en el pie</p>
            </div>

            <div className="mt-5">
              <label className={labelClass} htmlFor="tagline">Descripción bajo la marca (pie)</label>
              <textarea id="tagline" rows={3} className={inputClass} value={site.tagline} onChange={(e) => setSite({ tagline: e.target.value })} />
            </div>

            <div className="mt-4">
              <label className={labelClass} htmlFor="copyright">Pie de página</label>
              <input id="copyright" className={inputClass} value={site.copyright} onChange={(e) => setSite({ copyright: e.target.value })} />
            </div>
          </section>

          <div className="space-y-5">
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                Botón de la navegación
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="navcta-label">Texto</label>
                  <input id="navcta-label" className={inputClass} value={site.navCta.label} onChange={(e) => setSite({ navCta: { ...site.navCta, label: e.target.value } })} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="navcta-href">Destino</label>
                  <input id="navcta-href" className={inputClass} value={site.navCta.href} onChange={(e) => setSite({ navCta: { ...site.navCta, href: e.target.value } })} />
                </div>
              </div>
            </section>

            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">mail</span>
                Newsletter del pie
              </h2>

              <div className="divide-y divide-slate-100">
                <Switch
                  label="Mostrar la suscripción"
                  hint="Si la desactivas, la columna de la marca ocupa su hueco."
                  checked={site.newsletter.enabled}
                  onChange={(v) => patchNewsletter({ enabled: v })}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4">
                <div>
                  <label className={labelClass} htmlFor="nl-title">Título</label>
                  <input id="nl-title" className={inputClass} value={site.newsletter.title} onChange={(e) => patchNewsletter({ title: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="nl-text">Descripción</label>
                  <textarea id="nl-text" rows={2} className={inputClass} value={site.newsletter.text} onChange={(e) => patchNewsletter({ text: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="nl-button">Texto del botón</label>
                  <input id="nl-button" className={inputClass} value={site.newsletter.button} onChange={(e) => patchNewsletter({ button: e.target.value })} />
                </div>
              </div>
            </section>

            {/* Restablecer */}
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                Diseño original
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Vuelve al diseño de partida: textos, orden de portada, secciones y redes por defecto.
              </p>

              {confirmReset ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      resetSite();
                      setConfirmReset(false);
                      notify('Landing restaurada al diseño original.');
                    }}
                    className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors"
                  >
                    Sí, restaurar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-600 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="mt-4 px-4 py-2.5 rounded-lg border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider hover:bg-red-50 transition-colors"
                >
                  Restaurar diseño
                </button>
              )}
            </section>
          </div>
        </div>
      )}

      {/* ============ CAPACIDADES TÉCNICAS ============ */}
      {tab === 'servicios' && (
        <div className="space-y-5">
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">construction</span>
              Encabezado de Capacidades Técnicas
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass} htmlFor="sv-eyebrow">Antetítulo</label>
                <input
                  id="sv-eyebrow"
                  className={inputClass}
                  value={site.services.eyebrow}
                  onChange={(e) => setSite({ services: { ...site.services, eyebrow: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="sv-title">Título</label>
                <input
                  id="sv-title"
                  className={inputClass}
                  value={site.services.title}
                  onChange={(e) => setSite({ services: { ...site.services, title: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelClass} htmlFor="sv-intro">Párrafo de entrada</label>
                <textarea
                  id="sv-intro"
                  rows={2}
                  className={inputClass}
                  value={site.services.intro}
                  onChange={(e) => setSite({ services: { ...site.services, intro: e.target.value } })}
                />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
            <section className={`${sectionClass} xl:col-span-2`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">dashboard</span>
                  Capacidades ({site.services.items.filter((s) => s.enabled).length} de {site.services.items.length} visibles)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    patchServices([...site.services.items, { id: uid(), icon: 'lightbulb', title: 'Nueva capacidad', text: 'Describe aquí qué resuelve esta capacidad y cómo la entregamos.', tags: [], enabled: true }]);
                    notify('Capacidad añadida en blanco.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                  En blanco
                </button>
              </div>

              <ol className="mt-4 space-y-3">
                {site.services.items.map((item, i) => (
                  <li
                    key={item.id}
                    className={`rounded-xl border p-4 ${item.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-dashed border-slate-200'}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${item.enabled ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>
                        {i + 1}
                      </span>
                      <input
                        className="flex-1 min-w-[160px] bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none text-sm font-bold text-slate-800 px-0 py-0.5"
                        value={item.title}
                        onChange={(e) => patchServices(site.services.items.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x)))}
                        aria-label={`Título de la capacidad ${i + 1}`}
                      />
                      <OrderButtons
                        label={`capacidad ${item.title}`}
                        onUp={() => patchServices(move(site.services.items, i, -1))}
                        onDown={() => patchServices(move(site.services.items, i, 1))}
                        disabledUp={i === 0}
                        disabledDown={i === site.services.items.length - 1}
                      />
                      <Switch
                        label=""
                        checked={item.enabled}
                        onChange={(v) => patchServices(site.services.items.map((x) => (x.id === item.id ? { ...x, enabled: v } : x)))}
                      />
                      <button
                        type="button"
                        onClick={() => patchServices(site.services.items.filter((x) => x.id !== item.id))}
                        aria-label={`Eliminar ${item.title}`}
                        className="w-8 h-8 rounded-md border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <label className={labelClass} htmlFor={`sv-icon-${item.id}`}>Icono</label>
                        <input
                          id={`sv-icon-${item.id}`}
                          className={inputClass}
                          value={item.icon}
                          onChange={(e) => patchServices(site.services.items.map((x) => (x.id === item.id ? { ...x, icon: e.target.value } : x)))}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelClass} htmlFor={`sv-tags-${item.id}`}>Etiquetas (separadas por coma)</label>
                        <input
                          id={`sv-tags-${item.id}`}
                          className={inputClass}
                          value={item.tags.join(', ')}
                          onChange={(e) =>
                            patchServices(
                              site.services.items.map((x) =>
                                x.id === item.id
                                  ? { ...x, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) }
                                  : x,
                              ),
                            )
                          }
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label className={labelClass} htmlFor={`sv-text-${item.id}`}>Descripción</label>
                        <textarea
                          id={`sv-text-${item.id}`}
                          rows={3}
                          className={inputClass}
                          value={item.text}
                          onChange={(e) => patchServices(site.services.items.map((x) => (x.id === item.id ? { ...x, text: e.target.value } : x)))}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="space-y-4">
              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">search</span>
                  Añadir desde el catálogo
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Busca entre las capacidades ya redactadas y añádela con un clic. Después edita el texto si quieres.
                </p>
                <div className="mt-4">
                  <Combobox
                    placeholder="Buscar capacidad…"
                    options={CATALOG_SERVICES.map((c, i) => ({
                      key: String(i),
                      title: c.title,
                      subtitle: c.text,
                      icon: c.icon,
                    }))}
                    onSelect={(key) => {
                      const picked = CATALOG_SERVICES[Number(key)];
                      patchServices([...site.services.items, { ...picked, id: uid(), enabled: true }]);
                      notify(`«${picked.title}» añadida a la landing.`);
                    }}
                  />
                </div>
                <p className={hintClass}>Enter añade la primera coincidencia.</p>
              </section>

              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  En la web
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Las capacidades ocultas no se pintan. Si ocultas todas, la sección desaparece por completo.
                </p>
                <p className="mt-3 text-xs text-slate-400">Vista previa del encabezado:</p>
                <p className="mt-1 text-sm font-bold text-slate-800">{site.services.title}</p>
              </section>
            </aside>
          </div>
        </div>
      )}

      {/* ============ METODOLOGÍA ============ */}
      {tab === 'metodologia' && (
        <div className="space-y-5">
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">route</span>
              Encabezado de Nuestra Metodología
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass} htmlFor="mt-eyebrow">Antetítulo</label>
                <input
                  id="mt-eyebrow"
                  className={inputClass}
                  value={site.methodology.eyebrow}
                  onChange={(e) => setSite({ methodology: { ...site.methodology, eyebrow: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="mt-title">Título</label>
                <input
                  id="mt-title"
                  className={inputClass}
                  value={site.methodology.title}
                  onChange={(e) => setSite({ methodology: { ...site.methodology, title: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelClass} htmlFor="mt-intro">Párrafo de entrada</label>
                <textarea
                  id="mt-intro"
                  rows={2}
                  className={inputClass}
                  value={site.methodology.intro}
                  onChange={(e) => setSite({ methodology: { ...site.methodology, intro: e.target.value } })}
                />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
            <section className={`${sectionClass} xl:col-span-2`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">flag</span>
                  Fases ({site.methodology.phases.filter((p) => p.enabled).length} de {site.methodology.phases.length} visibles)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    patchMethod([
                      ...site.methodology.phases,
                      { id: uid(), num: String(site.methodology.phases.length + 1).padStart(2, '0'), title: 'Nueva fase', text: 'Describe qué ocurre en esta fase del proyecto.', deliverable: 'Entregable por definir', enabled: true },
                    ]);
                    notify('Fase añadida en blanco.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                  En blanco
                </button>
              </div>

              <ol className="mt-4 space-y-3">
                {site.methodology.phases.map((phase, i) => (
                  <li
                    key={phase.id}
                    className={`rounded-xl border p-4 ${phase.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-dashed border-slate-200'}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        className="w-14 text-center bg-slate-50 border border-slate-200 rounded-md px-2 py-1.5 text-xs font-mono font-bold text-blue-600 focus:outline-none focus:border-blue-500"
                        value={phase.num}
                        maxLength={3}
                        onChange={(e) => patchMethod(site.methodology.phases.map((x) => (x.id === phase.id ? { ...x, num: e.target.value } : x)))}
                        aria-label={`Número de la fase ${i + 1}`}
                      />
                      <input
                        className="flex-1 min-w-[160px] bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none text-sm font-bold text-slate-800 px-0 py-0.5"
                        value={phase.title}
                        onChange={(e) => patchMethod(site.methodology.phases.map((x) => (x.id === phase.id ? { ...x, title: e.target.value } : x)))}
                        aria-label={`Título de la fase ${i + 1}`}
                      />
                      <OrderButtons
                        label={`fase ${phase.title}`}
                        onUp={() => patchMethod(move(site.methodology.phases, i, -1))}
                        onDown={() => patchMethod(move(site.methodology.phases, i, 1))}
                        disabledUp={i === 0}
                        disabledDown={i === site.methodology.phases.length - 1}
                      />
                      <Switch
                        label=""
                        checked={phase.enabled}
                        onChange={(v) => patchMethod(site.methodology.phases.map((x) => (x.id === phase.id ? { ...x, enabled: v } : x)))}
                      />
                      <button
                        type="button"
                        onClick={() => patchMethod(site.methodology.phases.filter((x) => x.id !== phase.id))}
                        aria-label={`Eliminar ${phase.title}`}
                        className="w-8 h-8 rounded-md border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3">
                      <div>
                        <label className={labelClass} htmlFor={`mt-text-${phase.id}`}>Descripción</label>
                        <textarea
                          id={`mt-text-${phase.id}`}
                          rows={3}
                          className={inputClass}
                          value={phase.text}
                          onChange={(e) => patchMethod(site.methodology.phases.map((x) => (x.id === phase.id ? { ...x, text: e.target.value } : x)))}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`mt-del-${phase.id}`}>Entregable de la fase</label>
                        <input
                          id={`mt-del-${phase.id}`}
                          className={inputClass}
                          value={phase.deliverable}
                          onChange={(e) => patchMethod(site.methodology.phases.map((x) => (x.id === phase.id ? { ...x, deliverable: e.target.value } : x)))}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="space-y-4">
              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">search</span>
                  Añadir desde el catálogo
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Fases ya redactadas para distintos tipos de encargo: auditoría, traspaso, endurecimiento…
                </p>
                <div className="mt-4">
                  <Combobox
                    placeholder="Buscar fase…"
                    options={CATALOG_PHASES.map((c, i) => ({ key: String(i), title: `${c.num} · ${c.title}`, subtitle: c.text, icon: 'flag' }))}
                    onSelect={(key) => {
                      const picked = CATALOG_PHASES[Number(key)];
                      patchMethod([...site.methodology.phases, { ...picked, id: uid(), enabled: true }]);
                      notify(`Fase «${picked.title}» añadida.`);
                    }}
                  />
                </div>
              </section>

              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  Recomendación
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Cuatro fases es lo que mejor se lee en la rejilla de la landing. Por encima de seis, las columnas se
                  estrechan: oculta las que no quieras publicar.
                </p>
              </section>
            </aside>
          </div>
        </div>
      )}

      {/* ============ TARIFAS ============ */}
      {tab === 'tarifas' && (
        <div className="space-y-5">
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">payments</span>
              Encabezado de Modelos de Inversión
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass} htmlFor="pr-eyebrow">Antetítulo</label>
                <input
                  id="pr-eyebrow"
                  className={inputClass}
                  value={site.pricing.eyebrow}
                  onChange={(e) => setSite({ pricing: { ...site.pricing, eyebrow: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="pr-title">Título</label>
                <input
                  id="pr-title"
                  className={inputClass}
                  value={site.pricing.title}
                  onChange={(e) => setSite({ pricing: { ...site.pricing, title: e.target.value } })}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelClass} htmlFor="pr-intro">Párrafo de entrada</label>
                <textarea
                  id="pr-intro"
                  rows={2}
                  className={inputClass}
                  value={site.pricing.intro}
                  onChange={(e) => setSite({ pricing: { ...site.pricing, intro: e.target.value } })}
                />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
            <section className={`${sectionClass} xl:col-span-2`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">sell</span>
                  Planes ({site.pricing.plans.filter((p) => p.enabled).length} de {site.pricing.plans.length} visibles)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    patchPlans([
                      ...site.pricing.plans,
                      { id: uid(), duration: 'Sin plazo', title: 'Nuevo modelo', desc: 'Describe para quién es este modelo de inversión.', minUsd: 5000, maxUsd: 10000, note: 'Orientativo', features: ['Primer entregable', 'Seguimiento quincenal'], cta: 'Hablar con el equipo', featured: false, enabled: true },
                    ]);
                    notify('Plan añadido en blanco.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                  En blanco
                </button>
              </div>

              <ol className="mt-4 space-y-3">
                {site.pricing.plans.map((plan, i) => (
                  <li
                    key={plan.id}
                    className={`rounded-xl border p-4 ${plan.enabled ? (plan.featured ? 'bg-blue-50/40 border-blue-300' : 'bg-white border-slate-200') : 'bg-slate-50 border-dashed border-slate-200'}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${plan.featured ? 'bg-blue-600 text-white' : 'bg-slate-700 text-white'}`}>
                        {i + 1}
                      </span>
                      <input
                        className="flex-1 min-w-[160px] bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none text-sm font-bold text-slate-800 px-0 py-0.5"
                        value={plan.title}
                        onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, title: e.target.value } : x)))}
                        aria-label={`Nombre del plan ${i + 1}`}
                      />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {plan.featured ? 'Destacado' : 'Estándar'}
                      </span>
                      <OrderButtons
                        label={`plan ${plan.title}`}
                        onUp={() => patchPlans(move(site.pricing.plans, i, -1))}
                        onDown={() => patchPlans(move(site.pricing.plans, i, 1))}
                        disabledUp={i === 0}
                        disabledDown={i === site.pricing.plans.length - 1}
                      />
                      <Switch
                        label=""
                        checked={plan.enabled}
                        onChange={(v) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, enabled: v } : x)))}
                      />
                      <button
                        type="button"
                        onClick={() => patchPlans(site.pricing.plans.filter((x) => x.id !== plan.id))}
                        aria-label={`Eliminar ${plan.title}`}
                        className="w-8 h-8 rounded-md border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`pr-dur-${plan.id}`}>Duración</label>
                        <input
                          id={`pr-dur-${plan.id}`}
                          className={inputClass}
                          value={plan.duration}
                          onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, duration: e.target.value } : x)))}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`pr-note-${plan.id}`}>Nota bajo el precio</label>
                        <input
                          id={`pr-note-${plan.id}`}
                          className={inputClass}
                          value={plan.note}
                          onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, note: e.target.value } : x)))}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`pr-cta-${plan.id}`}>Botón</label>
                        <input
                          id={`pr-cta-${plan.id}`}
                          className={inputClass}
                          value={plan.cta}
                          onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, cta: e.target.value } : x)))}
                        />
                      </div>

                      <div>
                        <label className={labelClass} htmlFor={`pr-min-${plan.id}`}>Desde (USD)</label>
                        <input
                          id={`pr-min-${plan.id}`}
                          type="number"
                          min={0}
                          step={500}
                          className={inputClass}
                          value={plan.minUsd}
                          onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, minUsd: Number(e.target.value) } : x)))}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`pr-max-${plan.id}`}>Hasta (USD)</label>
                        <input
                          id={`pr-max-${plan.id}`}
                          type="number"
                          min={0}
                          step={500}
                          className={inputClass}
                          value={plan.maxUsd ?? ''}
                          placeholder="Vacío = «Desde X+»"
                          onChange={(e) =>
                            patchPlans(
                              site.pricing.plans.map((x) =>
                                x.id === plan.id ? { ...x, maxUsd: e.target.value === '' ? null : Number(e.target.value) } : x,
                              ),
                            )
                          }
                        />
                      </div>
                      <div className="sm:col-span-2 flex items-end pb-2">
                        <Switch
                          label="Destacado (azul y con insignia)"
                          checked={plan.featured}
                          onChange={(v) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, featured: v } : x)))}
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label className={labelClass} htmlFor={`pr-desc-${plan.id}`}>Descripción</label>
                        <input
                          id={`pr-desc-${plan.id}`}
                          className={inputClass}
                          value={plan.desc}
                          onChange={(e) => patchPlans(site.pricing.plans.map((x) => (x.id === plan.id ? { ...x, desc: e.target.value } : x)))}
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label className={labelClass} htmlFor={`pr-feat-${plan.id}`}>Incluye (una línea por ventaja)</label>
                        <textarea
                          id={`pr-feat-${plan.id}`}
                          rows={3}
                          className={inputClass}
                          value={plan.features.join('\n')}
                          onChange={(e) =>
                            patchPlans(
                              site.pricing.plans.map((x) =>
                                x.id === plan.id
                                  ? { ...x, features: e.target.value.split('\n').map((f) => f.trim()).filter(Boolean) }
                                  : x,
                              ),
                            )
                          }
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="space-y-4">
              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">search</span>
                  Añadir desde el catálogo
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Modelos de inversión ya redactados con sus rangos: diagnóstico, consultoría, app, plataforma a medida…
                </p>
                <div className="mt-4">
                  <Combobox
                    placeholder="Buscar modelo…"
                    options={CATALOG_PLANS.map((c, i) => ({ key: String(i), title: c.title, subtitle: `${c.duration} · $${c.minUsd.toLocaleString('en-US')} – ${c.maxUsd ? c.maxUsd.toLocaleString('en-US') : '…'}`, icon: 'payments' }))}
                    onSelect={(key) => {
                      const picked = CATALOG_PLANS[Number(key)];
                      patchPlans([...site.pricing.plans, { ...picked, id: uid(), enabled: true, featured: false }]);
                      notify(`Modelo «${picked.title}» añadido.`);
                    }}
                  />
                </div>
              </section>

              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">currency_exchange</span>
                  Divisas
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Los importes se guardan en USD y la web los convierte sola a ARS, BRL, CLP, COP y MXN con el selector
                  que sale sobre las tarjetas.
                </p>
              </section>

              <section className={sectionClass}>
                <h2 className={titleClass}>
                  <span className="material-symbols-outlined text-[16px]">sticky_note_2</span>
                  Nota de transparencia
                </h2>
                <label className={`${labelClass} mt-4`} htmlFor="pr-disc-title">Título</label>
                <input
                  id="pr-disc-title"
                  className={inputClass}
                  value={site.pricing.disclaimerTitle}
                  onChange={(e) => setSite({ pricing: { ...site.pricing, disclaimerTitle: e.target.value } })}
                />
                <label className={`${labelClass} mt-3`} htmlFor="pr-disc-text">Texto</label>
                <textarea
                  id="pr-disc-text"
                  rows={4}
                  className={inputClass}
                  value={site.pricing.disclaimerText}
                  onChange={(e) => setSite({ pricing: { ...site.pricing, disclaimerText: e.target.value } })}
                />
              </section>
            </aside>
          </div>
        </div>
      )}

      {/* ============ WHATSAPP ============ */}
      {tab === 'whatsapp' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
          <section className={`${sectionClass} xl:col-span-2`}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">chat</span>
              Botón de WhatsApp
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Un botón flotante para que el cliente escriba al estudio sin rellenar el formulario. Se muestra en toda la
              landing y junto al botón de enviar del contacto.
            </p>

            <div className="mt-4 divide-y divide-slate-100">
              <Switch
                label="Mostrar el botón"
                hint="Si lo apagas, desaparece el botón flotante y los enlaces de la sección de contacto."
                checked={site.whatsapp.enabled}
                onChange={(v) => setSite({ whatsapp: { ...site.whatsapp, enabled: v } })}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="wa-number">
                  Número con prefijo de país
                </label>
                <input
                  id="wa-number"
                  className={inputClass}
                  value={site.whatsapp.number}
                  onChange={(e) => setSite({ whatsapp: { ...site.whatsapp, number: e.target.value } })}
                  placeholder="5491155550000"
                  inputMode="numeric"
                />
                <p className={hintClass}>Sin + ni espacios: 54 (Argentina), 52 (México), 34 (España)…</p>
              </div>

              <div>
                <label className={labelClass} htmlFor="wa-label">Texto del botón flotante</label>
                <input
                  id="wa-label"
                  className={inputClass}
                  value={site.whatsapp.label}
                  onChange={(e) => setSite({ whatsapp: { ...site.whatsapp, label: e.target.value } })}
                  maxLength={40}
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label className={labelClass} htmlFor="wa-message">
                    Mensaje precargado
                  </label>
                  <span className="text-[11px] font-mono text-slate-400">{site.whatsapp.message.length}/300</span>
                </div>
                <textarea
                  id="wa-message"
                  rows={3}
                  maxLength={300}
                  className={inputClass}
                  value={site.whatsapp.message}
                  onChange={(e) => setSite({ whatsapp: { ...site.whatsapp, message: e.target.value } })}
                />
                <p className={hintClass}>Aparece escrito en el chat; el cliente solo pulsa enviar.</p>
              </div>

              <div className="sm:col-span-2">
                <p className={labelClass}>Posición en pantalla</p>
                <div className="flex gap-2">
                  {(['izquierda', 'derecha'] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setSite({ whatsapp: { ...site.whatsapp, position: pos } })}
                      className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
                        site.whatsapp.position === pos
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                      }`}
                    >
                      Esquina {pos}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">smartphone</span>
                Así se verá
              </h2>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className={`flex ${site.whatsapp.position === 'derecha' ? 'justify-end' : 'justify-start'}`}>
                  <span className="inline-flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)]">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-wider">{site.whatsapp.label || 'WhatsApp'}</span>
                  </span>
                </div>
                <p className="mt-4 text-[11px] text-slate-500">
                  Enlace actual:{' '}
                  <span className="font-mono text-slate-700 break-all">{whatsappHref(site.whatsapp) ?? '— inválido —'}</span>
                </p>
              </div>
            </section>

            <section className={sectionClass}>
              <h2 className={titleClass}>
                <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                Mensaje sugerido
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSite({ whatsapp: { ...site.whatsapp, message: 'Hola Blue Codes 👋 Quiero hablar con el equipo sobre un proyecto.' } });
                  notify('Mensaje precargado restaurado.');
                }}
                className="mt-3 w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                Usar el mensaje de ejemplo
              </button>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
