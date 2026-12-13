import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CATEGORIES, STATUS_LABEL, type Project, type ProjectStatus } from '../projects';
import { CLIENT_STATUS_LABEL } from '../clients';
import { useProjects } from '../store';

const STATUS_KEYS = Object.keys(STATUS_LABEL) as ProjectStatus[];

/** Deriva el sector de la landing a partir del sector declarado al cliente. */
function guessCategory(sector: string): string {
  const s = sector.toLowerCase();
  if (/fintech|banca|financ/.test(s)) return 'Fintech';
  if (/salud|health|bio|m[eé]dic/.test(s)) return 'HealthTech';
  if (/seguridad|security|defensa|ciber/.test(s)) return 'Security';
  if (/cloud|devops|infra|k8s|\bia\b|\bai\b/.test(s)) return 'Cloud & DevOps';
  if (/commerce|comercio|retail|e-?commerce/.test(s)) return 'Commerce';
  if (/media|audio|audiovisual|entret/.test(s)) return 'Audio & Media';
  if (/saas|b2b|software/.test(s)) return 'SaaS';
  if (/data|anal[ií]tic|analytics|datos/.test(s)) return 'Data & Analytics';
  return CATEGORIES[0];
}

const inputClass =
  'w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-shadow';
const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5';
const hintClass = 'mt-1.5 text-xs text-slate-500';

interface FormErrors {
  name?: string;
  client?: string;
  summary?: string;
  demoUrl?: string;
  image?: string;
}

/**
 * Formulario de página completa (no modal) para crear o editar un proyecto:
 * recoge todo lo que se muestra en la landing (foto, demo, tecnologías,
 * empresa y descripción) más la planificación interna.
 */
