import { useId, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CLIENT_STATUS_LABEL,
  CLIENT_STATUS_ORDER,
  type ClientStatus,
} from '../clients';
import { STATUS_LABEL, type ProjectStatus } from '../projects';
import { useProjects } from '../store';
import { useMessages } from '../../store/inbox';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const dayFmt = new Intl.DateTimeFormat('es-ES', { day: '2-digit' });
const monthFmt = new Intl.DateTimeFormat('es-ES', { month: 'short' });
const shortDate = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short' });

const STATUS_KEYS = Object.keys(STATUS_LABEL) as ProjectStatus[];

const daysUntil = (iso: string) =>
  Math.ceil((new Date(`${iso}T00:00:00`).getTime() - Date.now()) / 86_400_000);

const relTime = (ms: number) => {
  const diff = Date.now() - ms;
  const min = Math.floor(diff / 60_000);
  if (min < 1) return 'ahora';
  if (min < 60) return `hace ${min} min`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `hace ${days} d`;
  return shortDate.format(new Date(ms));
};

/** Color sólido por estado (donut y leyenda). */
const STATUS_COLOR: Record<ProjectStatus, string> = {
  planificacion: '#94a3b8',
  'en-curso': '#2563eb',
  'en-pausa': '#f59e0b',
  bloqueado: '#ef4444',
  completado: '#10b981',
};

const PIPE_COLOR: Record<ClientStatus, string> = {
  posible: 'bg-slate-400',
  presupuesto: 'bg-amber-500',
  aprobado: 'bg-blue-500',
  activo: 'bg-emerald-500',
  historial: 'bg-indigo-500',
  descartado: 'bg-red-400',
};

/* ------------------------------------------------------------------ *
 * Micro-gráfico de tendencia (SVG puro, sin librerías).
 * ------------------------------------------------------------------ */
