import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CLIENT_SOURCE_LABEL,
  CLIENT_STATUS_HINT,
  CLIENT_STATUS_LABEL,
  CLIENT_STATUS_ORDER,
  CLIENT_STATUS_STYLE,
  clientInitials,
  type Client,
  type ClientStatus,
} from '../clients';
import { companyInitials, getCompany } from '../companies';
import { useProjects } from '../store';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const dateFmt = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
const fmtDate = (ts: number) => dateFmt.format(new Date(ts));

type Filter = 'todos' | ClientStatus;

/** Ficha de un cliente del registro comercial. */
function ClientCard({
  client,
  pendingDelete,
  setPendingDelete,
}: {
  client: Client;
  pendingDelete: string | null;
  setPendingDelete: (id: string | null) => void;
}) {
  const { removeClient, setClientStatus, projects } = useProjects();
  const company = getCompany(client.company);
  const logoInitials = company ? companyInitials(client.company) : clientInitials(client.company);
  const linked = projects.filter((p) => p.client === client.company);
  const canCreateProject = client.status === 'aprobado' || client.status === 'activo' || client.status === 'historial';

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col">
      {/* Cabecera: logo + nombre + badge de etapa */}
      <div className="flex items-start gap-3">
        {company ? (
          <img src={company.logo} alt="" className="h-9 w-auto max-w-[150px] object-contain object-left shrink-0" loading="lazy" />
        ) : (
          <span className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            {logoInitials}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="font-headline-sm text-base uppercase font-semibold text-slate-900 leading-tight truncate">{client.company}</h2>
          <p className="text-xs text-slate-500 truncate">
            {client.name}
            {client.sector ? ` · ${client.sector}` : ''}
          </p>
        </div>
        <span
          className={`shrink-0 inline-flex items-center px-2 py-1 rounded-full border text-[10px] font-semibold uppercase tracking-wide ${CLIENT_STATUS_STYLE[client.status]}`}
        >
          {CLIENT_STATUS_LABEL[client.status]}
        </span>
      </div>

      {/* Datos de contacto */}
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-500">
        <a href={`mailto:${client.email}`} className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors min-w-0">
          <span className="material-symbols-outlined text-[14px]">mail</span>
          <span className="truncate">{client.email}</span>
        </a>
        {client.phone && (
          <span className="inline-flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">call</span>
            {client.phone}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">savings</span>
          {client.budget > 0 ? money.format(client.budget) : 'Sin cotizar'}
        </span>
      </div>

      {/* Etapa: cambio rápido sin entrar al formulario */}
      <div className="mt-4">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1" htmlFor={`status-${client.id}`}>
          Etapa del cliente
        </label>
        <select
          id={`status-${client.id}`}
          value={client.status}
          onChange={(e) => setClientStatus(client.id, e.target.value as ClientStatus)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 cursor-pointer transition-colors"
        >
          {CLIENT_STATUS_ORDER.map((key) => (
            <option key={key} value={key}>
              {CLIENT_STATUS_LABEL[key]}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-500">{CLIENT_STATUS_HINT[client.status]}</p>
      </div>

      {/* Notas */}
      {client.notes && <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{client.notes}</p>}

      {/* Origen + fecha */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-semibold">
          {CLIENT_SOURCE_LABEL[client.source]}
        </span>
        <span>Alta {fmtDate(client.createdAt)}</span>
        {client.ticket && <span className="font-mono text-blue-600">{client.ticket}</span>}
      </div>

      {/* Proyectos de esta empresa */}
      {linked.length > 0 && (
        <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
          {linked.map((p) => (
            <li key={p.id} className="flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-[15px] text-slate-400">folder</span>
              <span className="min-w-0 flex-1 truncate text-slate-700">{p.name}</span>
              <span className="shrink-0 text-xs font-mono text-slate-400 tabular-nums">{p.progress}%</span>
            </li>
          ))}
        </ul>
      )}

      {/* Acciones */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
        <Link
          to={`/admin/clientes/${client.id}/editar`}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-slate-700 text-[11px] font-bold uppercase tracking-wider hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-colors"
        >
          <span className="material-symbols-outlined text-[15px]">edit</span>
          Editar
        </Link>

        <Link
          to={`/admin/proyectos/nuevo?cliente=${encodeURIComponent(client.company)}`}
          aria-disabled={!canCreateProject}
          onClick={(e) => {
            if (!canCreateProject) e.preventDefault();
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors ${
            canCreateProject
              ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
              : 'border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
          title={canCreateProject ? 'Crear el proyecto de este cliente' : 'Pasa el cliente a «Presupuesto aprobado» para crear su proyecto'}
        >
          <span className="material-symbols-outlined text-[15px]">add_task</span>
          Crear proyecto
        </Link>

        {pendingDelete === client.id ? (
          <span className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => removeClient(client.id)}
              className="px-3 py-2 rounded-md bg-red-600 text-white text-[11px] font-bold uppercase"
            >
              Confirmar
            </button>
            <button
              onClick={() => setPendingDelete(null)}
              className="px-3 py-2 rounded-md border border-slate-300 text-slate-600 text-[11px] font-bold uppercase"
            >
              No
            </button>
          </span>
        ) : (
          <button
            onClick={() => setPendingDelete(client.id)}
            className="ml-auto w-9 h-9 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors"
            aria-label={`Eliminar a ${client.company} del registro`}
            title="Eliminar del registro"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        )}
      </div>
    </article>
  );
}

/**
 * Registro de clientes: posible cliente → esperando presupuesto → aprobado →
 * trabajos. Permite dar de alta, cambiar de etapa y saltar a crear el proyecto.
 */
export function Clientes() {
  const { clientList } = useProjects();
  const [filter, setFilter] = useState<Filter>('todos');
  const [query, setQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = new Map<ClientStatus, number>();
    CLIENT_STATUS_ORDER.forEach((key) => map.set(key, clientList.filter((c) => c.status === key).length));
    return map;
  }, [clientList]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clientList
      .filter((c) => filter === 'todos' || c.status === filter)
      .filter(
        (c) =>
          !q ||
          c.company.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q) ||
          c.notes.toLowerCase().includes(q),
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [clientList, filter, query]);

  /** Clic en una etapa del pipeline: filtra (o quita el filtro si ya estaba). */
  const toggleFilter = (key: ClientStatus) => setFilter((cur) => (cur === key ? 'todos' : key));

  return (
    <div className="space-y-5">
      {/* Cabecera con alta + búsqueda */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por empresa, contacto, correo o nota…"
            aria-label="Buscar clientes"
            className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <Link
          to="/admin/clientes/nuevo"
          className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto self-start lg:self-center shrink-0 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">person_add</span>
          Registrar cliente
        </Link>
      </div>

      {/* Pipeline de etapas */}
      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-2">Pipeline comercial</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por etapa">
          <button
            onClick={() => setFilter('todos')}
            className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-colors ${
              filter === 'todos' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
            }`}
          >
            Todos ({clientList.length})
          </button>
          {CLIENT_STATUS_ORDER.map((key) => (
            <button
              key={key}
              onClick={() => toggleFilter(key)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-colors ${
                filter === key ? 'bg-blue-600 border-blue-600 text-white shadow-sm' : CLIENT_STATUS_STYLE[key]
              }`}
            >
              {CLIENT_STATUS_LABEL[key]} ({counts.get(key) ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Listado */}
      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 px-6 py-16 text-center">
          <span className="material-symbols-outlined text-4xl text-slate-300">contacts</span>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            {clientList.length === 0 ? 'Todavía no hay clientes registrados' : 'Ningún cliente coincide'}
          </p>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            {clientList.length === 0
              ? 'Registra un cliente nuevo o convierte un mensaje de la bandeja en un posible cliente.'
              : 'Prueba con otro término o quita el filtro de etapas.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/admin/clientes/nuevo"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
            >
              Registrar cliente
            </Link>
            {clientList.length > 0 && (
              <button
                onClick={() => {
                  setQuery('');
                  setFilter('todos');
                }}
                className="px-5 py-2.5 rounded-lg border border-blue-300 text-blue-700 text-xs font-bold uppercase tracking-wider hover:bg-blue-50 transition-colors"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-4 items-start">
          {visible.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              pendingDelete={pendingDelete}
              setPendingDelete={setPendingDelete}
            />
          ))}
        </div>
      )}

      <p className="text-xs text-slate-500">
        {visible.length} de {clientList.length} clientes
        {filter !== 'todos' ? ` · filtrando por «${CLIENT_STATUS_LABEL[filter]}»` : ''}
      </p>
    </div>
  );
}
