import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { STATUS_LABEL, STATUS_STYLE, type Project, type ProjectStatus } from '../projects';
import { useProjects } from '../store';
import { TABLE_BASE, TABLE_SHELL, TABLE_SCROLL, useTableDensity } from '../ui';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const dateFmt = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
const STATUS_KEYS = Object.keys(STATUS_LABEL) as ProjectStatus[];

/** Vistas de la cartera: tabla (muchos datos) o fichas (escaneo rápido). */
const VIEWS = [
  { id: 'tabla', label: 'Tabla', icon: 'table_chart' },
  { id: 'fichas', label: 'Fichas', icon: 'grid_view' },
] as const;

type ViewMode = (typeof VIEWS)[number]['id'];
const VIEW_KEY = 'bc-projects-view';

const fmtDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : dateFmt.format(d);
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center px-1.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wide ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  const tone = value === 100 ? 'bg-emerald-500' : value < 35 ? 'bg-amber-500' : 'bg-blue-600';
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-14 rounded-full bg-slate-100 overflow-hidden">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
      <span className="text-xs font-mono text-slate-500 tabular-nums">{value}%</span>
    </div>
  );
}

function RowActions({ project, onAsk, onCancel, pending }: { project: Project; onAsk: (id: string) => void; onCancel: () => void; pending: boolean }) {
  const { remove } = useProjects();

  if (pending) {
    return (
      <span className="flex items-center gap-2">
        <button onClick={() => remove(project.id)} className="px-2.5 py-1.5 rounded-md bg-red-600 text-white text-[11px] font-bold uppercase">
          Confirmar
        </button>
        <button onClick={onCancel} className="px-2.5 py-1.5 rounded-md border border-slate-300 text-slate-600 text-[11px] font-bold uppercase">
          No
        </button>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-0.5">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="w-7 h-7 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors"
          aria-label={`Abrir demo de ${project.name}`}
          title="Ver demo"
        >
          <span className="material-symbols-outlined text-[17px]">open_in_new</span>
        </a>
      )}
      <Link
        to={`/admin/proyectos/${project.id}/editar`}
        className="w-7 h-7 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors"
        aria-label={`Editar ${project.name}`}
        title="Editar"
      >
        <span className="material-symbols-outlined text-[17px]">edit</span>
      </Link>
      <button
        onClick={() => onAsk(project.id)}
        className="w-7 h-7 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors"
        aria-label={`Eliminar ${project.name}`}
        title="Eliminar"
      >
        <span className="material-symbols-outlined text-[17px]">delete</span>
      </button>
    </span>
  );
}

