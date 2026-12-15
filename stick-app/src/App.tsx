import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Privacidad } from './pages/Privacidad';
import { Terminos } from './pages/Terminos';
import { Seguridad } from './pages/Seguridad';

// El área admin solo se descarga si alguien escribe la ruta
const AdminLogin = lazy(() => import('./admin/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminRoutes = lazy(() => import('./admin/AdminRoutes'));

function AdminFallback() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#f8f9ff]">
      <span className="w-8 h-8 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" aria-hidden="true" />
      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">Cargando panel…</p>
    </div>
  );
}

/** Al cambiar de página, volvemos arriba (el hash de anclas se gestiona aparte). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/seguridad" element={<Seguridad />} />
        {/* /* necesario: sin el comodín solo coincidiría con /admin exacto y las
            rutas hijas (/admin/proyectos/nuevo…) caerían en el catch-all */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminRoutes />
            </Suspense>
          }
        />
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminLogin />
            </Suspense>
          }
        />
        {/* 404 real: antes este comodín renderizaba la home con HTTP 200
            (soft 404) y Google podía indexar la misma página bajo
            cualquier URL inexistente. NotFound se marca noindex. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
