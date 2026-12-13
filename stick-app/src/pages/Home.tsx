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
