import { useState, type FormEvent } from 'react';
import { changePassword, getSession, resetPassword, updateSession } from '../auth';
import {
  DEFAULT_PROFILE,
  LANG_LABEL,
  TIMEZONES,
  initials,
  saveProfile,
  useProfile,
  type AdminProfile,
} from '../profile';
import { useProjects } from '../store';
import { useSite } from '../../store/site';
import { getMessages } from '../../store/inbox';
import { getTeam } from '../../store/team';
import { Switch, hintClass, inputClass, labelClass, sectionClass, titleClass } from '../ui';

const DATE_FMT = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'long',
  timeStyle: 'short',
});

/** Fuerza de la contraseña, de 0 a 4. */
function strength(value: string): { score: number; label: string; tone: string } {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^a-zA-Z0-9]/.test(value) && value.length >= 12) score++;
  const labels = ['Muy débil', 'Débil', 'Aceptable', 'Fuerte', 'Excelente'];
  const tones = ['bg-red-500', 'bg-red-400', 'bg-amber-400', 'bg-blue-500', 'bg-emerald-500'];
  return { score, label: labels[score], tone: tones[score] };
}

export function Configuracion() {
  const profile = useProfile();
  const site = useSite();
  const { notify } = useProjects();
  const session = getSession();

  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [pwdError, setPwdError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const pwd = strength(next);

  const setField = <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => {
    saveProfile({ [key]: value } as Partial<AdminProfile>);
    // La barra lateral y el encabezado muestran la sesión abierta
    if (key === 'name') updateSession({ name: value as string });
    else if (key === 'role') updateSession({ role: value as string });
    else if (key === 'email') updateSession({ email: value as string });
  };

  const submitPassword = (event: FormEvent) => {
    event.preventDefault();
    const result = changePassword(current, next, confirm);
    if (!result.ok) {
      setPwdError(result.error);
      return;
    }
    setPwdError(null);
    setCurrent('');
    setNext('');
    setConfirm('');
    notify('Contraseña actualizada. Se usará la próxima vez que inicies sesión.');
  };

  const exportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: 'Exportación local del panel Blue Codes (demo sin backend).',
      profile,
      site,
      team: getTeam(),
      messages: getMessages(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bluecodes-datos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Datos exportados como JSON.');
  };

  const resetAll = () => {
    ['bc-site', 'bc-inbox', 'bc-admin-profile', 'bc-admin-password', 'bc-team'].forEach((key) => {
      try {
        localStorage.removeItem(key);
      } catch {
        /* ignorar */
      }
    });
    window.location.href = '/admin/configuracion';
  };

  const notif = profile.notifications;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      {/* Columna principal */}
      <div className="xl:col-span-2 space-y-5">
        {/* 1. Perfil */}
        <section className={sectionClass}>
          <h2 className={titleClass}>
            <span className="material-symbols-outlined text-[16px]">account_circle</span>
            Perfil
          </h2>

          <div className="mt-5 flex items-center gap-4">
            <span className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-blue-600/25 shrink-0">
              {initials(profile.name) || '—'}
            </span>
            <div className="min-w-0">
              <p className="font-headline-sm text-lg uppercase font-semibold text-slate-900 truncate">{profile.name}</p>
              <p className="text-sm text-slate-500">{profile.role}</p>
              <p className="text-[11px] font-mono text-slate-400">Vista del avatar en la barra lateral</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="pf-name">
                Nombre
              </label>
              <input id="pf-name" className={inputClass} value={profile.name} onChange={(e) => setField('name', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-email">
                Correo de acceso
              </label>
              <input id="pf-email" type="email" className={inputClass} value={profile.email} onChange={(e) => setField('email', e.target.value)} />
              <p className={hintClass}>Es el correo con el que entrarás al panel.</p>
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-role">
                Cargo
              </label>
              <input id="pf-role" className={inputClass} value={profile.role} onChange={(e) => setField('role', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-lang">
                Idioma del panel
              </label>
              <select
                id="pf-lang"
                className={`${inputClass} cursor-pointer`}
                value={profile.language}
                onChange={(e) => setField('language', e.target.value as AdminProfile['language'])}
              >
                {(Object.keys(LANG_LABEL) as AdminProfile['language'][]).map((key) => (
                  <option key={key} value={key}>
                    {LANG_LABEL[key]}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="pf-tz">
                Zona horaria
              </label>
              <select
                id="pf-tz"
                className={`${inputClass} cursor-pointer`}
                value={profile.timezone}
                onChange={(e) => setField('timezone', e.target.value)}
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* 2. Seguridad */}
        <section className={sectionClass}>
          <h2 className={titleClass}>
            <span className="material-symbols-outlined text-[16px]">lock</span>
            Seguridad
          </h2>

          <form onSubmit={submitPassword} noValidate className="mt-5 space-y-4">
            <div>
              <label className={labelClass} htmlFor="pf-current">
                Contraseña actual
              </label>
              <input
                id="pf-current"
                type="password"
                autoComplete="current-password"
                className={inputClass}
                value={current}
                onChange={(e) => {
                  setCurrent(e.target.value);
                  setPwdError(null);
                }}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="pf-next">
                Nueva contraseña
              </label>
              <input
                id="pf-next"
                type="password"
                autoComplete="new-password"
                className={inputClass}
                value={next}
                onChange={(e) => {
                  setNext(e.target.value);
                  setPwdError(null);
                }}
                aria-invalid={Boolean(pwdError)}
              />
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${pwd.tone}`} style={{ width: `${(pwd.score / 4) * 100}%` }} />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 w-24 text-right">{next ? pwd.label : '—'}</span>
              </div>
              <p className={hintClass}>Mínimo 8 caracteres, con letra y número.</p>
            </div>

            <div>
              <label className={labelClass} htmlFor="pf-confirm">
                Repite la nueva contraseña
              </label>
              <input
                id="pf-confirm"
                type="password"
                autoComplete="new-password"
                className={inputClass}
                value={confirm}
                onChange={(e) => {
                  setConfirm(e.target.value);
                  setPwdError(null);
                }}
                aria-invalid={Boolean(pwdError)}
              />
            </div>

            {pwdError && (
              <p role="alert" className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
                <span className="material-symbols-outlined text-[16px]">error</span>
                {pwdError}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
              >
                Cambiar contraseña
              </button>
              <button
                type="button"
                onClick={() => {
                  resetPassword();
                  notify('Contraseña restablecida a la de demostración.');
                }}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
              >
                Restablecer la de demo
              </button>
            </div>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-100">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Sesión actual</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-emerald-600">verified_user</span>
                Este dispositivo
              </span>
              <span>Abierta el {session ? DATE_FMT.format(new Date(session.at)) : '—'}</span>
              <span className="font-mono text-xs text-slate-400">Vence al cerrar el navegador</span>
            </div>
          </div>
        </section>

        {/* 3. Notificaciones */}
        <section className={sectionClass}>
          <h2 className={titleClass}>
            <span className="material-symbols-outlined text-[16px]">notifications</span>
            Notificaciones
          </h2>
          <p className="mt-2 text-sm text-slate-500">Qué te avisa el panel mientras trabajas.</p>

          <div className="mt-3 divide-y divide-slate-100">
            <Switch
              label="Mensajes nuevos del formulario"
              hint="Campana con contador cuando un cliente escribe desde la landing."
              checked={notif.newMessage}
              onChange={(v) => saveProfile({ notifications: { ...notif, newMessage: v } })}
            />
            <Switch
              label="Entregas urgentes"
              hint="Aviso cuando un proyecto está a 14 días o menos de su fecha."
              checked={notif.deliveryAlert}
              onChange={(v) => saveProfile({ notifications: { ...notif, deliveryAlert: v } })}
            />
            <Switch
              label="Clientes esperando presupuesto"
              hint="Recordatorio de seguimiento para los que quedaron en espera."
              checked={notif.followUp}
              onChange={(v) => saveProfile({ notifications: { ...notif, followUp: v } })}
            />
            <Switch
              label="Resumen semanal por correo"
              hint="Informe de cartera, entregas y mensajes cada lunes."
              checked={notif.weeklySummary}
              onChange={(v) => saveProfile({ notifications: { ...notif, weeklySummary: v } })}
            />
          </div>
        </section>

        {/* 4. Preferencias del panel */}
        <section className={sectionClass}>
          <h2 className={titleClass}>
            <span className="material-symbols-outlined text-[16px]">tune</span>
            Preferencias del panel
          </h2>

          <div className="mt-4">
            <p className={labelClass}>Densidad de las tablas</p>
            <div className="flex gap-2">
              {(['comoda', 'compacta'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setField('prefs', { ...profile.prefs, density: key })}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
                    profile.prefs.density === key
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {key === 'comoda' ? 'Cómoda' : 'Compacta'}
                </button>
              ))}
            </div>
            <p className={hintClass}>Afecta al listado de proyectos: separación entre filas.</p>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            <Switch
              label="Pistas de la demostración"
              hint="Muestra avisos de que no hay backend conectado en las pantallas de gestión."
              checked={profile.prefs.demoHints}
              onChange={(v) => saveProfile({ prefs: { ...profile.prefs, demoHints: v } })}
            />
          </div>
        </section>

        {/* 5. Datos */}
        <section className={sectionClass}>
          <h2 className={titleClass}>
            <span className="material-symbols-outlined text-[16px]">database</span>
            Datos y restablecimiento
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Todo vive en tu navegador. Puedes exportarlo o volver al estado inicial del diseño.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={exportData}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              Exportar JSON
            </button>

            {confirmReset ? (
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors"
                >
                  Sí, borrar todo
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-600 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider hover:bg-red-50 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                Restablecer todo
              </button>
            )}
          </div>

          <ul className="mt-4 space-y-1.5 text-xs text-slate-500">
            <li>· Ajustes de la landing (marca, portada, secciones, redes)</li>
            <li>· Perfil y contraseña de este panel</li>
            <li>· Bandeja de mensajes de clientes</li>
            <li>· Cartera de colaboradores</li>
          </ul>
        </section>
      </div>

      {/* Columna lateral: resumen */}
      <aside className="xl:sticky xl:top-28 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <p className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-blue-600 border-b border-slate-100">
            Tu cuenta
          </p>
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0">
                {initials(profile.name)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{profile.name}</p>
                <p className="text-xs text-slate-500 truncate">{profile.role}</p>
              </div>
            </div>

            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Idioma</dt>
                <dd className="font-semibold text-slate-700">{LANG_LABEL[profile.language]}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Zona horaria</dt>
                <dd className="font-semibold text-slate-700 text-right">
                  {TIMEZONES.find((t) => t.value === profile.timezone)?.label ?? profile.timezone}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-400">Tablas</dt>
                <dd className="font-semibold text-slate-700">
                  {profile.prefs.density === 'comoda' ? 'Cómoda' : 'Compacta'}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Avisos activos</p>
          <ul className="mt-3 space-y-2 text-sm">
            {(
              [
                ['newMessage', 'Mensajes nuevos'],
                ['deliveryAlert', 'Entregas urgentes'],
                ['followUp', 'Seguimiento comercial'],
                ['weeklySummary', 'Resumen semanal'],
              ] as const
            ).map(([key, label]) => (
              <li key={key} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${notif[key] ? 'bg-blue-600' : 'bg-slate-300'}`} aria-hidden="true" />
                <span className={notif[key] ? 'text-slate-700' : 'text-slate-400'}>{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Secciones en la landing</span>
            <span className="font-mono font-semibold text-slate-700">{site.sections.filter((s) => s.visible).length}/11</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          Los cambios se guardan automáticamente en este navegador. Valores por defecto:{' '}
          <button
            type="button"
            onClick={() => {
              saveProfile(DEFAULT_PROFILE);
              notify('Perfil restaurado al valor inicial.');
            }}
            className="font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-2"
          >
            restaurar perfil
          </button>
          .
        </p>
      </aside>
    </div>
  );
}
