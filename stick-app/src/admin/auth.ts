/**
 * Autenticación de demostración (sin backend).
 * La sesión vive en sessionStorage: al cerrar el navegador se elimina.
 * En producción esto se sustituye por una llamada a la API + cookie httpOnly.
 */
const SESSION_KEY = 'bc-admin-session';
/** Contraseña vigente: la demo permite cambiarla y persiste en el navegador. */
const PASSWORD_KEY = 'bc-admin-password';

/** Credenciales de demo. En producción vendrían de VITE_ADMIN_* o del backend. */
const DEMO_EMAIL = 'admin@bluecodes.dev';
const DEMO_PASSWORD = 'bluecodes2026';

export interface Session {
  email: string;
  name: string;
  role: string;
  at: number;
}

export const DEMO_HINT = { email: DEMO_EMAIL, password: DEMO_PASSWORD };

/** Correo de acceso: el de la Configuración (por defecto el de demostración). */
function readProfile(): { name: string; role: string; email: string } {
  try {
    const raw = localStorage.getItem('bc-admin-profile');
    if (raw) {
      const p = JSON.parse(raw) as { name?: string; role?: string; email?: string };
      const email = p.email?.trim().toLowerCase();
      return {
        name: p.name?.trim() || 'Elena Vargas',
        role: p.role?.trim() || 'Administradora',
        email: email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : DEMO_EMAIL,
      };
    }
  } catch {
    /* ignorar */
  }
  return { name: 'Elena Vargas', role: 'Administradora', email: DEMO_EMAIL };
}

function getProfileEmail(): string {
  return readProfile().email;
}

/** Credenciales que ahora mismo válidas (la contraseña puede haberse cambiado). */
export function getDemoHint(): { email: string; password: string } {
  return { email: getProfileEmail(), password: getStoredPassword() };
}

function getStoredPassword(): string {
  try {
    return localStorage.getItem(PASSWORD_KEY) ?? DEMO_PASSWORD;
  } catch {
    return DEMO_PASSWORD;
  }
}

/**
 * Cambia la contraseña de la demo.
 * Sin backend: se guarda en el navegador. En producción sería un POST a /api
 * con verificación por código y cookie httpOnly.
 */
export function changePassword(
  current: string,
  next: string,
  confirm: string,
): { ok: true } | { ok: false; error: string } {
  if (current !== getStoredPassword()) return { ok: false, error: 'La contraseña actual no coincide.' };
  if (next.length < 8) return { ok: false, error: 'La nueva contraseña necesita al menos 8 caracteres.' };
  if (!/[a-zA-Z]/.test(next) || !/\d/.test(next))
    return { ok: false, error: 'Combina al menos una letra y un número.' };
  if (next !== confirm) return { ok: false, error: 'La confirmación no coincide con la nueva contraseña.' };
  if (next === current) return { ok: false, error: 'La nueva contraseña es igual a la actual.' };

  try {
    localStorage.setItem(PASSWORD_KEY, next);
  } catch {
    return { ok: false, error: 'No se pudo guardar: el navegador bloquea el almacenamiento local.' };
  }
  return { ok: true };
}

/** Vuelve a la contraseña de demostración original. */
export function resetPassword() {
  try {
    localStorage.removeItem(PASSWORD_KEY);
  } catch {
    /* ignorar */
  }
}

export function getSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

/** Actualiza nombre/cargo en la sesión abierta (la refleja la barra lateral). */
export function updateSession(patch: Partial<Pick<Session, 'name' | 'role' | 'email'>>): Session | null {
  const session = getSession();
  if (!session) return null;
  const next: Session = { ...session, ...patch };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
  } catch {
    /* ignorar */
  }
  return next;
}

export function login(email: string, password: string): { ok: true; session: Session } | { ok: false; error: string } {
  const normalized = email.trim().toLowerCase();

  if (!normalized || !password) {
    return { ok: false, error: 'Completa el correo y la contraseña.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized)) {
    return { ok: false, error: 'Ese correo no tiene un formato válido.' };
  }
  const profile = readProfile();
  const identity = normalized === DEMO_EMAIL || normalized === profile.email;
  if (!identity || password !== getStoredPassword()) {
    return { ok: false, error: 'Credenciales incorrectas. Revisa el correo o la contraseña.' };
  }

  const session: Session = {
    email: normalized,
    name: profile.name,
    role: profile.role,
    at: Date.now(),
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, session };
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}
