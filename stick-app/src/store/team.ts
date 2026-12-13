import { useSyncExternalStore } from 'react';

/**
 * Colaboradores del estudio.
 *
 * Es la única fuente de verdad: la página del panel escribe aquí y la sección
 * «Equipo» de la landing lee del mismo almacén, así que lo que se dé de alta
 * o se edite se publica en la web. Persistido en localStorage.
 */

export type CollaboratorStatus = 'activo' | 'colaboracion' | 'baja';

export const COLLAB_STATUS_ORDER: CollaboratorStatus[] = ['activo', 'colaboracion', 'baja'];

export const COLLAB_STATUS_LABEL: Record<CollaboratorStatus, string> = {
  activo: 'Equipo activo',
  colaboracion: 'Colaboración puntual',
  baja: 'Baja',
};

export const COLLAB_STATUS_HINT: Record<CollaboratorStatus, string> = {
  activo: 'Forma parte del día a día: aparece en el equipo mientras esté activo.',
  colaboracion: 'Entra por proyecto o por picos de carga; su ficha queda guardada.',
  baja: 'Ya no colabora: se conserva el historial pero no se le asignan cosas nuevas.',
};

export const COLLAB_STATUS_STYLE: Record<CollaboratorStatus, string> = {
  activo: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  colaboracion: 'bg-blue-50 text-blue-700 border-blue-200',
  baja: 'bg-slate-100 text-slate-500 border-slate-200',
};

export interface Collaborator {
  id: string;
  name: string;
  /** Cargo que se muestra bajo el nombre */
  role: string;
  /** Etiqueta pequeña sobre la foto */
  badge: string;
  /** Cita o frase destacada de la ficha */
  quote: string;
  tags: string[];
  photo: string;
  email: string;
  linkedin: string;
  /** Alta en el estudio, formato AAAA-MM */
  joinedAt: string;
  status: CollaboratorStatus;
  /** ¿Aparece en la sección Equipo de la landing? */
  featured: boolean;
  /** Notas internas: no se publican */
  notes: string;
}

/** Fotos disponibles en el selector del formulario (placeholders mientras no hay reales). */
export const PHOTO_LIBRARY = [
  '/images/team-alejandro.svg',
  '/images/team-sofia.svg',
  '/images/team-david.svg',
  '/images/team-camila.svg',
  '/images/aura-ledger.svg',
  '/images/vitalis-biosync.svg',
  '/images/aura-soundworks.svg',
  '/images/shieldcore.svg',
  '/images/kubernetes-mesh.svg',
  '/images/devops-suites.svg',
];

export const newCollaboratorId = () => `t-${Math.random().toString(36).slice(2, 7)}`;

