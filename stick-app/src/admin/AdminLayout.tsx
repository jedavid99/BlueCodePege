import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { getSession, logout } from './auth';
import { initials } from './profile';
import { useProjects } from './store';
import { markAllRead, markMessage, unreadCount, useMessages } from '../store/inbox';
import { useSeo } from '../seo';

const NAV = [
  { to: '/admin', label: 'Resumen', icon: 'dashboard', end: true },
  { to: '/admin/mensajes', label: 'Mensajes', icon: 'mail', end: false, badge: true },
  { to: '/admin/proyectos', label: 'Proyectos', icon: 'folder_open', end: false },
  { to: '/admin/clientes', label: 'Clientes', icon: 'business', end: false },
  { to: '/admin/colaboradores', label: 'Equipo', icon: 'group', end: false },
  { to: '/admin/landing', label: 'Landing', icon: 'web', end: false },
  { to: '/admin/configuracion', label: 'Ajustes', icon: 'settings', end: false },
];

function pageTitle(pathname: string): { eyebrow: string; title: string; action?: { to: string; label: string; icon: string } } {
  if (pathname.startsWith('/admin/clientes/nuevo'))
    return { eyebrow: 'Clientes · Alta', title: 'Registrar cliente', action: { to: '/admin/clientes', label: 'Ver cartera', icon: 'contacts' } };
  if (pathname.startsWith('/admin/clientes/') && /\/editar$/.test(pathname))
    return { eyebrow: 'Clientes · Edición', title: 'Editar cliente', action: { to: '/admin/clientes', label: 'Ver cartera', icon: 'contacts' } };
  if (pathname.startsWith('/admin/proyectos/nuevo'))
    return { eyebrow: 'Proyectos · Alta', title: 'Nuevo proyecto', action: { to: '/admin/proyectos', label: 'Ver proyectos', icon: 'folder_open' } };
  if (pathname.startsWith('/admin/proyectos/') && /\/editar$/.test(pathname))
    return { eyebrow: 'Proyectos · Edición', title: 'Editar proyecto', action: { to: '/admin/proyectos', label: 'Ver proyectos', icon: 'folder_open' } };
  if (pathname.startsWith('/admin/proyectos'))
    return { eyebrow: 'Proyectos', title: 'Gestión de proyectos', action: { to: '/admin/proyectos/nuevo', label: 'Nuevo proyecto', icon: 'add' } };
  if (pathname.startsWith('/admin/colaboradores/nuevo'))
    return {
      eyebrow: 'Colaboradores · Alta',
      title: 'Registrar colaborador',
      action: { to: '/admin/colaboradores', label: 'Ver equipo', icon: 'group' },
    };
  if (pathname.startsWith('/admin/colaboradores/') && /\/editar$/.test(pathname))
    return {
      eyebrow: 'Colaboradores · Edición',
      title: 'Editar colaborador',
      action: { to: '/admin/colaboradores', label: 'Ver equipo', icon: 'group' },
    };
  if (pathname.startsWith('/admin/colaboradores'))
    return {
      eyebrow: 'Colaboradores',
      title: 'Cartera de colaboradores',
      action: { to: '/admin/colaboradores/nuevo', label: 'Nuevo colaborador', icon: 'person_add' },
    };
  if (pathname.startsWith('/admin/landing'))
    return {
      eyebrow: 'Landing',
      title: 'Editor de la landing',
      action: { to: '/', label: 'Ver la web', icon: 'open_in_new' },
    };
  if (pathname.startsWith('/admin/configuracion'))
    return { eyebrow: 'Ajustes', title: 'Configuración de la cuenta', action: { to: '/admin', label: 'Volver al resumen', icon: 'arrow_back' } };
  if (pathname.startsWith('/admin/mensajes'))
    return { eyebrow: 'Mensajes', title: 'Bandeja de clientes', action: { to: '/admin/clientes/nuevo', label: 'Registrar cliente', icon: 'person_add' } };
  if (pathname.startsWith('/admin/clientes'))
    return { eyebrow: 'Clientes', title: 'Registro de clientes', action: { to: '/admin/clientes/nuevo', label: 'Registrar cliente', icon: 'person_add' } };
  return { eyebrow: 'Resumen', title: 'Estado del portafolio', action: { to: '/admin/proyectos/nuevo', label: 'Nuevo proyecto', icon: 'add' } };
}

