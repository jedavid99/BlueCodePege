import { useSyncExternalStore } from 'react';

/**
 * Bandeja de mensajes: la comparten el formulario de contacto de la landing
 * (escritura) y el panel de administración (lectura/gestión).
 * Persistida en localStorage; se actualiza en tiempo real en todas las pestañas
 * abiertas mediante un pequeño emisor de eventos.
 */

export interface ClientMessage {
  id: string;
  ticket: string;
  name: string;
  email: string;
  company: string;
  /** value del <select> de presupuesto */
  budget: string;
  /** value del radio de tipo de proyecto */
  projectType: string;
  message: string;
  nda: boolean;
  createdAt: number;
  read: boolean;
  /** true cuando es un mensaje de ejemplo precargado */
  demo?: boolean;
}

const STORAGE_KEY = 'bc-inbox';

export const BUDGET_LABEL: Record<string, string> = {
  '8500-15000': '$8,500 – $15,000 (MVP / Prototipo)',
  '18000-40000': '$18,000 – $40,000 (SaaS Core)',
  '35000+': '$35,000+ (Enterprise Mesh)',
};

export const PROJECT_TYPE_LABEL: Record<string, string> = {
  saas: 'Web & SaaS',
  cloud: 'Cloud & K8s',
  mobile: 'Apps Móviles',
  security: 'Ciberseguridad',
};

/** Mensajes de ejemplo para que la bandeja no aparezca vacía en la demo. */
const SEED: ClientMessage[] = [
  {
    id: 'm-seed-1',
    ticket: '#BC-REQ-4819',
    name: 'Carlos Mendoza',
    email: 'c.mendoza@nortecapital.mx',
    company: 'Norte Capital',
    budget: '35000+',
    projectType: 'cloud',
    message:
      'Necesitamos migrar nuestra plataforma de pagos a arquitectura event-driven sobre Kubernetes. Hoy manejamos 1.200 TPS en horas pico y el monolito ya no da abasto. Buscamos un partner que haga el diseño y la puesta en producción con nosotros.',
    nda: true,
    createdAt: Date.now() - 1000 * 60 * 42,
    read: false,
    demo: true,
  },
  {
    id: 'm-seed-2',
    ticket: '#BC-REQ-4802',
    name: 'Lucía Ferrer',
    email: 'lferrer@biotek.es',
    company: 'Biotek Salud',
    budget: '18000-40000',
    projectType: 'saas',
    message:
      'Queremos un panel de telemetría para equipos médicos conectados (Bluetooth + gateway). Requisito clave: trazabilidad completa y cumplimiento RGPD desde el día uno.',
    nda: true,
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
    read: false,
    demo: true,
  },
  {
    id: 'm-seed-3',
    ticket: '#BC-REQ-4776',
    name: 'Andrés Villalba',
    email: 'avillalba@mercadelio.com',
    company: 'Mercado Lío',
    budget: '8500-15000',
    projectType: 'mobile',
    message:
      'App de pedidos con gamificación. Tenemos diseño cerrado en Figma y busco cotización para desarrollo + publicación en las dos tiendas.',
    nda: false,
    createdAt: Date.now() - 1000 * 60 * 60 * 72,
    read: true,
    demo: true,
  },
];

let cache: ClientMessage[] | null = null;
const listeners = new Set<() => void>();

function load(): ClientMessage[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClientMessage[];
      if (Array.isArray(parsed)) {
        cache = parsed;
        return cache;
      }
    }
  } catch {
    // almacenamiento no disponible: seguimos en memoria
  }
  cache = SEED;
  persist();
  return cache;
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache ?? []));
  } catch {
    // modo privado / cuota: mantenemos solo memoria
  }
}

function emit() {
  persist();
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  // Sincroniza entre pestañas abiertas
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      try {
        cache = e.newValue ? (JSON.parse(e.newValue) as ClientMessage[]) : [];
        listeners.forEach((f) => f());
      } catch {
        /* ignorar */
      }
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', onStorage);
  };
}

export function getMessages(): ClientMessage[] {
  return load();
}

export function addMessage(input: Omit<ClientMessage, 'id' | 'ticket' | 'createdAt' | 'read'>): ClientMessage {
  const message: ClientMessage = {
    ...input,
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ticket: `#BC-REQ-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: Date.now(),
    read: false,
  };
  cache = [message, ...load()];
  emit();
  return message;
}

export function markMessage(id: string, read: boolean) {
  cache = load().map((m) => (m.id === id ? { ...m, read } : m));
  emit();
}

export function markAllRead() {
  cache = load().map((m) => ({ ...m, read: true }));
  emit();
}

export function removeMessage(id: string) {
  cache = load().filter((m) => m.id !== id);
  emit();
}

export function unreadCount(messages: ClientMessage[]): number {
  return messages.filter((m) => !m.read).length;
}

/** Hook reactivo de la bandeja. */
export function useMessages(): ClientMessage[] {
  return useSyncExternalStore(subscribe, getMessages, getMessages);
}
