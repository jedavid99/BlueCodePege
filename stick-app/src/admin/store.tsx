import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { CLIENT_SEED_LIST, CLIENT_STATUS_LABEL, type Client, type ClientStatus } from './clients';
import { PROJECT_SEED, type Project } from './projects';

interface ProjectsContextValue {
  projects: Project[];
  getProject: (id: string) => Project | undefined;
  /** Alta o edición de proyectos */
  save: (project: Project) => void;
  remove: (id: string) => void;
  /** Empresas con proyecto (para el datalist del formulario) */
  clients: string[];

  /** Registro comercial de clientes */
  clientList: Client[];
  getClient: (id: string) => Client | undefined;
  saveClient: (client: Client) => void;
  removeClient: (id: string) => void;
  /** Cambio rápido de etapa desde el listado */
  setClientStatus: (id: string, status: ClientStatus) => void;

  toast: string | null;
  notify: (message: string) => void;
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

/**
 * Estado compartido del panel (proyectos y clientes) entre todas sus páginas.
 * Vive dentro del chunk lazy del admin.
 */
export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(PROJECT_SEED);
  const [clientList, setClientList] = useState<Client[]>(CLIENT_SEED_LIST);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const save = useCallback(
    (project: Project) => {
      setProjects((list) => {
        const exists = list.some((p) => p.id === project.id);
        return exists ? list.map((p) => (p.id === project.id ? project : p)) : [project, ...list];
      });
      notify(`Proyecto «${project.name}» guardado.`);
    },
    [notify],
  );

  const remove = useCallback(
    (id: string) => {
      setProjects((list) => {
        const target = list.find((p) => p.id === id);
        if (target) notify(`Proyecto «${target.name}» eliminado.`);
        return list.filter((p) => p.id !== id);
      });
    },
    [notify],
  );

  const saveClient = useCallback(
    (client: Client) => {
      setClientList((list) => {
        const exists = list.some((c) => c.id === client.id);
        return exists ? list.map((c) => (c.id === client.id ? client : c)) : [client, ...list];
      });
      notify(`Cliente «${client.company}» guardado.`);
    },
    [notify],
  );

  const removeClient = useCallback(
    (id: string) => {
      setClientList((list) => {
        const target = list.find((c) => c.id === id);
        if (target) notify(`Cliente «${target.company}» eliminado del registro.`);
        return list.filter((c) => c.id !== id);
      });
    },
    [notify],
  );

  const setClientStatus = useCallback(
    (id: string, status: ClientStatus) => {
      const target = clientList.find((c) => c.id === id);
      if (!target || target.status === status) return;
      setClientList((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
      notify(`«${target.company}» → ${CLIENT_STATUS_LABEL[status]}.`);
    },
    [clientList, notify],
  );

  const value = useMemo<ProjectsContextValue>(() => {
    const companies = [...new Set(projects.map((p) => p.client))].sort((a, b) => a.localeCompare(b));
    return {
      projects,
      getProject: (id) => projects.find((p) => p.id === id),
      save,
      remove,
      clients: companies,

      clientList,
      getClient: (id) => clientList.find((c) => c.id === id),
      saveClient,
      removeClient,
      setClientStatus,

      toast,
      notify,
    };
  }, [projects, save, remove, clientList, saveClient, removeClient, setClientStatus, toast, notify]);

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects debe usarse dentro de <ProjectsProvider>');
  return ctx;
}
