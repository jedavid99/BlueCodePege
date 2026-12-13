/**
 * Registro de clientes del panel: desde el posible cliente que escribe
 * hasta la empresa con trabajos realizados.
 *
 * Pipeline: posible → esperando presupuesto → aprobado → en curso → histórico
 */

export type ClientStatus =
  | 'posible'
  | 'presupuesto'
  | 'aprobado'
  | 'activo'
  | 'historial'
  | 'descartado';

export type ClientSource =
  | 'formulario'
  | 'referido'
  | 'linkedin'
  | 'outbound'
  | 'evento'
  | 'otro';

export interface Client {
  id: string;
  /** Persona de contacto */
  name: string;
  /** Empresa */
  company: string;
  email: string;
  phone: string;
  sector: string;
  website: string;
  status: ClientStatus;
  /** De dónde vino el contacto */
  source: ClientSource;
  /** Presupuesto propuesto en USD (0 = aún sin cuantificar) */
  budget: number;
  /** Notas de seguimiento: qué se habló, qué falta, próximos pasos */
  notes: string;
  /** Ticket del mensaje de la bandeja del que vino, si aplica */
  ticket?: string;
  createdAt: number;
}

export const CLIENT_STATUS_LABEL: Record<ClientStatus, string> = {
  posible: 'Posible cliente',
  presupuesto: 'Esperando presupuesto',
  aprobado: 'Presupuesto aprobado',
  activo: 'Trabajos en curso',
  historial: 'Trabajos realizados',
  descartado: 'Descartado',
};

export const CLIENT_STATUS_STYLE: Record<ClientStatus, string> = {
  posible: 'bg-slate-100 text-slate-700 border-slate-200',
  presupuesto: 'bg-amber-50 text-amber-700 border-amber-200',
  aprobado: 'bg-blue-50 text-blue-700 border-blue-200',
  activo: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  historial: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  descartado: 'bg-red-50 text-red-600 border-red-200',
};

/** Explicación de cada etapa, para el formulario y los filtros. */
export const CLIENT_STATUS_HINT: Record<ClientStatus, string> = {
  posible: 'Escribió o lo contactamos: todavía no hay propuesta enviada. Ideal para dar seguimiento.',
  presupuesto: 'Propuesta enviada y a la espera de aprobación. No avanzamos a proyecto hasta que confirme.',
  aprobado: 'Presupuesto confirmado: este cliente ya puede pasar a registrar su proyecto.',
  activo: 'Tenemos proyectos en curso con esta empresa.',
  historial: 'Empresa con trabajos entregados en el pasado. Buen candidato para un nuevo encargo.',
  descartado: 'Sin continuidad por ahora. Se conserva el registro por si reaparece.',
};

export const CLIENT_SOURCE_LABEL: Record<ClientSource, string> = {
  formulario: 'Formulario de contacto',
  referido: 'Recomendación / referido',
  linkedin: 'LinkedIn',
  outbound: 'Prospección directa',
  evento: 'Evento o feria',
  otro: 'Otro',
};

/** Orden del pipeline, de menor a mayor avance. */
export const CLIENT_STATUS_ORDER: ClientStatus[] = [
  'posible',
  'presupuesto',
  'aprobado',
  'activo',
  'historial',
  'descartado',
];

const DAY = 86_400_000;
const now = Date.now();

const CLIENT_SEED: Client[] = [
  {
    id: 'c-001',
    name: 'Carlos Mendoza',
    company: 'Norte Capital',
    email: 'c.mendoza@nortecapital.mx',
    phone: '+52 55 4123 8890',
    sector: 'Banca & Fintech',
    website: 'nortecapital.mx',
    status: 'presupuesto',
    source: 'formulario',
    budget: 45000,
    notes:
      'Migración event-driven sobre Kubernetes. Propuesta enviada el 04/12 con dos opciones de alcance. Pendiente de aprobación de la junta directora; reunión el 10/12. Le escribí el 05/12 para confirmar recepción.',
    ticket: '#BC-REQ-4819',
    createdAt: now - 42 * 60_000,
  },
  {
    id: 'c-002',
    name: 'Lucía Ferrer',
    company: 'Biotek Salud',
    email: 'lferrer@biotek.es',
    phone: '+34 91 662 1140',
    sector: 'Salud digital',
    website: 'biotek.es',
    status: 'posible',
    source: 'linkedin',
    budget: 0,
    notes:
      'Busca panel de telemetría para equipos médicos con cumplimiento RGPD. Aún no hemos enviado propuesta: falta reunión de descubrimiento para dimensionar integración Bluetooth + gateway.',
    ticket: '#BC-REQ-4802',
    createdAt: now - 26 * 3600_000,
  },
  {
    id: 'c-003',
    name: 'Andrés Villalba',
    company: 'Mercado Lío',
    email: 'avillalba@mercadelio.com',
    phone: '+54 11 5032 7719',
    sector: 'Comercio digital',
    website: 'mercadelio.com',
    status: 'aprobado',
    source: 'referido',
    budget: 28000,
    notes:
      'Presupuesto de app de pedidos aprobado el 05/12. Diseño cerrado en Figma. Pendiente: registrar el proyecto con alcance de desarrollo + publicación en las dos tiendas.',
    ticket: '#BC-REQ-4776',
    createdAt: now - 3 * DAY,
  },
  {
    id: 'c-004',
    name: 'Elena Duarte',
    company: 'Nova Bank Corp',
    email: 'e.duarte@novabank.com',
    phone: '+1 415 555 0142',
    sector: 'Banca & Fintech',
    website: 'novabank.com',
    status: 'activo',
    source: 'evento',
    budget: 136000,
    notes:
      'Dos proyectos en curso (Ledger y Onboarding 360). Reunión quincenal de seguimiento los martes. Contacto principal del lado de banca digital.',
    createdAt: now - 900 * DAY,
  },
  {
    id: 'c-005',
    name: 'Marc Vidal',
    company: 'Defense Core',
    email: 'm.vidal@defensecore.net',
    phone: '+34 93 441 2208',
    sector: 'Ciberseguridad',
    website: 'defensecore.net',
    status: 'activo',
    source: 'referido',
    budget: 120000,
    notes:
      'Consola zero-trust. Proyecto bloqueado por aprobación legal del cliente sobre retención de logs; seguimiento semanal hasta desbloquear.',
    createdAt: now - 640 * DAY,
  },
  {
    id: 'c-006',
    name: 'Sara Ortega',
    company: 'Kinetic SaaS',
    email: 'sara@kineticsaas.com',
    phone: '+1 212 555 0177',
    sector: 'SaaS B2B',
    website: 'kineticsaas.com',
    status: 'historial',
    source: 'outbound',
    budget: 47000,
    notes:
      'Squads DevOps Suite entregado en noviembre de 2026. Disposta a hablar de una fase 2 de métricas de rendimiento en el primer trimestre.',
    createdAt: now - 400 * DAY,
  },
  {
    id: 'c-007',
    name: 'Tomás Iriarte',
    company: 'Aurora Retail',
    email: 't.iriarte@auroraretail.com',
    phone: '+54 11 4477 9081',
    sector: 'Comercio digital',
    website: '',
    status: 'descartado',
    source: 'outbound',
    budget: 0,
    notes:
      'Solicitó cotización para tienda online en octubre. Rechazaron por presupuesto (buscaba menos de la mitad). Volver a contactar en Q2 2027.',
    createdAt: now - 60 * DAY,
  },
];

export const CLIENT_SEED_LIST: Client[] = CLIENT_SEED;

export const clientInitials = (name: string): string =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
