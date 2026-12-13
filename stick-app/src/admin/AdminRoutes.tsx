import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from './AdminLayout';
import { ProjectsProvider } from './store';
import { Resumen } from './pages/Resumen';
import { Proyectos } from './pages/Proyectos';
import { ProjectForm } from './pages/ProjectForm';
import { Clientes } from './pages/Clientes';
import { ClientForm } from './pages/ClientForm';
import { Mensajes } from './pages/Mensajes';
import { LandingEditor } from './pages/LandingEditor';
import { Configuracion } from './pages/Configuracion';
import { Colaboradores } from './pages/Colaboradores';
import { ColaboradorForm } from './pages/ColaboradorForm';

/**
 * Rutas del panel, empaquetadas en un único chunk lazy:
 *   /admin                       → resumen
 *   /admin/mensajes              → bandeja del formulario de contacto
 *   /admin/proyectos             → listado
 *   /admin/proyectos/nuevo       → alta de proyecto (acepta ?cliente=)
 *   /admin/proyectos/:id/editar  → edición de proyecto
 *   /admin/clientes              → registro comercial con pipeline de etapas
 *   /admin/clientes/nuevo        → alta de cliente (acepta ?name=&company=&email=&ticket=)
 *   /admin/clientes/:id/editar   → edición de cliente
 *   /admin/landing              → editor de la landing (portada, secciones, redes, marca)
 *   /admin/configuracion        → perfil, contraseña y preferencias
 *   /admin/colaboradores        → cartera de colaboradores (equipo)
 *   /admin/colaboradores/nuevo  → alta de colaborador
 *   /admin/colaboradores/:id/editar → edición de colaborador
 */
export default function AdminRoutes() {
  return (
    <ProjectsProvider>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<Resumen />} />
          <Route path="proyectos" element={<Proyectos />} />
          <Route path="proyectos/nuevo" element={<ProjectForm />} />
          <Route path="proyectos/:id/editar" element={<ProjectForm />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="clientes/nuevo" element={<ClientForm />} />
          <Route path="clientes/:id/editar" element={<ClientForm />} />
          <Route path="mensajes" element={<Mensajes />} />
          <Route path="colaboradores" element={<Colaboradores />} />
          <Route path="colaboradores/nuevo" element={<ColaboradorForm />} />
          <Route path="colaboradores/:id/editar" element={<ColaboradorForm />} />
          <Route path="landing" element={<LandingEditor />} />
          <Route path="configuracion" element={<Configuracion />} />
          <Route path="*" element={<Resumen />} />
        </Route>
      </Routes>
    </ProjectsProvider>
  );
}
