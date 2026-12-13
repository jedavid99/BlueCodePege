import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COLLAB_STATUS_HINT,
  COLLAB_STATUS_LABEL,
  COLLAB_STATUS_ORDER,
  COLLAB_STATUS_STYLE,
  moveCollaborator,
  removeCollaborator,
  resetTeam,
  setCollaboratorStatus,
  useTeam,
  type CollaboratorStatus,
} from '../../store/team';
import { useProjects } from '../store';

type Filter = CollaboratorStatus | 'landing' | 'todo';

const FILTER_LABEL: Record<Filter, string> = {
  todo: 'Todos',
  activo: 'Equipo activo',
  colaboracion: 'Colaboraciones',
  baja: 'Bajas',
  landing: 'En la landing',
};

/**
 * Cartera de colaboradores: alta, edición, orden en la landing y estado.
 * El orden de esta lista es el orden en que se pintan en la sección Equipo.
 */
export function Colaboradores() {
  const team = useTeam();
  const { notify } = useProjects();
  const [filter, setFilter] = useState<Filter>('todo');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const by = (status: CollaboratorStatus) => team.filter((c) => c.status === status).length;
    return {
      todo: team.length,
      activo: by('activo'),
      colaboracion: by('colaboracion'),
      baja: by('baja'),
      landing: team.filter((c) => c.featured && c.status !== 'baja').length,
    };
  }, [team]);

  const list = useMemo(() => {
    if (filter === 'todo') return team;
    if (filter === 'landing') return team.filter((c) => c.featured && c.status !== 'baja');
    return team.filter((c) => c.status === filter);
  }, [team, filter]);

  const remove = (id: string, name: string) => {
    removeCollaborator(id);
    setConfirmId(null);
    notify(`${name} se eliminó de la cartera.`);
  };

  return (
    <div className="space-y-5">
      {/* Métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {(
          [
            ['todo', 'Colaboradores', 'group', counts.todo],
            ['activo', 'En activo', 'verified_user', counts.activo],
            ['colaboracion', 'Colaboraciones', 'handshake', counts.colaboracion],
            ['landing', 'Publicados en la web', 'language', counts.landing],
          ] as const
        ).map(([key, label, icon, value]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`text-left bg-white rounded-2xl border p-4 shadow-sm transition-all hover:-translate-y-0.5 ${
              filter === key ? 'border-blue-400 ring-2 ring-blue-100' : 'border-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <span className="material-symbols-outlined text-[15px] text-blue-600">{icon}</span>
              {label}
            </span>
            <span className="mt-1.5 block text-2xl font-bold text-slate-900">{value}</span>
          </button>
        ))}
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(FILTER_LABEL) as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-colors ${
              filter === key
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {FILTER_LABEL[key]}
            <span className={`text-[11px] font-mono ${filter === key ? 'text-blue-200' : 'text-slate-400'}`}>{counts[key]}</span>
          </button>
        ))}

        <span className="ml-auto hidden sm:inline text-[11px] text-slate-400">
          Arrastra el orden con las flechas: es el orden de la landing
        </span>
      </div>

      {/* Listado */}
      {list.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <span className="material-symbols-outlined text-[34px] text-slate-300">group</span>
          <p className="mt-3 font-headline-sm text-lg uppercase text-slate-700">
            {team.length === 0 ? 'Todavía no hay nadie en la cartera' : 'Nadie encaja con este filtro'}
          </p>
          <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
            {team.length === 0
              ? 'Registra al primer colaborador y decide si aparece en la sección Equipo de la landing.'
              : 'Prueba con otro filtro o registra a alguien nuevo.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/admin/colaboradores/nuevo"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
            >
              Registrar colaborador
            </Link>
            {team.length === 0 && (
              <button
                type="button"
                onClick={() => {
                  resetTeam();
                  notify('Equipo original restaurado.');
                }}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
              >
                Restaurar equipo de partida
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {list.map((person) => {
            const position = team.findIndex((c) => c.id === person.id);
            const onLanding = person.featured && person.status !== 'baja';
            return (
              <article
                key={person.id}
                className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col ${
                  person.status === 'baja' ? 'border-slate-200 opacity-75' : 'border-slate-200'
                }`}
              >
                {/* Cabecera con la foto como en la landing */}
                <div className="relative h-40 bg-slate-100">
                  <img src={person.photo} alt={person.name} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-mono uppercase tracking-wider text-blue-200 bg-slate-950/60 px-2 py-0.5 rounded">
                    {person.badge || 'Sin etiqueta'}
                  </span>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-headline-sm text-base uppercase text-white font-bold truncate">{person.name}</p>
                      <p className="text-[11px] uppercase tracking-wider text-blue-200 truncate">{person.role}</p>
                    </div>
                    {onLanding && (
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white px-2 py-1 rounded-md">
                        <span className="material-symbols-outlined text-[13px]">language</span>
                        Landing
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  {/* Estado directo desde la tarjeta */}
                  <label className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Estado
                    <select
                      value={person.status}
                      onChange={(e) => {
                        setCollaboratorStatus(person.id, e.target.value as CollaboratorStatus);
                        notify(`${person.name}: ${COLLAB_STATUS_LABEL[e.target.value as CollaboratorStatus]}.`);
                      }}
                      aria-label={`Estado de ${person.name}`}
                      className={`ml-auto cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 ${COLLAB_STATUS_STYLE[person.status]}`}
                    >
                      {COLLAB_STATUS_ORDER.map((key) => (
                        <option key={key} value={key}>
                          {COLLAB_STATUS_LABEL[key]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{COLLAB_STATUS_HINT[person.status]}</p>

                  {person.tags.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {person.tags.slice(0, 4).map((tag) => (
                        <li key={tag} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-700">
                          {tag}
                        </li>
                      ))}
                      {person.tags.length > 4 && (
                        <li className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-400">
                          +{person.tags.length - 4}
                        </li>
                      )}
                    </ul>
                  )}

                  <div className="mt-3 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5 truncate">
                      <span className="material-symbols-outlined text-[14px] text-slate-400">mail</span>
                      {person.email ? (
                        <a className="hover:text-blue-600 truncate" href={`mailto:${person.email}`}>
                          {person.email}
                        </a>
                      ) : (
                        <span className="text-slate-400">Sin correo</span>
                      )}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px] text-slate-400">calendar_month</span>
                      Alta {person.joinedAt || '—'}
                    </p>
                  </div>

                  {/* Acciones */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        moveCollaborator(person.id, -1);
                        setFilter(filter);
                      }}
                      disabled={position === 0}
                      aria-label={`Subir a ${person.name}`}
                      title="Subir en el orden de la landing"
                      className="w-8 h-8 rounded-md border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined text-[17px]">arrow_upward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCollaborator(person.id, 1)}
                      disabled={position === team.length - 1}
                      aria-label={`Bajar a ${person.name}`}
                      title="Bajar en el orden de la landing"
                      className="w-8 h-8 rounded-md border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined text-[17px]">arrow_downward</span>
                    </button>

                    <Link
                      to={`/admin/colaboradores/${person.id}/editar`}
                      className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span className="material-symbols-outlined text-[15px]">edit</span>
                      Editar
                    </Link>

                    {confirmId === person.id ? (
                      <span className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => remove(person.id, person.name)}
                          className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-red-700 transition-colors"
                        >
                          Sí, eliminar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          aria-label="Cancelar"
                          className="w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(person.id)}
                        aria-label={`Eliminar a ${person.name}`}
                        title="Eliminar"
                        className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[17px]">delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Letra pequeña del pie del listado */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <p>
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px] text-emerald-600">verified_user</span>
            Solo los <strong>destacados</strong> y sin estado de baja se publican en la sección Equipo de la web.
          </span>
        </p>
        <Link
          to="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
        >
          Ver la landing
          <span className="material-symbols-outlined text-[15px]">open_in_new</span>
        </Link>
      </div>
    </div>
  );
}