export function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { getProject, save, clients, clientList } = useProjects();

  const existing = id ? getProject(id) : undefined;
  const isEdit = Boolean(existing);

  /**
   * Alta lanzada desde la ficha de un cliente aprobado: ?cliente= precarga
   * el nombre de la empresa y su sector en el formulario.
   */
  const fromClient = searchParams.get('cliente') ?? '';
  const linkedClient = fromClient ? clientList.find((c) => c.company === fromClient) : undefined;

  const [form, setForm] = useState<Project>(
    existing ?? {
      id: `p-${Math.random().toString(36).slice(2, 7)}`,
      name: '',
      client: fromClient,
      category: linkedClient ? guessCategory(linkedClient.sector) : CATEGORIES[0],
      summary: '',
      image: '',
      demoUrl: '',
      tech: [],
      status: 'planificacion',
      progress: 0,
      budget: 0,
      due: new Date().toISOString().slice(0, 10),
      lead: '',
    },
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [tagInput, setTagInput] = useState('');

  const set = <K extends keyof Project>(key: K, value: Project[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  /** Subida local: se lee como dataURL para la previsualización. */
  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((e) => ({ ...e, image: 'El archivo debe ser una imagen (JPG, PNG, WebP…).' }));
      return;
    }
    if (file.size > 3_000_000) {
      setErrors((e) => ({ ...e, image: 'La imagen supera 3 MB. Comprímela antes de subirla.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set('image', String(reader.result));
    reader.readAsDataURL(file);
  };

  const addTag = () => {
    const value = tagInput.trim().replace(/,$/, '');
    if (!value) return;
    if (!form.tech.includes(value)) set('tech', [...form.tech, value]);
    setTagInput('');
  };

  const removeTag = (tag: string) => set('tech', form.tech.filter((t) => t !== tag));

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Ponle un nombre al proyecto: es el título que verá todo el mundo en la landing.';
    if (!form.client.trim()) e.client = 'Indica la empresa o cliente del proyecto.';
    if (!form.summary.trim()) e.summary = 'Escribe la descripción que se muestra en la tarjeta de la galería.';
    if (form.summary.trim().length > 240) e.summary = `Máximo 240 caracteres (vas por ${form.summary.trim().length}).`;
    if (form.demoUrl.trim() && !/^https?:\/\/\S+\.\S+/i.test(form.demoUrl.trim()))
      e.demoUrl = 'El demo debe ser una URL completa, por ejemplo https://demo.tuempresa.com';
    if (form.image && !form.image.startsWith('/images/') && !form.image.startsWith('data:') && !/^https?:\/\//i.test(form.image))
      e.image = 'Usa una ruta local (/images/…), una URL (https://…) o sube un archivo.';
    return e;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById('form-errors')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    save({ ...form, name: form.name.trim(), client: form.client.trim(), summary: form.summary.trim() });
    navigate('/admin/proyectos');
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const preview = useMemo(
    () => ({
      category: form.category || 'Sector',
      name: form.name || 'Nombre del proyecto',
      client: form.client || 'Empresa',
      summary: form.summary || 'La descripción que escribas aquí es exactamente lo que se mostrará en la tarjeta de la galería de la landing.',
      image: form.image,
      tech: form.tech,
    }),
    [form],
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/admin/proyectos"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          Volver al listado
        </Link>

        {linkedClient && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
            <span className="material-symbols-outlined text-[15px]">handshake</span>
            Proyecto para {linkedClient.company} · {CLIENT_STATUS_LABEL[linkedClient.status]}
          </span>
        )}
      </div>

      {hasErrors && (
        <div id="form-errors" role="alert" className="flex items-start gap-2.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3.5">
          <span className="material-symbols-outlined text-[18px] mt-0.5">error</span>
          <span>
            Faltan datos obligatorios o hay campos con formato incorrecto. Revisa los avisos en rojo más abajo.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Columna principal: el formulario */}
        <div className="xl:col-span-2 space-y-5">
          {/* 1. Información básica */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <span className="material-symbols-outlined text-[16px]">badge</span>
              Información básica
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="p-name">Nombre del proyecto *</label>
                <input
                  id="p-name"
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Ej. Orbit Billing Engine"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="p-client">Empresa / cliente *</label>
                <input
                  id="p-client"
                  className={inputClass}
                  list="client-options"
                  value={form.client}
                  onChange={(e) => set('client', e.target.value)}
                  placeholder="Ej. Nova Bank Corp"
                  aria-invalid={Boolean(errors.client)}
                />
                <datalist id="client-options">
                  {clients.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.client && <p className="mt-1.5 text-xs text-red-600">{errors.client}</p>}
                <p className={hintClass}>Empieca a escribir: si ya existe, aparece en la lista.</p>
              </div>

              <div>
                <label className={labelClass} htmlFor="p-category">Sector (etiqueta de la landing)</label>
                <select id="p-category" className={`${inputClass} cursor-pointer`} value={form.category} onChange={(e) => set('category', e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="p-lead">Responsable interno</label>
                <input
                  id="p-lead"
                  className={inputClass}
                  value={form.lead}
                  onChange={(e) => set('lead', e.target.value)}
                  placeholder="Ej. Sofía R."
                />
              </div>
            </div>
          </section>

          {/* 2. Imagen del proyecto */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <span className="material-symbols-outlined text-[16px]">image</span>
              Foto del proyecto
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Es la captura que aparece en la galería de la landing. Formato apaisado recomendado (16:10), máximo 3 MB.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-5">
              <div className="flex-1 space-y-3">
                <label
                  htmlFor="p-image-file"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dashed border-blue-300 bg-blue-50/50 text-sm font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">upload</span>
                  Subir imagen desde mi equipo
                  <input
                    id="p-image-file"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => onFile(e.target.files?.[0])}
                  />
                </label>

                <div>
                  <label className={labelClass} htmlFor="p-image">…o pega una ruta / URL</label>
                  <input
                    id="p-image"
                    className={inputClass}
                    value={form.image.startsWith('data:') ? '' : form.image}
                    onChange={(e) => set('image', e.target.value)}
                    placeholder="/images/proyecto.svg o https://…/captura.jpg"
                    disabled={form.image.startsWith('data:')}
                    aria-invalid={Boolean(errors.image)}
                  />
                </div>
                {errors.image && <p className="text-xs text-red-600">{errors.image}</p>}

                {form.image && (
                  <button
                    type="button"
                    onClick={() => set('image', '')}
                    className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors"
                  >
                    Quitar imagen
                  </button>
                )}
              </div>

              {/* Previsualización */}
              <div className="sm:w-56 shrink-0">
                <p className={labelClass}>Vista previa</p>
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <div className="aspect-[16/10] bg-white flex items-center justify-center overflow-hidden">
                    {form.image ? (
                      <img src={form.image} alt="Vista previa de la imagen del proyecto" className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-3xl text-slate-300">image_not_supported</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Enlaces */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <span className="material-symbols-outlined text-[16px]">link</span>
              Enlaces
            </h2>

            <div className="mt-5">
              <label className={labelClass} htmlFor="p-demo">Link del demo en vivo</label>
              <input
                id="p-demo"
                type="url"
                className={inputClass}
                value={form.demoUrl}
                onChange={(e) => set('demoUrl', e.target.value)}
                placeholder="https://demo.bluecodes.dev/mi-proyecto"
                aria-invalid={Boolean(errors.demoUrl)}
              />
              {errors.demoUrl ? (
                <p className="mt-1.5 text-xs text-red-600">{errors.demoUrl}</p>
              ) : (
                <p className={hintClass}>Se mostrará como botón «Ver demo» en la tarjeta de la landing.</p>
              )}
              {form.demoUrl && !errors.demoUrl && (
                <a
                  href={form.demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Probar enlace
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              )}
            </div>
          </section>

          {/* 4. Contenido de la landing */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <span className="material-symbols-outlined text-[16px]">web</span>
              Información que se muestra en la landing
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600" htmlFor="p-summary">
                    Descripción (tarjeta de la galería) *
                  </label>
                  <span className={`text-[11px] font-mono ${form.summary.length > 240 ? 'text-red-600' : 'text-slate-400'}`}>
                    {form.summary.length}/240
                  </span>
                </div>
                <textarea
                  id="p-summary"
                  rows={3}
                  className={inputClass}
                  value={form.summary}
                  onChange={(e) => set('summary', e.target.value)}
                  placeholder="Qué construimos, para quién y qué resultado obtuvo. Una o dos frases."
                  aria-invalid={Boolean(errors.summary)}
                />
                {errors.summary && <p className="mt-1.5 text-xs text-red-600">{errors.summary}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="p-tech">Tecnología usada</label>
                <div className="flex gap-2">
                  <input
                    id="p-tech"
                    className={inputClass}
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ',') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Escribe una tecnología y pulsa Intro"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-4 rounded-lg bg-slate-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors"
                  >
                    Añadir
                  </button>
                </div>

                {form.tech.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {form.tech.map((tag) => (
                      <li key={tag} className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="w-5 h-5 rounded-full flex items-center justify-center text-blue-500 hover:bg-blue-100 hover:text-blue-800"
                          aria-label={`Quitar ${tag}`}
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={hintClass}>Añade las tecnologías: Next.js, Go, Kafka… se mostrarán bajo el título.</p>
                )}
              </div>
            </div>
          </section>

          {/* 5. Planificación */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              Planificación interna
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="p-status">Estado</label>
                <select id="p-status" className={`${inputClass} cursor-pointer`} value={form.status} onChange={(e) => set('status', e.target.value as ProjectStatus)}>
                  {STATUS_KEYS.map((key) => (
                    <option key={key} value={key}>{STATUS_LABEL[key]}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass} htmlFor="p-due">Fecha de entrega</label>
                <input id="p-due" type="date" className={inputClass} value={form.due} onChange={(e) => set('due', e.target.value)} />
              </div>

              <div>
                <label className={labelClass} htmlFor="p-progress">Avance: {form.progress} %</label>
                <input
                  id="p-progress"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={form.progress}
                  onChange={(e) => set('progress', Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>0</span><span>50</span><span>100</span>
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="p-budget">Presupuesto (USD)</label>
                <input
                  id="p-budget"
                  type="number"
                  min={0}
                  step={1000}
                  className={inputClass}
                  value={form.budget}
                  onChange={(e) => set('budget', Number(e.target.value))}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Columna lateral: previsualización de la landing + acciones */}
        <aside className="xl:sticky xl:top-28 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <p className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-blue-600 border-b border-slate-100">
              Así se verá en la landing
            </p>

            <div className="p-4">
              <div className="aspect-[16/10] rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                {preview.image ? (
                  <img src={preview.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center px-4">
                    <span className="material-symbols-outlined text-3xl text-slate-300">image</span>
                    <p className="mt-1 text-xs text-slate-400">Sin imagen todavía</p>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[11px] uppercase tracking-wider text-blue-600 font-semibold">{preview.category}</p>
              <h3 className="mt-1 font-headline-sm text-lg uppercase font-semibold text-slate-900 leading-tight">
                {preview.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{preview.client}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{preview.summary}</p>

              {preview.tech.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {preview.tech.map((t) => (
                    <li key={t} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-600">
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {form.demoUrl && !errors.demoUrl && (
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-blue-600">
                  Ver demo
                  <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <button
              type="submit"
              className="w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/25 transition-all"
            >
              {isEdit ? 'Guardar cambios' : 'Crear proyecto'}
            </button>
            <Link
              to="/admin/proyectos"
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
