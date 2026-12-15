import { Link } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { useSeo } from '../seo';

/** Enlaces de vuelta a la home: mismo patrón que la navegación primaria. */
const LINKS = [
  { to: '/#servicios', label: 'Servicios', icon: 'terminal' },
  { to: '/#galeria', label: 'Galería', icon: 'grid_view' },
  { to: '/#tarifas', label: 'Tarifas', icon: 'payments' },
  { to: '/#contacto', label: 'Contacto', icon: 'mail' },
];

/**
 * 404 real.
 *
 * Antes cualquier ruta inexistente renderizaba la home con HTTP 200 (soft 404):
 * Google indexaba la misma página bajo cientos de URLs. Aquí devolvemos un
 * contenido propio, enlazamos de vuelta y marcamos noindex mientras la URL
 * no exista de verdad.
 */
export function NotFound() {
  useSeo({
    title: 'Página no encontrada',
    description:
      'La página que buscas no existe o ha cambiado de dirección. Vuelve al inicio de Blue Codes o explora nuestras secciones.',
    noindex: true,
  });

  return (
    <div className="bg-[#f8f9ff] text-slate-900 min-h-screen flex flex-col">
      <Nav />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 sm:pt-32 pb-20">
        <div className="w-full max-w-2xl text-center">
          <p className="font-headline-lg text-7xl sm:text-8xl font-bold text-blue-600 tracking-tight">404</p>

          <h1 className="font-headline-lg text-3xl sm:text-4xl uppercase font-bold tracking-tight text-slate-900 mt-4">
            Página no encontrada
          </h1>

          <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
            La dirección que intentas abrir no existe o se ha movido. Prueba con uno de estos accesos rápidos.
          </p>

          {/* h2 intermedio: mantiene la jerarquía (h1 → h2 → h3 del footer) */}
          <h2 className="sr-only">Accesos rápidos</h2>

          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-4 shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
              >
                <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <span className="material-symbols-outlined text-[18px]">{l.icon}</span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">{l.label}</span>
              </Link>
            ))}
          </div>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-blue-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">home</span>
              Volver al inicio
            </Link>
            <Link
              to="/#contacto"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold uppercase tracking-wider hover:border-slate-400 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">mail</span>
              Contactar
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
