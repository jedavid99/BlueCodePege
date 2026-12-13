import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProjects } from '../store';
import {
  BUDGET_LABEL,
  PROJECT_TYPE_LABEL,
  markAllRead,
  markMessage,
  removeMessage,
  useMessages,
  type ClientMessage,
} from '../../store/inbox';

const timeAgo = (ts: number) => {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins} min`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.round(hours / 24);
  return days === 1 ? 'ayer' : `hace ${days} días`;
};

const fullDate = (ts: number) =>
  new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts));

type Filter = 'todos' | 'nuevos' | 'leidos';

/**
 * Bandeja de mensajes de clientes: todo lo que se envía desde el formulario
 * de contacto de la landing aparece aquí, con notificación de no leídos.
 */
export function Mensajes() {
  const messages = useMessages();
  const { clientList } = useProjects();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('todos');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages
      .filter((m) => (filter === 'nuevos' ? !m.read : filter === 'leidos' ? m.read : true))
      .filter(
        (m) =>
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.company.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.message.toLowerCase().includes(q) ||
          m.ticket.toLowerCase().includes(q),
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [messages, filter, query]);

  const selected = visible.find((m) => m.id === selectedId) ?? visible[0] ?? null;
  const unread = messages.filter((m) => !m.read).length;

  /** Cliente ya registrado con ese correo: evita duplicar el seguimiento. */
  const registered = selected
    ? clientList.find((c) => c.email.trim().toLowerCase() === selected.email.trim().toLowerCase())
    : undefined;

  /**
   * Convierte el mensaje en un cliente «esperando presupuesto»:
   * prellena el formulario de alta con los datos del correo.
   */
  const convertToClient = () => {
    if (!selected) return;
    const params = new URLSearchParams({ status: 'presupuesto', notes: selected.message });
    if (selected.name) params.set('name', selected.name);
    if (selected.email) params.set('email', selected.email);
    if (selected.company && selected.company !== 'Sin especificar') params.set('company', selected.company);
    if (selected.ticket) params.set('ticket', selected.ticket);
    navigate(`/admin/clientes/nuevo?${params.toString()}`);
  };

  const openMessage = (m: ClientMessage) => {
    setSelectedId(m.id);
    if (!m.read) markMessage(m.id, true);
  };

  return (
    <div className="space-y-4">
      {/* Barra de herramientas */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, empresa, correo o texto…"
            aria-label="Buscar mensajes"
            className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-2" role="group" aria-label="Filtrar mensajes">
            {(
              [
                { id: 'todos', label: `Todos (${messages.length})` },
                { id: 'nuevos', label: `No leídos (${unread})` },
                { id: 'leidos', label: 'Leídos' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  filter === f.id
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            onClick={markAllRead}
            disabled={unread === 0}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold uppercase tracking-wider text-slate-600 hover:border-blue-300 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Marcar todo leído
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Lista */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {visible.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-300">inbox</span>
              <p className="mt-3 text-sm font-semibold text-slate-700">
                {messages.length === 0 ? 'La bandeja está vacía' : 'Ningún mensaje coincide'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {messages.length === 0
                  ? 'Los mensajes del formulario de contacto de la landing llegarán aquí.'
                  : 'Prueba con otro término o cambia el filtro.'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-[70vh] overflow-y-auto">
              {visible.map((m) => {
                const isActive = selected?.id === m.id;
                return (
                  <li key={m.id}>
                    <button
                      onClick={() => openMessage(m)}
                      className={`w-full text-left px-4 py-3.5 flex gap-3 transition-colors ${
                        isActive ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${m.read ? 'bg-slate-300' : 'bg-blue-600'}`}
                        aria-label={m.read ? 'Leído' : 'No leído'}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className={`text-sm truncate ${m.read ? 'text-slate-700' : 'font-bold text-slate-900'}`}>
                            {m.name}
                          </span>
                          <span className="text-[11px] text-slate-400 shrink-0">{timeAgo(m.createdAt)}</span>
                        </span>
                        <span className="block text-xs text-slate-500 truncate">
                          {m.company} · {m.email}
                        </span>
                        <span className="mt-1 block text-xs text-slate-600 line-clamp-2 leading-snug">{m.message}</span>
                        <span className="mt-1.5 flex items-center gap-2">
                          <span className="text-[10px] font-mono text-blue-600">{m.ticket}</span>
                          {m.demo && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[9px] font-semibold uppercase tracking-wide text-slate-500">
                              Ejemplo
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Detalle */}
        <section className="lg:col-span-7 lg:sticky lg:top-28">
          {selected ? (
            <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <header className="px-5 sm:px-6 py-5 border-b border-slate-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-headline-sm text-lg uppercase font-semibold text-slate-900">{selected.name}</h2>
                      {!selected.read && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide">
                          Nuevo
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      {selected.company} · <a className="text-blue-600 hover:underline" href={`mailto:${selected.email}`}>{selected.email}</a>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 shrink-0">{selected.ticket}</span>
                </div>

                <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider text-[10px]">Recibido</dt>
                    <dd className="mt-0.5 text-slate-700 font-medium">{fullDate(selected.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider text-[10px]">Inversión</dt>
                    <dd className="mt-0.5 text-slate-700 font-medium">{BUDGET_LABEL[selected.budget] ?? selected.budget}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider text-[10px]">Tipo</dt>
                    <dd className="mt-0.5 text-slate-700 font-medium">
                      {PROJECT_TYPE_LABEL[selected.projectType] ?? selected.projectType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider text-[10px]">NDA</dt>
                    <dd className={`mt-0.5 font-medium ${selected.nda ? 'text-amber-700' : 'text-slate-500'}`}>
                      {selected.nda ? 'Sí, requerido' : 'No requerido'}
                    </dd>
                  </div>
                </dl>
              </header>

              <div className="px-5 sm:px-6 py-5">
                <p className="text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">{selected.message}</p>
              </div>

              <footer className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex flex-wrap gap-2.5">
                {registered ? (
                  <Link
                    to={`/admin/clientes/${registered.id}/editar`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
                  >
                    <span className="material-symbols-outlined text-[15px]">badge</span>
                    Ver ficha del cliente
                  </Link>
                ) : (
                  <button
                    onClick={convertToClient}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
                    title="Da de alta al contacto como posible cliente en espera de presupuesto"
                  >
                    <span className="material-symbols-outlined text-[15px]">person_add</span>
                    Registrar como cliente
                  </button>
                )}

                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.ticket} — Proyecto con Blue Codes`)}&body=${encodeURIComponent(`Hola ${selected.name.split(' ')[0]},\n\nGracias por escribirnos. Sobre tu solicitud ${selected.ticket}:\n\n`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">reply</span>
                  Responder
                </a>

                <button
                  onClick={() => markMessage(selected.id, !selected.read)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold uppercase tracking-wider hover:border-blue-300 hover:text-blue-600 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {selected.read ? 'mark_email_unread' : 'mark_email_read'}
                  </span>
                  {selected.read ? 'Marcar no leído' : 'Marcar leído'}
                </button>

                <button
                  onClick={() => {
                    removeMessage(selected.id);
                    setSelectedId(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-600 text-xs font-bold uppercase tracking-wider hover:border-red-300 hover:text-red-600 transition-colors sm:ml-auto"
                >
                  <span className="material-symbols-outlined text-[15px]">delete</span>
                  Eliminar
                </button>
              </footer>
            </article>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-300">mail_outline</span>
              <p className="mt-3 text-sm font-semibold text-slate-700">Selecciona un mensaje</p>
              <p className="mt-1 text-sm text-slate-500">Verás aquí el contenido completo y las acciones disponibles.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
