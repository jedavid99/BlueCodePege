import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  CLIENT_SOURCE_LABEL,
  CLIENT_STATUS_HINT,
  CLIENT_STATUS_LABEL,
  CLIENT_STATUS_ORDER,
  CLIENT_STATUS_STYLE,
  clientInitials,
  type Client,
  type ClientSource,
  type ClientStatus,
} from '../clients';
import { useProjects } from '../store';

const inputClass =
  'w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-shadow';
const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5';
const hintClass = 'mt-1.5 text-xs text-slate-500';
const sectionClass = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6';
const titleClass = 'flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600';

const SOURCES = Object.keys(CLIENT_SOURCE_LABEL) as ClientSource[];

interface FormErrors {
  company?: string;
  name?: string;
  email?: string;
  notes?: string;
}

/**
 * Formulario de página completa para registrar un cliente.
 *
 * Sirve para el alta desde cero (posible cliente) y para dar de alta a un
 * contacto que viene de la bandeja quedando «esperando presupuesto».
 * El campo de estado es el eje del formulario: cada etapa explica qué toca.
 */
export function ClientForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { getClient, saveClient, clientList } = useProjects();

  const existing = id ? getClient(id) : undefined;
  const isEdit = Boolean(existing);

  /** Alta desde un mensaje de la bandeja: name, company, email, ticket, notes. */
  const fromMessage = !existing && Boolean(searchParams.get('name') || searchParams.get('company'));
  const prefillStatus = (searchParams.get('status') as ClientStatus) || 'presupuesto';

  const buildInitial = (): Client => ({
    id: existing?.id ?? `c-${Math.random().toString(36).slice(2, 7)}`,
    name: existing?.name ?? searchParams.get('name') ?? '',
    company: existing?.company ?? searchParams.get('company') ?? '',
    email: existing?.email ?? searchParams.get('email') ?? '',
    phone: existing?.phone ?? '',
    sector: existing?.sector ?? '',
    website: existing?.website ?? '',
    status: existing?.status ?? prefillStatus,
    source: existing?.source ?? 'formulario',
    budget: existing?.budget ?? 0,
    notes: existing?.notes ?? searchParams.get('notes') ?? '',
    ticket: existing?.ticket ?? searchParams.get('ticket') ?? undefined,
    createdAt: existing?.createdAt ?? Date.now(),
  });

  const [form, setForm] = useState<Client>(buildInitial);
  const [errors, setErrors] = useState<FormErrors>({});

  const set = <K extends keyof Client>(key: K, value: Client[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.company.trim()) e.company = 'Indica la empresa: es el nombre con el que aparecerá en la cartera.';
    if (!form.name.trim()) e.name = 'Anota la persona de contacto con la que hablamos.';
    if (!form.email.trim()) e.email = 'Hace falta un correo para poder responderle.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(form.email.trim())) e.email = 'Ese correo no tiene un formato válido.';
    if (form.notes.trim().length > 600) e.notes = `Máximo 600 caracteres (vas por ${form.notes.trim().length}).`;
    return e;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById('client-form-errors')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    saveClient({
      ...form,
      company: form.company.trim(),
      name: form.name.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
      website: form.website.trim(),
    });
    navigate('/admin/clientes');
  };

  const hasErrors = Object.values(errors).some(Boolean);
  const duplicates = clientList.filter((c) => c.id !== form.id && c.company.toLowerCase() === form.company.trim().toLowerCase());

  const preview = useMemo(
    () => ({
      company: form.company || 'Nombre de la empresa',
      name: form.name || 'Persona de contacto',
      email: form.email || 'correo@empresa.com',
      sector: form.sector || 'Sector',
      notes: form.notes || 'Las notas de seguimiento quedan visibles aquí en la ficha del cliente.',
      budget: form.budget,
      status: form.status,
    }),
    [form],
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/clientes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          Volver a la cartera
        </Link>

        {fromMessage && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-700">
            <span className="material-symbols-outlined text-[15px]">forward_to_inbox</span>
            Dado de alta desde la bandeja
          </span>
        )}
      </div>

      {hasErrors && (
        <div id="client-form-errors" role="alert" className="flex items-start gap-2.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5">
          <span className="material-symbols-outlined text-[18px] mt-0.5">error</span>
          <span>Faltan datos obligatorios. Revisa los avisos en rojo más abajo.</span>
        </div>
      )}

      {duplicates.length > 0 && (
        <div className="flex items-start gap-2.5 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3.5">
          <span className="material-symbols-outlined text-[18px] mt-0.5">warning</span>
          <span>
            Ya existe un registro de <strong>{form.company.trim()}</strong>. Puedes editarlo desde la cartera para no
            duplicar el seguimiento.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Columna principal: el formulario */}
        <div className="xl:col-span-2 space-y-5">
          {/* 1. Etapa del cliente (el eje del flujo) */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">filter_list</span>
              ¿En qué etapa está este cliente?
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              El estado define qué hacemos a continuación. Puedes cambiarlo en cualquier momento desde la cartera.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Etapa del cliente">
              {CLIENT_STATUS_ORDER.map((key) => {
                const active = form.status === key;
                return (
                  <label
                    key={key}
                    className={`relative flex gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      active ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-100' : 'border-slate-200 bg-slate-50/50 hover:border-blue-300'
                    } ${key === 'descartado' ? 'sm:col-span-2' : ''}`}
                  >
                    <input
                      type="radio"
                      name="client-status"
                      className="sr-only"
                      checked={active}
                      onChange={() => set('status', key)}
                    />
                    <span className={`mt-0.5 w-3.5 h-3.5 rounded-full shrink-0 border-2 ${active ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}`} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-slate-900">{CLIENT_STATUS_LABEL[key]}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{CLIENT_STATUS_HINT[key]}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 2. Empresa */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">business</span>
              Empresa
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="c-company">
                  Nombre de la empresa *
                </label>
                <input
                  id="c-company"
                  className={inputClass}
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                  placeholder="Ej. Norte Capital"
                  aria-invalid={Boolean(errors.company)}
                />
                {errors.company && <p className="mt-1.5 text-xs text-red-600">{errors.company}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="c-sector">
                  Sector
                </label>
                <input
                  id="c-sector"
                  className={inputClass}
                  value={form.sector}
                  onChange={(e) => set('sector', e.target.value)}
                  placeholder="Ej. Banca & Fintech"
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="c-website">
                  Sitio web
                </label>
                <input
                  id="c-website"
                  className={inputClass}
                  value={form.website}
                  onChange={(e) => set('website', e.target.value)}
                  placeholder="ejemplo.com"
                />
              </div>
            </div>
          </section>

          {/* 3. Contacto */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">person</span>
              Persona de contacto
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="c-name">
                  Nombre y apellido *
                </label>
                <input
                  id="c-name"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="c-email">
                  Correo *
                </label>
                <input
                  id="c-email"
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="nombre@empresa.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="c-phone">
                  Teléfono
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="+54 11 5555 0000"
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="c-source">
                  Origen del contacto
                </label>
                <select id="c-source" className={`${inputClass} cursor-pointer`} value={form.source} onChange={(e) => set('source', e.target.value as ClientSource)}>
                  {SOURCES.map((key) => (
                    <option key={key} value={key}>
                      {CLIENT_SOURCE_LABEL[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* 4. Comercial */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">payments</span>
              Comercial
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="c-budget">
                  Presupuesto propuesto (USD)
                </label>
                <input
                  id="c-budget"
                  type="number"
                  min={0}
                  step={1000}
                  className={inputClass}
                  value={form.budget}
                  onChange={(e) => set('budget', Number(e.target.value))}
                />
                <p className={hintClass}>Déjalo en 0 si todavía no se cotizó.</p>
              </div>

              <div>
                <label className={labelClass} htmlFor="c-ticket">
                  Ticket asociado
                </label>
                <input
                  id="c-ticket"
                  className={inputClass}
                  value={form.ticket ?? ''}
                  onChange={(e) => set('ticket', e.target.value || undefined)}
                  placeholder="#BC-REQ-0000"
                />
                <p className={hintClass}>Si vino del formulario de contacto, se rellena solo.</p>
              </div>
            </div>
          </section>

          {/* 5. Notas */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">history</span>
              Notas de seguimiento
            </h2>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600" htmlFor="c-notes">
                  Qué se habló y qué falta
                </label>
                <span className={`text-[11px] font-mono ${form.notes.length > 600 ? 'text-red-600' : 'text-slate-400'}`}>
                  {form.notes.length}/600
                </span>
              </div>
              <textarea
                id="c-notes"
                rows={5}
                className={inputClass}
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder="Reunión del 05/12: interesado en migración a Kubernetes. Falta enviar propuesta con dos alcances. Presupuesto aproximado: $45.000."
                aria-invalid={Boolean(errors.notes)}
              />
              {errors.notes && <p className="mt-1.5 text-xs text-red-600">{errors.notes}</p>}
            </div>
          </section>
        </div>

        {/* Columna lateral: previsualización + acciones */}
        <aside className="xl:sticky xl:top-28 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <p className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-blue-600 border-b border-slate-100">
              Así se verá en la cartera
            </p>

            <div className="p-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {clientInitials(preview.company) || '—'}
                </span>
                <div className="min-w-0">
                  <p className="font-headline-sm text-base uppercase font-semibold text-slate-900 leading-tight truncate">
                    {preview.company}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{preview.name}</p>
                </div>
              </div>

              <p className="mt-3">
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wide ${CLIENT_STATUS_STYLE[preview.status]}`}
                >
                  {CLIENT_STATUS_LABEL[preview.status]}
                </span>
              </p>

              <p className="mt-2 text-xs text-slate-500">
                {preview.sector} · {preview.email}
              </p>
              {preview.budget > 0 && (
                <p className="mt-2 text-sm font-mono font-semibold text-emerald-700">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(preview.budget)}
                </p>
              )}
              <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-4">{preview.notes}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <button
              type="submit"
              className="w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/25 transition-all"
            >
              {isEdit ? 'Guardar cambios' : 'Registrar cliente'}
            </button>
            <Link
              to="/admin/clientes"
              className="block w-full px-5 py-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider text-center hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </Link>
            <p className="text-[11px] text-slate-500 leading-relaxed text-center">
              Los campos con <span className="text-red-500">*</span> son obligatorios.
            </p>
          </div>
        </aside>
      </div>
    </form>
  );
}