export function Proyectos() {
  const { projects } = useProjects();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'todos' | ProjectStatus>('todos');
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>(() => {
    try {
      return localStorage.getItem(VIEW_KEY) === 'fichas' ? 'fichas' : 'tabla';
    } catch {
      return 'tabla';
    }
  });
  const t = useTableDensity();

  const changeView = (next: ViewMode) => {
    setView(next);
    try {
      localStorage.setItem(VIEW_KEY, next);
    } catch {
      /* modo privado */
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchFilter = filter === 'todos' || p.status === filter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.join(' ').toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [projects, query, filter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por proyecto, cliente, sector o tecnología…"
            aria-label="Buscar proyectos"
            className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
            {(['todos', ...STATUS_KEYS] as const).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  filter === key
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {key === 'todos' ? 'Todos' : STATUS_LABEL[key]}
              </button>
            ))}
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-lg bg-white border border-slate-200"
            role="group"
            aria-label="Cambiar vista"
          >
            {VIEWS.map((v) => (
              <button
                key={v.id}
                onClick={() => changeView(v.id)}
                aria-pressed={view === v.id}
                title={`Vista ${v.label.toLowerCase()}`}
                className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                  view === v.id ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{v.icon}</span>
                <span className="sr-only">Vista {v.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === 'tabla' ? (
        <div className={TABLE_SHELL}>
          <div className={TABLE_SCROLL}>
            <table className={TABLE_BASE}>
              <thead>
                <tr>
                  {['Proyecto', 'Cliente', 'Sector', 'Estado', 'Avance', 'Presupuesto', 'Entrega', 'Acciones'].map((head) => (
                    <th key={head} scope="col" className={t.th}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr key={p.id} className={t.row}>
                    <td className={`${t.td} min-w-[190px]`}>
                      <div className="flex items-center gap-2">
                        <img
                          src={p.image}
                          alt=""
                          className="w-10 h-7 rounded-md border border-slate-200 object-cover bg-slate-50 shrink-0"
                          loading="lazy"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate max-w-[170px]" title={p.name}>
                            {p.name}
                          </p>
                          <p
                            className="text-[11px] font-mono text-slate-500 mt-0.5 truncate max-w-[130px] 2xl:max-w-[200px]"
                            title={p.tech.join(' · ')}
                          >
                            {p.tech.join(' · ') || '—'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={`${t.td} text-sm text-slate-600`} title={p.client}>
                      <span className="block truncate max-w-[110px]">{p.client}</span>
                    </td>
                    <td className={`${t.td} text-sm text-slate-600`} title={p.category}>
                      <span className="block truncate max-w-[120px] 2xl:max-w-none">{p.category}</span>
                    </td>
                    <td className={`${t.td} whitespace-nowrap`}>
                      <StatusBadge status={p.status} />
                    </td>
                    <td className={`${t.td} whitespace-nowrap`}>
                      <ProgressBar value={p.progress} />
                    </td>
                    <td className={`${t.td} text-sm font-mono text-slate-700 tabular-nums whitespace-nowrap`}>
                      {money.format(p.budget)}
                    </td>
                    <td className={`${t.td} text-sm text-slate-600 whitespace-nowrap`}>{fmtDate(p.due)}</td>
                    <td className={`${t.td} whitespace-nowrap`}>
                      <RowActions
                        project={p}
                        pending={pendingDelete === p.id}
                        onAsk={setPendingDelete}
                        onCancel={() => setPendingDelete(null)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {visible.length === 0 && (
            <div className="px-6 py-14 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-300">search_off</span>
              <p className="mt-3 text-sm font-semibold text-slate-700">Ningún proyecto coincide</p>
              <p className="mt-1 text-sm text-slate-500">Prueba con otro término o quita los filtros.</p>
              <button
                onClick={() => {
                  setQuery('');
                  setFilter('todos');
                }}
                className="mt-4 px-4 py-2.5 rounded-lg border border-blue-300 text-blue-700 text-xs font-bold uppercase tracking-wider hover:bg-blue-50 transition-colors"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      ) : (
        <div>
          {visible.length === 0 ? (
            <div className={`${TABLE_SHELL} px-6 py-14 text-center`}>
              <span className="material-symbols-outlined text-4xl text-slate-300">search_off</span>
              <p className="mt-3 text-sm font-semibold text-slate-700">Ningún proyecto coincide</p>
              <p className="mt-1 text-sm text-slate-500">Prueba con otro término o quita los filtros.</p>
              <button
                onClick={() => {
                  setQuery('');
                  setFilter('todos');
                }}
                className="mt-4 px-4 py-2.5 rounded-lg border border-blue-300 text-blue-700 text-xs font-bold uppercase tracking-wider hover:bg-blue-50 transition-colors"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {visible.map((p) => (
                <article
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative">
                    <img src={p.image} alt="" className="w-full h-36 object-cover bg-slate-100" loading="lazy" />
                    <span className="absolute top-3 left-3">
                      <StatusBadge status={p.status} />
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 truncate">{p.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {p.client} · {p.category}
                        </p>
                      </div>
                      <RowActions
                        project={p}
                        pending={pendingDelete === p.id}
                        onAsk={setPendingDelete}
                        onCancel={() => setPendingDelete(null)}
                      />
                    </div>

                    <div className="mt-4">
                      <ProgressBar value={p.progress} />
                    </div>

                    <dl className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <dt className="uppercase tracking-wider text-slate-400 font-semibold">Presupuesto</dt>
                        <dd className="mt-1 font-mono font-semibold text-slate-800 tabular-nums">
                          {money.format(p.budget)}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-wider text-slate-400 font-semibold">Entrega</dt>
                        <dd className="mt-1 text-slate-700 font-semibold">{fmtDate(p.due)}</dd>
                      </div>
                    </dl>

                    <p className="mt-3 text-[11px] font-mono text-slate-500 truncate">
                      {p.tech.join(' · ') || 'Sin tecnologías'}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-slate-500">
        {visible.length} de {projects.length} proyectos
      </p>
    </div>
  );
}
