import { useSyncExternalStore } from 'react';

/**
 * Perfil y preferencias del usuario del panel.
 * Persistido en localStorage y reactivo (se actualiza en todas las pestañas).
 */

export interface AdminProfile {
  name: string;
  email: string;
  role: string;
  language: 'es' | 'en';
  timezone: string;
  notifications: {
    /** Aviso de campana cuando entra un mensaje del formulario */
    newMessage: boolean;
    /** Alerta cuando una entrega está a 14 días o menos */
    deliveryAlert: boolean;
    /** Resumen de cartera y entregas cada lunes */
    weeklySummary: boolean;
    /** Recordatorio de clientes esperando presupuesto */
    followUp: boolean;
  };
  prefs: {
    /** Densidad de las tablas del panel */
    density: 'comoda' | 'compacta';
    /** Pistas de la demostración */
    demoHints: boolean;
  };
}

export const DEFAULT_PROFILE: AdminProfile = {
  name: 'Elena Vargas',
  email: 'admin@bluecodes.dev',
  role: 'Administradora',
  language: 'es',
  timezone: 'America/Argentina/Buenos_Aires',
  notifications: {
    newMessage: true,
    deliveryAlert: true,
    weeklySummary: false,
    followUp: true,
  },
  prefs: {
    density: 'comoda',
    demoHints: true,
  },
};

export const TIMEZONES = [
  { value: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires (GMT-3)' },
  { value: 'America/Mexico_City', label: 'Ciudad de México (GMT-6)' },
  { value: 'America/Bogota', label: 'Bogotá (GMT-5)' },
  { value: 'America/New_York', label: 'Nueva York (GMT-5)' },
  { value: 'Europe/Madrid', label: 'Madrid (GMT+1)' },
  { value: 'Europe/London', label: 'Londres (GMT+0)' },
];

const KEY = 'bc-admin-profile';

let cache: AdminProfile | null = null;
const listeners = new Set<() => void>();

function merge(base: AdminProfile, patch: Partial<AdminProfile>): AdminProfile {
  return {
    ...base,
    ...patch,
    notifications: { ...base.notifications, ...patch.notifications },
    prefs: { ...base.prefs, ...patch.prefs },
  };
}

function load(): AdminProfile {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      cache = merge(DEFAULT_PROFILE, JSON.parse(raw) as Partial<AdminProfile>);
      return cache;
    }
  } catch {
    // almacenamiento no disponible
  }
  cache = DEFAULT_PROFILE;
  return cache;
}

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* modo privado */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      try {
        cache = e.newValue ? (JSON.parse(e.newValue) as AdminProfile) : DEFAULT_PROFILE;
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

export function saveProfile(patch: Partial<AdminProfile>) {
  cache = merge(load(), patch);
  emit();
}

export function resetProfile() {
  cache = DEFAULT_PROFILE;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignorar */
  }
  listeners.forEach((fn) => fn());
}

export function useProfile(): AdminProfile {
  return useSyncExternalStore(subscribe, load, () => DEFAULT_PROFILE);
}

/** Iniciales del avatar del panel. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

export const LANG_LABEL: Record<AdminProfile['language'], string> = { es: 'Español', en: 'English' };
