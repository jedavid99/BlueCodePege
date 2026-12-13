import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  COLLAB_STATUS_HINT,
  COLLAB_STATUS_LABEL,
  COLLAB_STATUS_ORDER,
  COLLAB_STATUS_STYLE,
  PHOTO_LIBRARY,
  collaboratorInitials,
  isEmail,
  isUrl,
  newCollaboratorId,
  saveCollaborator,
  useTeam,
  type Collaborator,
  type CollaboratorStatus,
} from '../../store/team';
import { useProjects } from '../store';
import { hintClass, inputClass, labelClass, sectionClass, titleClass } from '../ui';

interface FormErrors {
  name?: string;
  role?: string;
  email?: string;
  linkedin?: string;
  quote?: string;
  tags?: string;
  notes?: string;
}

/**
 * Formulario de página completa para dar de alta o editar a un colaborador.
 * La foto y la visibilidad en la landing se deciden aquí, con la ficha
 * previsualizándose en vivo a la derecha.
 */
export function ColaboradorForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const team = useTeam();
  const { notify } = useProjects();

  const existing = id ? team.find((c) => c.id === id) : undefined;
  const isEdit = Boolean(existing);

  const buildInitial = (): Collaborator => ({
    id: existing?.id ?? newCollaboratorId(),
    name: existing?.name ?? '',
    role: existing?.role ?? '',
    badge: existing?.badge ?? '',
    quote: existing?.quote ?? '',
    tags: existing?.tags ?? [],
    photo: existing?.photo ?? PHOTO_LIBRARY[0],
    email: existing?.email ?? '',
    linkedin: existing?.linkedin ?? '',
    joinedAt: existing?.joinedAt ?? new Date().toISOString().slice(0, 7),
    status: existing?.status ?? 'activo',
    featured: existing?.featured ?? true,
    notes: existing?.notes ?? '',
  });

  const [form, setForm] = useState<Collaborator>(buildInitial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [tag, setTag] = useState('');

  const set = <K extends keyof Collaborator>(key: K, value: Collaborator[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const addTag = () => {
    const value = tag.trim();
    if (!value) return;
    if (form.tags.includes(value)) {
      setErrors((e) => ({ ...e, tags: 'Esa especialidad ya está en la lista.' }));
      return;
    }
    if (form.tags.length >= 8) {
      setErrors((e) => ({ ...e, tags: 'Máximo 8 especialidades.' }));
      return;
    }
    set('tags', [...form.tags, value]);
    setTag('');
  };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Hace falta el nombre: es lo que se lee primero en la ficha.';
    if (!form.role.trim()) e.role = 'Indica el cargo o la función dentro del estudio.';
    if (!isEmail(form.email)) e.email = 'Ese correo no tiene un formato válido.';
    if (!isUrl(form.linkedin)) e.linkedin = 'El enlace debe empezar por https://';
    if (form.quote.trim().length > 240) e.quote = `Máximo 240 caracteres (vas por ${form.quote.trim().length}).`;
    if (form.notes.trim().length > 600) e.notes = `Máximo 600 caracteres (vas por ${form.notes.trim().length}).`;
    return e;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById('collab-form-errors')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    saveCollaborator({
      ...form,
      name: form.name.trim(),
      role: form.role.trim(),
      badge: form.badge.trim(),
      quote: form.quote.trim(),
      email: form.email.trim(),
      linkedin: form.linkedin.trim(),
      notes: form.notes.trim(),
    });
    notify(isEdit ? 'Cambios guardados.' : `${form.name.trim()} se añadió a la cartera.`);
    navigate('/admin/colaboradores');
  };

  const preview = useMemo(
    () => ({
      name: form.name || 'Nombre y apellido',
      role: form.role || 'Cargo en el estudio',
      badge: form.badge || 'Etiqueta sobre la foto',
      quote: form.quote || '«La frase destacada de la ficha aparece aquí, igual que en la landing.»',
      tags: form.tags,
      photo: form.photo,
      status: form.status,
      featured: form.featured,
    }),
    [form],
  );

  const hasErrors = Object.values(errors).some(Boolean);
  const duplicates = team.filter((c) => c.id !== form.id && c.name.trim().toLowerCase() === form.name.trim().toLowerCase() && form.name.trim() !== '');

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/colaboradores"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          Volver a la cartera
        </Link>

        <Link
          to="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-blue-600 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          Ver la landing
        </Link>
      </div>

      {hasErrors && (
        <div
          id="collab-form-errors"
          role="alert"
          className="flex items-start gap-2.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5"
        >
          <span className="material-symbols-outlined text-[18px] mt-0.5">error</span>
          <span>Faltan datos obligatorios. Revisa los avisos en rojo más abajo.</span>
        </div>
      )}

      {duplicates.length > 0 && (
        <div className="flex items-start gap-2.5 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3.5">
          <span className="material-symbols-outlined text-[18px] mt-0.5">warning</span>
          <span>
            Ya hay un <strong>{duplicates[0].name}</strong> en la cartera. Edítalo desde el listado para no duplicar.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Columna principal */}
        <div className="xl:col-span-2 space-y-5">
          {/* 1. Estado y publicación */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">workspace_premium</span>
              Estado y visibilidad
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              El estado decide si seguimos trabajando con esa persona y si puede aparecer en la web.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Estado del colaborador">
              {COLLAB_STATUS_ORDER.map((key) => {
                const active = form.status === key;
                return (
                  <label
                    key={key}
                    className={`relative flex flex-col gap-1.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      active ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-100' : 'border-slate-200 bg-slate-50/50 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="collab-status"
                      className="sr-only"
                      checked={active}
                      onChange={() => set('status', key as CollaboratorStatus)}
                    />
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-3.5 h-3.5 rounded-full shrink-0 border-2 ${active ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold text-slate-900">{COLLAB_STATUS_LABEL[key]}</span>
                    </span>
                    <span className="text-xs leading-relaxed text-slate-500">{COLLAB_STATUS_HINT[key]}</span>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800">Publicar en la sección Equipo</p>
                <p className={hintClass}>
                  Si está apagado, la ficha se queda solo en el panel. Las bajas nunca se publican, aunque lo dejes
                  activado.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.featured}
                aria-label="Publicar en la landing"
                onClick={() => set('featured', !form.featured)}
                className={`relative shrink-0 w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                  form.featured ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.featured ? 'translate-x-5' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </section>

          {/* 2. Identidad */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">badge</span>
              Identidad
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="col-name">
                  Nombre y apellido *
                </label>
                <input
                  id="col-name"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Ej. Marina Ortega"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="col-role">
                  Cargo o función *
                </label>
                <input
                  id="col-role"
                  className={inputClass}
                  value={form.role}
                  onChange={(e) => set('role', e.target.value)}
                  placeholder="Ej. Lead Data Engineer"
                  aria-invalid={Boolean(errors.role)}
                />
                {errors.role && <p className="mt-1.5 text-xs text-red-600">{errors.role}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="col-badge">
                  Etiqueta sobre la foto
                </label>
                <input
                  id="col-badge"
                  className={inputClass}
                  value={form.badge}
                  onChange={(e) => set('badge', e.target.value)}
                  placeholder="Ej. Data & AI Lead"
                  maxLength={40}
                />
                <p className={hintClass}>El texto pequeño en mayúsculas encima del nombre en la tarjeta.</p>
              </div>
            </div>
          </section>

          {/* 3. Foto */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">photo_camera</span>
              Foto
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Elige una imagen disponible o pega la ruta de una subida propia (recomendado: retrato vertical 3:4).
            </p>

            <div className="mt-4 grid grid-cols-5 sm:grid-cols-10 gap-2">
              {PHOTO_LIBRARY.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => set('photo', src)}
                  aria-pressed={form.photo === src}
                  aria-label={`Usar ${src.split('/').pop()}`}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    form.photo === src ? 'border-blue-500 ring-2 ring-blue-100' : 'border-transparent hover:border-blue-300'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  {form.photo === src && (
                    <span className="absolute inset-0 bg-blue-600/25 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px] drop-shadow">check</span>
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <label className={labelClass} htmlFor="col-photo">
                Ruta o URL de la foto
              </label>
              <input
                id="col-photo"
                className={inputClass}
                value={form.photo}
                onChange={(e) => set('photo', e.target.value)}
                placeholder="/images/team-mi-foto.svg"
              />
              <p className={hintClass}>Puedes arrastrar archivos a <code>public/images/</code> y apuntar aquí.</p>
            </div>
          </section>

          {/* 4. Ficha pública */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">format_quote</span>
              Ficha pública
            </h2>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-1.5">
                <label className={labelClass} htmlFor="col-quote">
                  Frase destacada
                </label>
                <span className={`text-[11px] font-mono ${form.quote.length > 240 ? 'text-red-600' : 'text-slate-400'}`}>
                  {form.quote.length}/240
                </span>
              </div>
              <textarea
                id="col-quote"
                rows={3}
                className={inputClass}
                value={form.quote}
                onChange={(e) => set('quote', e.target.value)}
                placeholder="«El rendimiento es parte del contrato con quien usa el producto.»"
                aria-invalid={Boolean(errors.quote)}
              />
              {errors.quote && <p className="mt-1.5 text-xs text-red-600">{errors.quote}</p>}
            </div>

            <div className="mt-5">
              <label className={labelClass} htmlFor="col-tag">
                Especialidades
              </label>
              <div className="flex gap-2">
                <input
                  id="col-tag"
                  className={inputClass}
                  value={tag}
                  onChange={(e) => {
                    setTag(e.target.value);
                    setErrors((x) => ({ ...x, tags: undefined }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Escribe una y pulsa Intro"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 rounded-lg bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                >
                  Añadir
                </button>
              </div>

              {form.tags.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {form.tags.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => set('tags', form.tags.filter((x) => x !== item))}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                        aria-label={`Quitar ${item}`}
                      >
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={hintClass}>Añade entre 2 y 4: son las que se ven en la tarjeta.</p>
              )}
              {errors.tags && <p className="mt-1.5 text-xs text-red-600">{errors.tags}</p>}
            </div>
          </section>

          {/* 5. Contacto */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">contact_mail</span>
              Contacto
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="col-email">
                  Correo
                </label>
                <input
                  id="col-email"
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="nombre@bluecodes.dev"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <p className="mt-1.5 text-xs text-red-600">{errors.email}</p> : <p className={hintClass}>No se publica: solo para el panel.</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="col-linkedin">
                  LinkedIn
                </label>
                <input
                  id="col-linkedin"
                  className={inputClass}
                  value={form.linkedin}
                  onChange={(e) => set('linkedin', e.target.value)}
                  placeholder="https://www.linkedin.com/in/…"
                  aria-invalid={Boolean(errors.linkedin)}
                />
                {errors.linkedin && <p className="mt-1.5 text-xs text-red-600">{errors.linkedin}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="col-joined">
                  Alta en el estudio
                </label>
                <input
                  id="col-joined"
                  type="month"
                  className={inputClass}
                  value={form.joinedAt}
                  onChange={(e) => set('joinedAt', e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* 6. Notas internas */}
          <section className={sectionClass}>
            <h2 className={titleClass}>
              <span className="material-symbols-outlined text-[16px]">lock</span>
              Notas internas
            </h2>

            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <label className={labelClass} htmlFor="col-notes">
                  No se publican
                </label>
                <span className={`text-[11px] font-mono ${form.notes.length > 600 ? 'text-red-600' : 'text-slate-400'}`}>
                  {form.notes.length}/600
                </span>
              </div>
              <textarea
                id="col-notes"
                rows={4}
                className={inputClass}
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder="Disponibilidad, tarifa, proyectos en los que entra, alertas de agenda…"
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
              Así se verá en la landing
            </p>

            {/* Réplica de la tarjeta de Equipo */}
            <div className="p-4">
              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="relative h-44 bg-slate-100">
                  <img src={preview.photo} alt={preview.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-blue-200">{preview.badge}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-headline-sm text-sm uppercase font-bold text-slate-900 leading-tight">{preview.name}</p>
                  <p className="text-[11px] uppercase tracking-wider text-blue-600 font-medium mt-0.5">{preview.role}</p>
                  <blockquote className="mt-3 text-[11px] text-slate-600 italic border-l-2 border-blue-200 pl-2.5 leading-relaxed line-clamp-4">
                    {preview.quote}
                  </blockquote>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {preview.tags.slice(0, 4).map((item) => (
                      <span key={item} className="px-2 py-0.5 rounded bg-slate-100 text-[9px] font-mono text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <p>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wide ${COLLAB_STATUS_STYLE[preview.status]}`}
                  >
                    {COLLAB_STATUS_LABEL[preview.status]}
                  </span>
                </p>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="material-symbols-outlined text-[15px]">
                    {preview.featured && preview.status !== 'baja' ? 'visibility' : 'visibility_off'}
                  </span>
                  {preview.featured && preview.status !== 'baja'
                    ? 'Se publica en la sección Equipo'
                    : 'Solo en el panel, no sale en la web'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <button
              type="submit"
              className="w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/25 transition-all"
            >
              {isEdit ? 'Guardar cambios' : 'Registrar colaborador'}
            </button>
            <Link
              to="/admin/colaboradores"
              className="block w-full px-5 py-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider text-center hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </Link>
            <p className="text-[11px] text-slate-500 leading-relaxed text-center">
              Los campos con <span className="text-red-500">*</span> son obligatorios. Avatar actual:{' '}
              <span className="font-semibold text-slate-700">{collaboratorInitials(form.name) || '—'}</span>
            </p>
          </div>
        </aside>
      </div>
    </form>
  );
}
