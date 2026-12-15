import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getSession, getDemoHint, login } from './auth';
import { useSeo } from '../seo';

/**
 * Acceso al panel de administración. No hay ningún enlace desde la landing:
 * se llega escribiendo la ruta /admin/login.
 */
export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // El acceso al panel no debe aparecer en los buscadores.
  // (Hook antes del return condicional de la sesión.)
  useSeo({ title: 'Acceso administrativo', description: 'Acceso privado al panel de Blue Codes.', noindex: true });

  // Si ya hay sesión, directo al panel
  if (getSession()) return <Navigate to="/admin" replace />;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    // Simulación de latencia de red
    window.setTimeout(() => {
      const result = login(email, password);
      setLoading(false);
      if (result.ok) navigate('/admin', { replace: true });
      else setError(result.error);
    }, 450);
  };

  /** Credenciales vigentes (la contraseña puede haberse cambiado en Configuración). */
  const hint = getDemoHint();

  const fillDemo = () => {
    setEmail(hint.email);
    setPassword(hint.password);
    setError(null);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#f8f9ff]">
      {/* Panel de marca */}
      <aside className="relative hidden lg:flex flex-col justify-between p-12 bg-slate-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
          aria-hidden="true"
        />
        <div className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-blue-600/30 blur-[110px]" aria-hidden="true" />

        <div className="relative">
          <a href="/" className="font-headline-sm text-xl uppercase tracking-wider font-bold">
            BLUE<span className="text-blue-400"> CODES.</span>
          </a>
          <p className="mt-1 text-xs font-mono uppercase tracking-[0.25em] text-slate-400">Consola interna</p>
        </div>

        <div className="relative">
          <h1 className="font-headline-lg text-4xl xl:text-5xl uppercase font-bold leading-[1.1]">
            Gestión de
            <br />
            <span className="text-blue-400">proyectos</span> en vivo
          </h1>
          <p className="mt-4 max-w-md text-sm text-slate-300 leading-relaxed">
            Estado real, presupuestos, entregas y carga de equipo. Todo el portafolio de Blue Codes en un solo panel.
          </p>

          <div className="mt-8 rounded-xl border border-slate-700 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-slate-300">
            <div className="text-slate-500">// sesión protegida</div>
            <div>
              <span className="text-blue-400">const</span> acceso = <span className="text-emerald-400">verificar</span>
              (credenciales);
            </div>
            <div>
              <span className="text-blue-400">if</span> (acceso.ok) {'{'} abrirPanel(); {'}'}
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          © 2026 Blue Codes Engineering Studio · Acceso restringido
        </p>
      </aside>

      {/* Formulario */}
      <main className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Volver al sitio
          </a>

          <div className="mt-8 lg:hidden">
            <span className="font-headline-sm text-xl uppercase tracking-wider font-bold text-slate-900">
              BLUE<span className="text-blue-600"> CODES.</span>
            </span>
          </div>

          <p className="mt-8 text-xs font-mono uppercase tracking-[0.2em] text-blue-600">Acceso administrativo</p>
          <h2 className="font-headline-lg text-3xl sm:text-4xl uppercase font-bold text-slate-900 mt-2">
            Iniciar sesión
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Introduce tus credenciales de equipo para entrar al panel de proyectos.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Correo
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="tu@bluecodes.dev"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-shadow"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="••••••••••"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-shadow"
              />
            </div>

            {error && (
              <p role="alert" className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <span className="material-symbols-outlined text-[18px] mt-0.5">error</span>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/25 transition-all"
            >
              {loading && (
                <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />
              )}
              {loading ? 'Verificando…' : 'Entrar al panel'}
            </button>
          </form>

          {/* Credenciales de demostración */}
          <div className="mt-6 p-4 rounded-xl bg-white border border-dashed border-blue-300">
            <p className="text-xs text-slate-500 leading-relaxed">
              <span className="font-semibold text-slate-700">Modo demo:</span> no hay backend conectado. Usa las
              credenciales de prueba o pulsa para rellenarlas.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-mono">
              <code className="px-2 py-1 rounded bg-slate-100 text-slate-700">{hint.email}</code>
              <code className="px-2 py-1 rounded bg-slate-100 text-slate-700">{hint.password}</code>
              <button
                type="button"
                onClick={fillDemo}
                className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                Rellenar
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