function Spark({ values }: { values: number[] }) {
  const id = useId();
  const w = 120;
  const h = 30;
  const pad = 3;
  const max = Math.max(1, ...values);
  const stepX = values.length > 1 ? (w - pad * 2) / (values.length - 1) : 0;
  const points = values.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (v / max) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const line = `M${points.join(' L')}`;
  const area = `${line} L${(w - pad).toFixed(1)},${h} L${pad},${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-[30px] mt-3 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx={w - pad}
        cy={h - pad - ((values[values.length - 1] ?? 0) / max) * (h - pad * 2)}
        r="2.6"
        fill="currentColor"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Donut de cartera por estado.
 * ------------------------------------------------------------------ */
function Donut({
  data,
  total,
  caption,
}: {
  data: Array<{ key: ProjectStatus; label: string; count: number; amount: number; color: string }>;
  total: number;
  caption: string;
}) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const active = data.filter((d) => d.count > 0);
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative shrink-0">
        <svg width="132" height="132" viewBox="0 0 132 132" className="-rotate-90">
          <circle cx="66" cy="66" r={R} fill="none" className="stroke-slate-100" strokeWidth="15" />
          {active.map((d) => {
            const len = (d.count / Math.max(1, total)) * C;
            const node = (
              <circle
                key={d.key}
                cx="66"
                cy="66"
                r={R}
                fill="none"
                stroke={d.color}
                strokeWidth="15"
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return node;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums leading-none">{total}</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{caption}</span>
        </div>
      </div>

      <ul className="flex-1 w-full space-y-2">
        {data.map((d) => (
          <li key={d.key} className="flex items-center gap-2.5 text-xs">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: d.color }} />
            <span className="flex-1 text-slate-600 truncate">{d.label}</span>
            <span className="font-mono text-slate-400 tabular-nums">{d.count}</span>
            <span className="w-16 text-right font-mono font-semibold text-slate-700 tabular-nums">
              {money.format(d.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Tarjeta KPI: etiqueta, valor, detalle y tendencia.
 * ------------------------------------------------------------------ */
interface Kpi {
  label: string;
  value: string;
  detail: string;
  icon: string;
  tone: string;
  series: number[];
  to?: string;
  linkLabel?: string;
}

export function Resumen() {
  const { projects, clientList } = useProjects();
  const messages = useMessages();

  const stats = useMemo(() => {
    const active = projects.filter((p) => p.status === 'en-curso');
    const revenue = projects.reduce((sum, p) => sum + p.budget, 0);
    const upcoming = projects
      .filter((p) => p.status !== 'completado')
      .map((p) => ({ ...p, left: daysUntil(p.due) }))
      .filter((p) => p.left >= 0)
      .sort((a, b) => a.left - b.left);
    const byStatus = STATUS_KEYS.map((key) => {
      const list = projects.filter((p) => p.status === key);
      return {
        key,
        label: STATUS_LABEL[key],
        count: list.length,
        amount: list.reduce((sum, p) => sum + p.budget, 0),
        color: STATUS_COLOR[key],
      };
    });

    const unread = messages.filter((m) => !m.read).length;

    /** Clientes sin proyecto aún: posible + esperando presupuesto. */
    const pending = clientList
      .filter((c) => c.status === 'posible' || c.status === 'presupuesto')
      .map((c) => ({ ...c, waiting: Math.max(0, Math.floor((Date.now() - c.createdAt) / 86_400_000)) }))
      .sort((a, b) => a.createdAt - b.createdAt);

    const pipeline = CLIENT_STATUS_ORDER.map((status) => {
      const count = clientList.filter((c) => c.status === status).length;
      return {
        status,
        label: CLIENT_STATUS_LABEL[status],
        count,
        share: clientList.length ? (count / clientList.length) * 100 : 0,
      };
    });

    /** Trabajo vivo: nada entregado todavía, del más urgente al más lejano. */
    const inFlight = projects
      .filter((p) => p.status !== 'completado')
      .map((p) => ({ ...p, left: daysUntil(p.due) }))
      .sort((a, b) => a.left - b.left);

    return { active, revenue, upcoming, byStatus, unread, pending, pipeline, inFlight };
  }, [projects, clientList, messages]);

  /* Series de tendencia derivadas de los datos reales ---------------- */
  const series = useMemo(() => {
    const now = new Date();

    // Entregas y valor por mes durante los próximos 6 meses
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      return { y: d.getFullYear(), m: d.getMonth(), label: monthFmt.format(d) };
    });
    const perMonth = months.map(({ y, m }) => {
      const list = projects.filter((p) => {
        const d = new Date(`${p.due}T00:00:00`);
        return d.getFullYear() === y && d.getMonth() === m;
      });
      return { count: list.length, amount: list.reduce((s, p) => s + p.budget, 0) };
    });

    // Entregas semana a semana durante las próximas 6 semanas
    const perWeek = Array.from({ length: 6 }, (_, i) => {
      const from = i * 7;
      const to = from + 7;
      return projects.filter((p) => {
        const left = daysUntil(p.due);
        return p.status !== 'completado' && left >= from && left < to;
      }).length;
    });

    // Mensajes por día durante los últimos 7 días
    const perDay = Array.from({ length: 7 }, (_, i) => {
      const from = Date.now() - (i + 1) * 86_400_000;
      const to = Date.now() - i * 86_400_000;
      return messages.filter((m) => m.createdAt >= from && m.createdAt < to).length;
    }).reverse();

    const perStatus = STATUS_KEYS.map((k) => projects.filter((p) => p.status === k).length);

    return {
      months: perMonth.map((x) => x.count),
      amounts: perMonth.map((x) => x.amount),
      weeks: perWeek,
      days: perDay,
      status: perStatus,
    };
  }, [projects, messages]);

  const kpis: Kpi[] = [
    {
      label: 'Proyectos totales',
      value: String(projects.length),
      detail: `${stats.active.length} en curso · ${projects.filter((p) => p.status === 'completado').length} entregados`,
      icon: 'folder_open',
      tone: 'text-blue-600 bg-blue-50',
      series: series.status,
    },
    {
      label: 'Cartera contratada',
      value: money.format(stats.revenue),
      detail: `Media de ${money.format(projects.length ? stats.revenue / projects.length : 0)} por proyecto`,
      icon: 'payments',
      tone: 'text-emerald-600 bg-emerald-50',
      series: series.amounts,
    },
    {
      label: 'Entregas en 30 días',
      value: String(stats.upcoming.filter((p) => p.left <= 30).length),
      detail:
        stats.upcoming.length > 0
          ? `Próxima: ${stats.upcoming[0].name} · ${stats.upcoming[0].left} d`
          : 'Sin entregas pendientes',
      icon: 'event_upcoming',
      tone: 'text-amber-600 bg-amber-50',
      series: series.weeks,
    },
    {
      label: 'Mensajes sin leer',
      value: String(stats.unread),
      detail: `${messages.length} en la bandeja · ${stats.pending.length} clientes esperando`,
      icon: 'mail',
      tone: stats.unread > 0 ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 bg-slate-100',
      series: series.days,
      to: '/admin/mensajes',
      linkLabel: 'Abrir bandeja',
    },
  ];

  const recent = [...messages].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* ---------------------------------------------------------- KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const card = (
            <div className="group h-full bg-white rounded-2xl border border-slate-200 p-5 shadow-sm transition-all hover:shadow-md hover:border-slate-300">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{kpi.label}</p>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${kpi.tone}`}>
                  <span className="material-symbols-outlined text-[18px]">{kpi.icon}</span>
                </span>
              </div>

              <p className="mt-3 font-headline-sm text-3xl font-semibold text-slate-900 tabular-nums">{kpi.value}</p>
              <p className="mt-1 text-xs text-slate-500 leading-snug min-h-[2.5rem]">{kpi.detail}</p>

              <div className={`mt-1 ${kpi.tone.split(' ')[0]}`}>
                <Spark values={kpi.series} />
              </div>

              {kpi.to && (
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {kpi.linkLabel}
                  <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                </span>
              )}
            </div>
          );

          return kpi.to ? (
            <Link key={kpi.label} to={kpi.to} className="block">
              {card}
            </Link>
          ) : (
            <div key={kpi.label}>{card}</div>
          );
        })}
      </section>

      {/* ---------------------------------- Cartera · Entregas · Pipeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Cartera por estado</h2>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
              {money.format(stats.revenue)}
            </span>
          </div>
          <Donut data={stats.byStatus} total={projects.length} caption="proyectos" />
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Próximas entregas</h2>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              en vivo
            </span>
          </div>

          <ul className="mt-4 relative">
            <span className="absolute left-[41px] top-2 bottom-2 w-px bg-slate-100" aria-hidden="true" />
            {stats.upcoming.slice(0, 5).map((p) => {
              const due = new Date(`${p.due}T00:00:00`);
              const urgent = p.left <= 14;
              return (
                <li key={p.id} className="relative flex items-center gap-3 py-2">
                  <span
                    className={`w-11 shrink-0 text-center rounded-lg py-1.5 relative z-10 border ${
                      urgent ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'
                    }`}
                  >
                    <span className="block text-[10px] uppercase text-slate-500 leading-none">
                      {monthFmt.format(due)}
                    </span>
                    <span
                      className={`block text-sm font-bold leading-tight ${urgent ? 'text-red-600' : 'text-slate-800'}`}
                    >
                      {dayFmt.format(due)}
                    </span>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-800 truncate">{p.name}</span>
                    <span className="block text-xs text-slate-500 truncate">{p.client}</span>
                  </span>

                  <span
                    className={`shrink-0 text-xs font-mono font-semibold tabular-nums ${
                      urgent ? 'text-red-600' : 'text-slate-500'
                    }`}
                  >
                    {p.left} d
                  </span>
                </li>
              );
            })}
            {stats.upcoming.length === 0 && (
              <li className="py-6 text-sm text-slate-500 text-center">Sin entregas pendientes. Todo al día.</li>
            )}
          </ul>

          {stats.upcoming.length > 5 && (
            <Link
              to="/admin/proyectos"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
            >
              Ver las {stats.upcoming.length}
              <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
            </Link>
          )}
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Pipeline comercial</h2>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums">{clientList.length}</span>
          </div>

          <ul className="mt-4 space-y-3">
            {stats.pipeline.map((stage) => (
              <li key={stage.status}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="text-slate-600 truncate">{stage.label}</span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">{stage.count}</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${PIPE_COLOR[stage.status]} transition-all duration-500`}
                    style={{ width: `${stage.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <Link
            to="/admin/clientes"
            className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
          >
            Ver cartera
            <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* --------------------------------------- Trabajo · Actividad */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Trabajo en curso</h2>
            <Link
              to="/admin/proyectos"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
            >
              Todos
              <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
            </Link>
          </div>

          <table className="w-full text-left border-separate border-spacing-0">
            <thead>
              <tr>
                {['Proyecto', 'Responsable', 'Avance', 'Entrega'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.inFlight.slice(0, 6).map((p) => {
                const tone =
                  p.progress === 100 ? 'bg-emerald-500' : p.progress < 35 ? 'bg-amber-500' : 'bg-blue-600';
                const urgent = p.left <= 14;
                return (
                  <tr key={p.id} className="group hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3 border-b border-slate-100">
                      <Link
                        to={`/admin/proyectos/${p.id}/editar`}
                        className="block text-sm font-semibold text-slate-900 truncate max-w-[13rem] hover:text-blue-600"
                        title={p.name}
                      >
                        {p.name}
                      </Link>
                      <span className="block text-[11px] text-slate-500 truncate max-w-[13rem]">{p.client}</span>
                    </td>
                    <td className="px-5 py-3 border-b border-slate-100 text-xs text-slate-600 whitespace-nowrap">
                      {p.lead}
                    </td>
                    <td className="px-5 py-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full rounded-full ${tone}`} style={{ width: `${p.progress}%` }} />
                        </div>
                        <span className="text-[11px] font-mono text-slate-500 tabular-nums">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 border-b border-slate-100 whitespace-nowrap">
                      <span className="text-xs text-slate-600">{shortDate.format(new Date(`${p.due}T00:00:00`))}</span>
                      <span
                        className={`ml-2 text-[11px] font-mono font-semibold tabular-nums ${
                          p.left < 0 ? 'text-red-600' : urgent ? 'text-amber-600' : 'text-slate-400'
                        }`}
                      >
                        {p.left < 0 ? 'vencido' : `${p.left} d`}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {stats.inFlight.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-sm text-slate-500 text-center">
                    No hay proyectos abiertos. Da de alta uno para empezar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Actividad reciente</h2>
            <Link
              to="/admin/mensajes"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
            >
              Bandeja
              <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
            </Link>
          </div>

          <ul className="divide-y divide-slate-100">
            {recent.map((m) => (
              <li key={m.id}>
                <Link
                  to="/admin/mensajes"
                  className="flex items-start gap-3 px-5 py-3 hover:bg-slate-50/70 transition-colors"
                >
                  <span
                    className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      m.read ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {m.read ? 'mark_email_read' : 'mail'}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">{m.name}</span>
                      <span className="text-[11px] text-slate-400 shrink-0">{relTime(m.createdAt)}</span>
                    </span>
                    <span className="block text-xs text-slate-500 truncate">
                      {m.company || 'Sin empresa'} · {m.message}
                    </span>
                  </span>
                  {!m.read && <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 shrink-0" aria-label="Sin leer" />}
                </Link>
              </li>
            ))}
            {recent.length === 0 && (
              <li className="px-5 py-8 text-sm text-slate-500 text-center">La bandeja está vacía.</li>
            )}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------ Seguimiento comercial */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Seguimiento comercial</h2>
            <p className="mt-1 text-xs text-slate-400">
              Clientes sin proyecto aún, del más antiguo al más reciente. Tocan seguimiento.
            </p>
          </div>
          <Link
            to="/admin/clientes"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
          >
            Ver cartera
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>

        {stats.pending.length === 0 ? (
          <div className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5">
            <span className="material-symbols-outlined text-[18px] text-emerald-600">task_alt</span>
            <p className="text-sm text-emerald-800">
              Ningún cliente esperando: todos tienen proyecto asignado o están descartados.
            </p>
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {stats.pending.map((c) => (
              <li key={c.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{c.company}</p>
                    <p className="text-xs text-slate-500 truncate">{c.name}</p>
                  </div>
                  <span
                    className={`shrink-0 inline-flex px-2 py-0.5 rounded-full border text-[10px] font-semibold uppercase ${
                      c.status === 'presupuesto'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {CLIENT_STATUS_LABEL[c.status]}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      c.waiting > 7 ? 'text-red-600' : c.waiting > 2 ? 'text-amber-600' : 'text-slate-500'
                    }`}
                  >
                    {c.waiting === 0 ? 'Hoy' : `Espera ${c.waiting} d`}
                  </span>
                  <Link
                    to={`/admin/clientes/${c.id}/editar`}
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-700"
                  >
                    <span className="material-symbols-outlined text-[14px]">edit</span>
                    Ficha
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
