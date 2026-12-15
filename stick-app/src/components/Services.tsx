import { Reveal } from './Reveal';
import { useSite } from '../store/site';
import { es, tx, txFields, useDict, useLang } from '../i18n';
import { COUNTRIES } from '../data';
import { SITE_URL, useJsonLd } from '../seo';

/** Tonos del icono por posición (mismo reparto que el diseño original). */
const SERVICE_TONES = [
  'bg-blue-50 border-blue-100 text-blue-600',
  'bg-sky-50 border-sky-100 text-sky-600',
  'bg-indigo-50 border-indigo-100 text-indigo-600',
  'bg-blue-50 border-blue-100 text-blue-600',
];

export function Services() {
  const site = useSite();
  const d = useDict();
  const lang = useLang();
  const { eyebrow, title, intro } = site.services;
  const services = site.services.items.filter((s) => s.enabled);

  // Categoría del servicio en el idioma activo (schema.org `serviceType`).
  const serviceType =
    lang === 'en'
      ? 'Software development & cloud architecture'
      : lang === 'pt'
        ? 'Desenvolvimento de software e arquitetura cloud'
        : 'Desarrollo de software y arquitectura cloud';

  // Encabezado traducido solo si el panel no lo ha editado
  const head = {
    eyebrow: tx(eyebrow, es.services.eyebrow, d.services.eyebrow),
    title: tx(title, es.services.title, d.services.title),
    intro: tx(intro, es.services.intro, d.services.intro),
  };

  // Capacidades ya traducidas campo a campo: alimentan tanto el marcado como
  // los datos estructurados (el schema debe describir lo que realmente se ve).
  const items = services.map((service) =>
    txFields(
      service,
      es.services.items[service.title] as Record<string, unknown> | undefined,
      d.services.items[service.title] as Record<string, unknown> | undefined,
    ),
  );

  // Datos estructurados: oferta de servicios de la organización, con el mismo
  // catálogo (y el mismo idioma) que muestra la sección. Si todas las
  // capacidades están ocultas, `useJsonLd(null, …)` retira el bloque.
  useJsonLd(
    items.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: head.title,
          serviceType,
          description: head.intro,
          provider: {
            '@type': 'Organization',
            name: 'Blue Codes',
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/images/logos/bluecode-logo.png`,
          },
          areaServed: COUNTRIES.map((c) => c.name),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: head.title,
            itemListElement: items.map((item, i) => ({
              '@type': 'Offer',
              position: i + 1,
              itemOffered: {
                '@type': 'Service',
                name: item.title,
                description: item.text,
                keywords: item.tags.join(', '),
              },
            })),
          },
        }
      : null,
    'service',
  );

  // Sin capacidades visibles no pintamos la sección.
  if (services.length === 0) return null;

  return (
    <section className="w-full py-20 lg:py-28 relative bg-[#f8f9ff]" id="servicios">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Reveal className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {head.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {head.title}
          </h2>
          <p className="font-body-lg text-slate-600 mt-4 leading-relaxed">{head.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, i) => {
            return (
              <Reveal key={item.id} delay={Math.min(i * 0.08, 0.4)}>
                <div className="h-full p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${SERVICE_TONES[i % SERVICE_TONES.length]}`}
                  >
                    <span className="material-symbols-outlined text-[26px]">{item.icon}</span>
                  </div>
                  <h3 className="font-headline-md text-2xl uppercase text-slate-900 tracking-wide font-semibold">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-slate-600 mt-3 leading-relaxed">{item.text}</p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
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