export const SEED_COLLABORATORS: Collaborator[] = [
  {
    id: 't-alex',
    name: 'Alejandro Morales',
    role: 'Chief Software Architect',
    badge: 'Co-Founder & Architect',
    quote: '«La elegancia del software no se mide en líneas, sino en su capacidad para resistir la escala sin inmutarse.»',
    tags: ['Arquitectura Distribuida', 'Go / Rust', 'Kubernetes'],
    photo: '/images/team-alejandro.svg',
    email: 'alejandro@bluecodes.dev',
    linkedin: 'https://www.linkedin.com/in/bluecodes',
    joinedAt: '2016-03',
    status: 'activo',
    featured: true,
    notes: 'Firma técnica de cada arquitectura. Muy disponible para revisiones de diseño.',
  },
  {
    id: 't-sofia',
    name: 'Sofía Valenzuela',
    role: 'VP of Product Design & Frontend',
    badge: 'VP Product Design',
    quote: '«La fricción en la interfaz es un fallo de empatía; el diseño debe ser tan invisible como intuitivo.»',
    tags: ['Design Systems', 'React / Next.js'],
    photo: '/images/team-sofia.svg',
    email: 'sofia@bluecodes.dev',
    linkedin: 'https://www.linkedin.com/in/bluecodes',
    joinedAt: '2017-09',
    status: 'activo',
    featured: true,
    notes: 'Dueña del design system. Pasa las entregas de frontend por su revisión.',
  },
  {
    id: 't-david',
    name: 'David Navarrete',
    role: 'Head of Cloud Infra & SecOps',
    badge: 'Cloud & Security Lead',
    quote: '«La seguridad y la resiliencia no son características opcionales, son los cimientos del software crítico.»',
    tags: ['AWS Multi-Region', 'Terraform', 'Zero-Trust'],
    photo: '/images/team-david.svg',
    email: 'david@bluecodes.dev',
    linkedin: 'https://www.linkedin.com/in/bluecodes',
    joinedAt: '2018-01',
    status: 'activo',
    featured: true,
    notes: 'Guardia de incidentes: on-call rotativo con Alejandro.',
  },
  {
    id: 't-camila',
    name: 'Camila Rivas',
    role: 'Lead Mobile Engineer & AI',
    badge: 'Mobile & AI Lead',
    quote: '«El rendimiento móvil no admite concesiones: 60 FPS consistentes y sincronización fluida siempre.»',
    tags: ['Swift / SwiftUI', 'React Native', 'Edge AI'],
    photo: '/images/team-camila.svg',
    email: 'camila@bluecodes.dev',
    linkedin: 'https://www.linkedin.com/in/bluecodes',
    joinedAt: '2019-06',
    status: 'activo',
    featured: true,
    notes: 'Coordina la integración de modelos en cliente.',
  },
];

const KEY = 'bc-team';

let cache: Collaborator[] | null = null;
const listeners = new Set<() => void>();

function load(): Collaborator[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Collaborator[];
      if (Array.isArray(parsed)) {
        // Si vino corrupto o vacío, volvemos a los colaboradores de partida
        cache = parsed.length > 0 ? parsed : SEED_COLLABORATORS;
        return cache;
      }
    }
  } catch {
    // almacenamiento no disponible
  }
  cache = SEED_COLLABORATORS;
  return cache;
}

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* modo privado / cuota */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      try {
        cache = e.newValue ? (JSON.parse(e.newValue) as Collaborator[]) : SEED_COLLABORATORS;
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

/** Reemplaza la lista completa (orden, altas, ediciones, bajas). */
export function setTeam(list: Collaborator[]) {
  cache = list;
  emit();
}

/** Da de alta o modifica un colaborador (según exista su id). */
export function saveCollaborator(person: Collaborator) {
  const list = load();
  const index = list.findIndex((c) => c.id === person.id);
  if (index === -1) setTeam([...list, person]);
  else {
    const next = [...list];
    next[index] = person;
    setTeam(next);
  }
}

export function removeCollaborator(id: string) {
  setTeam(load().filter((c) => c.id !== id));
}

/** Cambia el estado sin pasar por el formulario. */
export function setCollaboratorStatus(id: string, status: CollaboratorStatus) {
  setTeam(load().map((c) => (c.id === id ? { ...c, status } : c)));
}

/** Sube o baja a un colaborador dentro del orden de la landing. */
export function moveCollaborator(id: string, delta: number) {
  const list = [...load()];
  const index = list.findIndex((c) => c.id === id);
  const target = index + delta;
  if (index < 0 || target < 0 || target >= list.length) return;
  const [item] = list.splice(index, 1);
  list.splice(target, 0, item);
  setTeam(list);
}

/** Vuelve a los cuatro colaboradores originales. */
export function resetTeam() {
  setTeam(SEED_COLLABORATORS);
}

export function useTeam(): Collaborator[] {
  return useSyncExternalStore(subscribe, load, () => SEED_COLLABORATORS);
}

/** Lectura fuera de React (exportaciones, informes). */
export function getTeam(): Collaborator[] {
  return load();
}

/** Iniciales para el avatar cuando la foto no carga. */
export function collaboratorInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** Correo válido (vacío también vale: es opcional). */
export const isEmail = (value: string) => value.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim());

/** Enlace opcional: si viene, debe empezar por http(s). */
export const isUrl = (value: string) => value.trim() === '' || /^https?:\/\/\S+\.\S+/i.test(value.trim());
