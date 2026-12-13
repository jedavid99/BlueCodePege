// Datos compartidos del diseño Blue Codes (extraído de Stitch)

/**
 * Imágenes locales en /public/images (SVG placeholder de alta calidad).
 * Al generar las imágenes reales basta con sustituir los archivos (mismo
 * nombre) o apuntar aquí a los nuevos PNG/JPG.
 */
export const IMG = {
  auraLedger: '/images/aura-ledger.svg',
  vitalis: '/images/vitalis-biosync.svg',
  soundworks: '/images/aura-soundworks.svg',
  shieldcore: '/images/shieldcore.svg',
  kubernetes: '/images/kubernetes-mesh.svg',
  devops: '/images/devops-suites.svg',
  teamAlejandro: '/images/team-alejandro.svg',
  teamSofia: '/images/team-sofia.svg',
  teamDavid: '/images/team-david.svg',
  teamCamila: '/images/team-camila.svg',
} as const;

export interface Country {
  id: string;
  code: string;
  name: string;
  flag: string;
  cities: string;
  project: string;
  stack: string;
  metric: string;
  lat: number;
  lon: number;
}

export const COUNTRIES: Country[] = [
  {
    id: 'arg', code: 'ARG', name: 'Argentina', flag: '🇦🇷', cities: 'Buenos Aires',
    project: 'Aura Capital Ledger & Vitalis', stack: 'Next.js 15, Go, Kafka',
    metric: '<18ms Edge Latency', lat: -34.6, lon: -58.4,
  },
  {
    id: 'bra', code: 'BRA', name: 'Brasil', flag: '🇧🇷', cities: 'São Paulo',
    project: 'Fintech Cloud Core', stack: 'AWS sa-east-1, Kubernetes',
    metric: '<22ms Edge Latency', lat: -23.55, lon: -46.63,
  },
  {
    id: 'chl', code: 'CHL', name: 'Chile', flag: '🇨🇱', cities: 'Santiago',
    project: 'HealthTech Companion', stack: 'React Native, Python',
    metric: '<25ms Edge Latency', lat: -33.45, lon: -70.67,
  },
  {
    id: 'col', code: 'COL', name: 'Colombia', flag: '🇨🇴', cities: 'Bogotá & Medellín',
    project: 'Banking APIs & Gateway', stack: 'PostgreSQL, Docker, Go',
    metric: '<28ms Edge Latency', lat: 4.71, lon: -74.07,
  },
  {
    id: 'mex', code: 'MEX', name: 'México', flag: '🇲🇽', cities: 'CDMX & Guadalajara',
    project: 'Aura Commerce & Payments', stack: 'Shopify Plus, Node.js',
    metric: '<20ms Edge Latency', lat: 19.43, lon: -99.13,
  },
  {
    id: 'ecu', code: 'ECU', name: 'Ecuador', flag: '🇪🇨', cities: 'Quito & Guayaquil',
    project: 'SaaS Multi-tenant', stack: 'Next.js 15, FastAPI',
    metric: '<30ms Edge Latency', lat: -0.18, lon: -78.47,
  },
  {
    id: 'usa', code: 'USA', name: 'Estados Unidos', flag: '🇺🇸', cities: 'San Francisco & New York',
    project: 'Aura Capital Ledger (Trading)', stack: 'Next.js 15, WebSockets, Go',
    metric: '<12ms Latency (us-east)', lat: 40.71, lon: -74.0,
  },
  {
    id: 'esp', code: 'ESP', name: 'España', flag: '🇪🇸', cities: 'Madrid & Barcelona',
    project: 'Zero-Trust Shield & GDPR Core', stack: 'Vault, Terraform, Kubernetes',
    metric: '<15ms Edge Latency', lat: 40.42, lon: -3.7,
  },
  {
    id: 'gbr', code: 'GBR', name: 'Reino Unido', flag: '🇬🇧', cities: 'London',
    project: 'Institutional Ledger', stack: 'Rust, gRPC, Datadog',
    metric: '<14ms Latency', lat: 51.51, lon: -0.13,
  },
  {
    id: 'deu', code: 'DEU', name: 'Alemania', flag: '🇩🇪', cities: 'Frankfurt',
    project: 'Telemetría Médica IoT', stack: 'Swift, BLE, AWS eu-central-1',
    metric: '<11ms Latency', lat: 50.11, lon: 8.68,
  },
];

export const REGION_GROUPS = [
  {
    title: 'América Latina',
    dotClass: 'bg-blue-600',
    badge: 'Latam Hub',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-100',
    icon: 'bolt',
    iconClass: 'text-blue-600',
    note: '78% de adopción en plataformas fintech y healthtech.',
    ids: ['arg', 'bra', 'chl', 'col', 'mex', 'ecu'],
  },
  {
    title: 'Norteamérica',
    dotClass: 'bg-sky-500',
    badge: 'AWS Nodes',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-100',
    icon: 'cloud',
    iconClass: 'text-sky-600',
    note: 'Sistemas cloud en AWS us-east & us-west.',
    ids: ['usa'],
  },
  {
    title: 'Europa',
    dotClass: 'bg-indigo-600',
    badge: 'EU Cloud',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    icon: 'verified_user',
    iconClass: 'text-indigo-600',
    note: 'Cumplimiento normativo estricto GDPR y SOC2 Tipo II.',
    ids: ['esp', 'gbr', 'deu'],
  },
];
