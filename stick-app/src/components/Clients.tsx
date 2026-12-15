import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from './Reveal';
import { useDict } from '../i18n';

const CLIENTS = [
  { icon: 'account_balance', name: 'NOVA BANK CORP' },
  { icon: 'vital_signs', name: 'VITALIS HEALTH' },
  { icon: 'cloud_sync', name: 'HYPERCLOUD AI' },
  { icon: 'shield_person', name: 'DEFENSE CORE' },
  { icon: 'shopping_bag', name: 'AURA COMMERCE' },
  { icon: 'bolt', name: 'KINETIC SAAS' },
];

/**
 * Franja de logos en desplazamiento horizontal continuo (Framer Motion).
 * La lista se duplica y se anima de 0 % a -50 % con margen derecho por ítem
 * (en vez de gap) para que el bucle sea exacto y no salte.
 */
export function Clients() {
  const reduceMotion = useReducedMotion();
  const d = useDict();
  const track = [...CLIENTS, ...CLIENTS];

  return (
    <section className="w-full bg-white py-14 lg:py-16 border-y border-slate-200/80 relative overflow-hidden" id="clientes">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Reveal className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold">
            {d.clients.eyebrow}
          </span>
          <h2 className="font-headline-sm text-xl uppercase text-slate-800 mt-1 tracking-wide font-semibold">
            {d.clients.title}
          </h2>
        </Reveal>
      </div>

      {/* Contenedor full-bleed con degradados laterales para fundir los extremos */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]">
        <motion.div
          className="flex items-center w-max py-2"
          animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
        >
          {track.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              aria-hidden={i >= CLIENTS.length}
              className="group flex items-center gap-2 mr-10 sm:mr-16 text-slate-700 hover:text-blue-600 transition-colors cursor-default"
            >
              <span className="material-symbols-outlined text-blue-600 text-2xl group-hover:scale-110 transition-transform duration-200">
                {client.icon}
              </span>
              <span className="font-headline-sm text-base font-semibold tracking-wider uppercase whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
