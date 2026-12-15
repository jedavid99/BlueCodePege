import { Reveal } from './Reveal';
import { useTeam } from '../store/team';
import { useDict } from '../i18n';

export function Team() {
  const team = useTeam();
  const d = useDict();

  // Lo que el panel marca como destacado y no está de baja sale en la landing.
  const members = team.filter((m) => m.featured && m.status !== 'baja');

  // Sin nadie destacado no pintamos la sección (evitamos un hueco vacío).
  if (members.length === 0) return null;

  return (
    <section className="w-full bg-white py-20 lg:py-28" id="equipo">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-600 font-semibold bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full inline-block">
            {d.team.eyebrow}
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl uppercase text-slate-900 mt-3 font-semibold">
            {d.team.title}
          </h2>
          <p className="font-body-md text-slate-600 mt-3 leading-relaxed">{d.team.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <Reveal key={member.id} delay={Math.min(i * 0.08, 0.4)}>
              <div className="h-full bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col group">
                <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                  <img
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={member.photo}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  {member.badge.trim() !== '' && (
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-blue-200 font-semibold">
                        {member.badge}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-headline-sm text-lg uppercase text-slate-900 group-hover:text-blue-600 transition-colors font-bold">
                      {member.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-blue-600 font-medium mt-0.5">{member.role}</p>
                    {member.quote.trim() !== '' && (
                      <blockquote className="text-xs text-slate-600 mt-4 leading-relaxed italic border-l-2 border-blue-200 pl-3">
                        {member.quote}
                      </blockquote>
                    )}
                    {member.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-5">
                        {member.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
