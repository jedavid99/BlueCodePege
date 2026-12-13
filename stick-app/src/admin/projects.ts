/** Modelo de proyectos del panel de administración. */

export type ProjectStatus = 'planificacion' | 'en-curso' | 'en-pausa' | 'bloqueado' | 'completado';

export interface Project {
  id: string;
  /** Nombre del proyecto (título en la landing) */
  name: string;
  /** Empresa / cliente */
  client: string;
  /** Sector que se muestra en la galería (Fintech, HealthTech…) */
  category: string;
  /** Descripción que se muestra en la tarjeta de la landing */
  summary: string;
  /** Imagen del proyecto: ruta local (/images/…) o URL externa */
  image: string;
  /** Enlace al demo en vivo */
  demoUrl: string;
  /** Tecnologías usadas */
  tech: string[];
  status: ProjectStatus;
  /** Avance 0–100 */
  progress: number;
  /** Presupuesto en USD */
  budget: number;
  /** Fecha de entrega (ISO) */
  due: string;
  lead: string;
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  planificacion: 'Planificación',
  'en-curso': 'En curso',
  'en-pausa': 'En pausa',
  bloqueado: 'Bloqueado',
  completado: 'Completado',
};

export const STATUS_STYLE: Record<ProjectStatus, string> = {
  planificacion: 'bg-slate-100 text-slate-700 border-slate-200',
  'en-curso': 'bg-blue-50 text-blue-700 border-blue-200',
  'en-pausa': 'bg-amber-50 text-amber-700 border-amber-200',
  bloqueado: 'bg-red-50 text-red-700 border-red-200',
  completado: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

/** Sectores disponibles para la ficha de la landing. */
export const CATEGORIES = [
  'Fintech',
  'HealthTech',
  'Security',
  'Cloud & DevOps',
  'Commerce',
  'Audio & Media',
  'SaaS',
  'Data & Analytics',
];

export const PROJECT_SEED: Project[] = [
  {
    id: 'p-001',
    name: 'Aura Capital Ledger',
    client: 'Nova Bank Corp',
    category: 'Fintech',
    summary:
      'Plataforma de analítica financiera en tiempo real con conciliación automatizada y reportes regulatorios para un banco regional.',
    image: '/images/aura-ledger.svg',
    demoUrl: 'https://demo.bluecodes.dev/aura-ledger',
    tech: ['Next.js 15', 'Go', 'Kafka', 'PostgreSQL'],
    status: 'en-curso',
    progress: 72,
    budget: 84000,
    due: '2026-12-18',
    lead: 'Alejandro M.',
  },
  {
    id: 'p-002',
    name: 'Vitalis BioSync',
    client: 'Vitalis Health',
    category: 'HealthTech',
    summary:
      'Panel de monitorización biométrica que integra dispositivos wearables y alerta a clínicas ante signos vitales anómalos.',
    image: '/images/vitalis-biosync.svg',
    demoUrl: 'https://demo.bluecodes.dev/vitalis',
    tech: ['React', 'Node.js', 'TimescaleDB'],
    status: 'en-curso',
    progress: 45,
    budget: 62000,
    due: '2027-01-30',
    lead: 'Sofía R.',
  },
  {
    id: 'p-003',
    name: 'Aura Soundworks',
    client: 'Aura Commerce',
    category: 'Audio & Media',
    summary:
      'Estudio de producción web con edición de audio en el navegador, biblioteca colaborativa y exportación por lotes.',
    image: '/images/aura-soundworks.svg',
    demoUrl: 'https://demo.bluecodes.dev/soundworks',
    tech: ['WebAudio', 'Rust', 'WASM'],
    status: 'en-pausa',
    progress: 30,
    budget: 28000,
    due: '2027-03-12',
    lead: 'Camila T.',
  },
  {
    id: 'p-004',
    name: 'ShieldCore Zero-Trust',
    client: 'Defense Core',
    category: 'Security',
    summary:
      'Consola zero-trust con políticas de acceso dinámicas, registro de sesiones y cumplimiento continuo de normativas.',
    image: '/images/shieldcore.svg',
    demoUrl: 'https://demo.bluecodes.dev/shieldcore',
    tech: ['Go', 'Open Policy Agent', 'PostgreSQL'],
    status: 'bloqueado',
    progress: 58,
    budget: 120000,
    due: '2026-12-24',
    lead: 'David H.',
  },
  {
    id: 'p-005',
    name: 'Kubernetes Mesh',
    client: 'HyperCloud AI',
    category: 'Cloud & DevOps',
    summary:
      'Orquestación multi-región con despliegues progresivos, métricas de pods y rollback automático ante regresiones.',
    image: '/images/kubernetes-mesh.svg',
    demoUrl: 'https://demo.bluecodes.dev/k8s-mesh',
    tech: ['Kubernetes', 'Helm', 'Grafana'],
    status: 'en-curso',
    progress: 88,
    budget: 95000,
    due: '2026-12-11',
    lead: 'Alejandro M.',
  },
  {
    id: 'p-006',
    name: 'Squads DevOps Suite',
    client: 'Kinetic SaaS',
    category: 'Cloud & DevOps',
    summary:
      'Pipeline CI/CD visual con stages configurables, auditoría de despliegues y métricas de frecuencia de entrega.',
    image: '/images/devops-suites.svg',
    demoUrl: 'https://demo.bluecodes.dev/squads',
    tech: ['TypeScript', 'GitHub Actions', 'Terraform'],
    status: 'completado',
    progress: 100,
    budget: 47000,
    due: '2026-11-06',
    lead: 'Sofía R.',
  },
  {
    id: 'p-007',
    name: 'Orbit Billing Engine',
    client: 'Kinetic SaaS',
    category: 'SaaS',
    summary:
      'Motor de facturación por uso con prorrateo, cupones, gestión de impuestos y conciliación pasarela-dian.',
    image: '/images/aura-ledger.svg',
    demoUrl: 'https://demo.bluecodes.dev/orbit',
    tech: ['Nest.js', 'Stripe', 'Redis'],
    status: 'planificacion',
    progress: 8,
    budget: 36000,
    due: '2027-04-02',
    lead: 'Camila T.',
  },
  {
    id: 'p-008',
    name: 'Nova Onboarding 360',
    client: 'Nova Bank Corp',
    category: 'Fintech',
    summary:
      'Alta de clientes 100 % digital con verificación de identidad, firma electrónica y revisión de riesgo en minutos.',
    image: '/images/vitalis-biosync.svg',
    demoUrl: 'https://demo.bluecodes.dev/nova360',
    tech: ['Next.js', 'Auth0', 'PostgreSQL'],
    status: 'completado',
    progress: 100,
    budget: 52000,
    due: '2026-09-19',
    lead: 'David H.',
  },
  {
    id: 'p-009',
    name: 'Pulse Analytics API',
    client: 'Vitalis Health',
    category: 'Data & Analytics',
    summary:
      'API de eventos clínicos con modelos de cohortes, consultas sub-segundo y exportación auditable para investigación.',
    image: '/images/kubernetes-mesh.svg',
    demoUrl: 'https://demo.bluecodes.dev/pulse',
    tech: ['FastAPI', 'ClickHouse', 'dbt'],
    status: 'en-curso',
    progress: 21,
    budget: 41000,
    due: '2027-02-27',
    lead: 'Sofía R.',
  },
];