/**
 * Shell del panel: barra lateral, cabecera y renderizado de la ruta activa.
 * Protegido: sin sesión se redirige a /admin/login.
 */
export function AdminLayout() {
  const session = getSession();
  const { pathname } = useLocation();
  const { toast } = useProjects();
  const navigate = useNavigate();
  const messages = useMessages();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bc-admin-sidebar') === 'colapsado';
    } catch {
      return false;
    }
  });

  // El menú móvil se cierra solo al cambiar de sección.
  useEffect(() => setMenuOpen(false), [pathname]);

  // El panel no debe aparecer en los buscadores.
  useSeo({ title: 'Panel de administración', description: 'Área privada de administración de Blue Codes.', noindex: true });

  // Escape cierra el menú móvil abierto.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const toggleSidebar = () => {
    setCollapsed((v) => {
      const next = !v;
      try {
        localStorage.setItem('bc-admin-sidebar', next ? 'colapsado' : 'abierto');
      } catch {
        /* modo privado */
      }
      return next;
    });
  };

  const unread = unreadCount(messages);
  const recentUnread = messages.filter((m) => !m.read).slice(0, 5);

  if (!session) return <Navigate to="/admin/login" replace />;

  const { eyebrow, title, action } = pageTitle(pathname);

  const doLogout = () => {
    logout();
    window.location.href = '/admin/login';
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-slate-900 flex">
      {/* Barra lateral: se puede cerrar (colapsar) y volver a abrir */}
      <aside
        className={`hidden lg:flex shrink-0 flex-col bg-slate-900 text-slate-300 sticky top-0 h-screen overflow-hidden transition-[width,padding] duration-300 ease-out ${
          collapsed ? 'w-[80px] p-3' : 'w-64 p-5'
        }`}
      >
        {/* Cabecera: en modo colapsado la marca y el botón se apilan para
            que nada se recorte dentro de los 80 px del raíl. */}
        <div className={`flex items-center ${collapsed ? 'flex-col gap-2.5' : 'justify-between gap-2'}`}>
          {collapsed ? (
            <span
              className="font-headline-sm text-base uppercase tracking-wider font-bold text-white leading-none"
              title="BLUE CODES."
            >
              B<span className="text-blue-400">C.</span>
            </span>
          ) : (
            <NavLink to="/" className="font-headline-sm text-lg uppercase tracking-wider font-bold text-white">
              BLUE<span className="text-blue-400"> CODES.</span>
            </NavLink>
          )}
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={collapsed ? 'Abrir el menú lateral' : 'Cerrar el menú lateral'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Abrir menú' : 'Cerrar menú'}
            className={`h-9 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-500 flex items-center justify-center transition-colors shrink-0 ${
              collapsed ? 'w-full' : 'w-9'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">{collapsed ? 'menu_open' : 'menu'}</span>
          </button>
        </div>
        {!collapsed && (
          <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500">Panel de gestión</p>
        )}

        <nav className="mt-8 space-y-1" aria-label="Secciones del panel">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `relative flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${
                  collapsed ? 'justify-center px-3 py-2.5' : 'px-3 py-2.5'
                } ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'hover:bg-slate-800 hover:text-white'}`
              }
            >
              <span className="relative flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                {collapsed && item.badge && unread > 0 && (
                  <span
                    className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-slate-900"
                    aria-hidden="true"
                  />
                )}
              </span>
              {!collapsed && <span className="flex-1">{item.label}</span>}
              {!collapsed && item.badge && unread > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {unread}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

       

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div
              className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0"
              title={collapsed ? `${session.name} · ${session.role}` : undefined}
            >
              {initials(session.name) || 'EV'}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{session.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{session.role}</p>
              </div>
            )}
          </div>
          <div className={`mt-3 flex items-center gap-2 ${collapsed ? 'flex-col' : ''}`}>
            <NavLink
              to="/"
              title={collapsed ? 'Ver sitio' : undefined}
              className={`${collapsed ? 'w-full h-9' : 'flex-1 text-center'} px-3 py-2 rounded-lg border border-slate-700 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:border-slate-500 transition-colors flex items-center justify-center`}
            >
              {collapsed ? (
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              ) : (
                'Ver sitio'
              )}
            </NavLink>
            <button
              onClick={doLogout}
              className={`${collapsed ? 'w-full h-9' : ''} px-3 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors flex items-center justify-center`}
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Contenido */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir el menú"
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 shrink-0 rounded-lg bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono uppercase tracking-widest text-blue-600">{eyebrow}</p>
              <h1 className="font-headline-sm text-lg sm:text-2xl uppercase font-semibold text-slate-900 truncate">
                {title}
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span className="hidden md:inline-block text-xs text-slate-500">{session.email}</span>

              {/* Campana de notificaciones: mensajes sin leer */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  aria-label={`Notificaciones: ${unread} sin leer`}
                  aria-expanded={notifOpen}
                  className="relative w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {unread > 0 ? 'notifications' : 'notifications_active'}
                  </span>
                  {unread > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums border-2 border-white">
                      {unread}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <>
                    <button
                      className="fixed inset-0 z-40 cursor-default"
                      aria-label="Cerrar notificaciones"
                      onClick={() => setNotifOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-[min(22rem,calc(100vw-2rem))] bg-white rounded-xl border border-slate-200 shadow-2xl z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Notificaciones {unread > 0 && `(${unread})`}
                        </p>
                        {unread > 0 && (
                          <button
                            onClick={markAllRead}
                            className="text-[11px] font-semibold text-blue-600 hover:text-blue-700"
                          >
                            Marcar todo leído
                          </button>
                        )}
                      </div>

                      {recentUnread.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <span className="material-symbols-outlined text-3xl text-slate-300">notifications_off</span>
                          <p className="mt-2 text-sm text-slate-500">Sin notificaciones nuevas.</p>
                        </div>
                      ) : (
                        <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                          {recentUnread.map((m) => (
                            <li key={m.id}>
                              <button
                                onClick={() => {
                                  markMessage(m.id, true);
                                  setNotifOpen(false);
                                  navigate('/admin/mensajes');
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-blue-50/60 transition-colors"
                              >
                                <span className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" aria-hidden="true" />
                                  <span className="text-sm font-semibold text-slate-900 truncate">{m.name}</span>
                                  <span className="ml-auto text-[11px] text-slate-400 shrink-0">{m.company}</span>
                                </span>
                                <span className="mt-1 block text-xs text-slate-600 line-clamp-2 pl-4">{m.message}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}

                      <button
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/admin/mensajes');
                        }}
                        className="w-full px-4 py-3 bg-slate-50 border-t border-slate-100 text-xs font-bold uppercase tracking-wider text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        Ver toda la bandeja
                      </button>
                    </div>
                  </>
                )}
              </div>

              {action && (
                <NavLink
                  to={action.to}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">{action.icon}</span>
                  <span className="hidden sm:inline">{action.label}</span>
                </NavLink>
              )}
            </div>
          </div>

        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <Outlet />
        </main>
      </div>

      {/* Menú lateral en móvil: se abre y se cierra con animación */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              key="menu-backdrop"
              type="button"
              aria-label="Cerrar el menú"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm cursor-default"
            />

            <motion.aside
              key="menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menú del panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-[17rem] max-w-[85vw] bg-slate-900 text-slate-300 p-5 flex flex-col shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <NavLink to="/" className="font-headline-sm text-lg uppercase tracking-wider font-bold text-white">
                    BLUE<span className="text-blue-400"> CODES.</span>
                  </NavLink>
                  <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500">
                    Panel de gestión
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar el menú"
                  className="w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[22px]">close</span>
                </button>
              </div>

              <nav className="mt-7 space-y-1 flex-1 overflow-y-auto" aria-label="Secciones del panel">
                {NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'hover:bg-slate-800 hover:text-white'
                      }`
                    }
                  >
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && unread > 0 && (
                      <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                        {unread}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 p-3 rounded-lg bg-slate-800/70 border border-slate-700">
                <p className="flex items-center gap-2 text-xs text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  Todos los servicios operativos
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    EV
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{session.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{session.role}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <NavLink
                    to="/"
                    className="flex-1 text-center px-3 py-2 rounded-lg border border-slate-700 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                  >
                    Ver sitio
                  </NavLink>
                  <button
                    onClick={doLogout}
                    className="px-3 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                    aria-label="Cerrar sesión"
                    title="Cerrar sesión"
                  >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Aviso flotante */}
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
