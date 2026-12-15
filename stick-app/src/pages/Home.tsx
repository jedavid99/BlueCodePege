import type { ComponentType } from 'react';
import { Nav } from '../components/Nav';
import { Hero } from '../components/Hero';
import { Clients } from '../components/Clients';
import { Services } from '../components/Services';
import { Coverage } from '../components/Coverage';
import { Gallery } from '../components/Gallery';
import { Cases } from '../components/Cases';
import { Process } from '../components/Process';
import { Pricing } from '../components/Pricing';
import { Team } from '../components/Team';
import { Faq } from '../components/Faq';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { WhatsAppFab } from '../components/WhatsAppFab';
import { useSite } from '../store/site';
import { useLang } from '../i18n';
import { SITE_URL, useJsonLd, useSeo } from '../seo';

/** id de sección → componente que la renderiza. */
const SECTION_COMPONENTS: Record<string, ComponentType> = {
  inicio: Hero,
  clientes: Clients,
  servicios: Services,
  cobertura: Coverage,
  galeria: Gallery,
  casos: Cases,
  proceso: Process,
  tarifas: Pricing,
  equipo: Team,
  faq: Faq,
  contacto: Contact,
};

export function Home() {
  const site = useSite();
  const lang = useLang();

  useSeo({
    title: 'Desarrollo de Software y Arquitectura Cloud',
    description:
      'Estudio de desarrollo de software y arquitectura cloud: creamos SaaS, apps y plataformas de misión crítica a medida. Pide tu blueprint técnico sin compromiso.',
    path: '/',
    lang,
  });

  // Datos estructurados: identidad del sitio para Google (Organization + WebSite).
  // Se reescriben si cambian las redes configuradas en el panel.
  const socials = site.socials.filter((s) => s.enabled && s.href.trim() !== '').map((s) => s.href);
  useJsonLd(
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Blue Codes',
      alternateName: site.brand.main,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logos/bluecode-logo.png`,
      description:
        'Estudio de desarrollo de software y arquitectura cloud: SaaS, apps y plataformas de misión crítica a medida.',
      sameAs: socials,
    },
    'organization',
  );
  useJsonLd(
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Blue Codes',
      url: `${SITE_URL}/`,
      inLanguage: ['es', 'en', 'pt'],
    },
    'website',
  );

  // Secciones en el orden configurado desde el panel, ocultando las desactivadas.
  const visible = site.sections.filter((s) => s.visible && SECTION_COMPONENTS[s.id]);
  const ordered = visible.length > 0 ? visible : site.sections.filter((s) => SECTION_COMPONENTS[s.id]);

  return (
    <div className="bg-[#f8f9ff] text-slate-900 min-h-screen flex flex-col">
      <Nav />

      <main className="flex-1 w-full pt-24 sm:pt-28 bg-[#f8f9ff]">
        <div className="flex flex-col w-full text-slate-900 overflow-hidden">
          {ordered.map((section) => {
            const Section = SECTION_COMPONENTS[section.id];
            return <Section key={section.id} />;
          })}
        </div>
      </main>

      <Footer />

      {/* Botón flotante de WhatsApp (configurable en el panel) */}
      <WhatsAppFab />
    </div>
  );
}
