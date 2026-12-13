/** Registro de empresas clientes: identidad, logo y datos comerciales. */

export interface Company {
  name: string;
  /** SVG del logotipo (o URL externa) */
  logo: string;
  sector: string;
  domain: string;
  /** Año en el que empezó la relación */
  since: number;
}

export const COMPANIES: Company[] = [
  {
    name: 'Nova Bank Corp',
    logo: '/images/logos/nova-bank.svg',
    sector: 'Banca & Fintech',
    domain: 'novabank.com',
    since: 2023,
  },
  {
    name: 'Vitalis Health',
    logo: '/images/logos/vitalis-health.svg',
    sector: 'Salud digital',
    domain: 'vitalishealth.io',
    since: 2024,
  },
  {
    name: 'HyperCloud AI',
    logo: '/images/logos/hypercloud-ai.svg',
    sector: 'Cloud & IA',
    domain: 'hypercloud.ai',
    since: 2024,
  },
  {
    name: 'Defense Core',
    logo: '/images/logos/defense-core.svg',
    sector: 'Ciberseguridad',
    domain: 'defensecore.net',
    since: 2023,
  },
  {
    name: 'Aura Commerce',
    logo: '/images/logos/aura-commerce.svg',
    sector: 'Comercio digital',
    domain: 'auracommerce.co',
    since: 2025,
  },
  {
    name: 'Kinetic SaaS',
    logo: '/images/logos/kinetic-saas.svg',
    sector: 'SaaS B2B',
    domain: 'kineticsaas.com',
    since: 2025,
  },
];

const byName = new Map(COMPANIES.map((c) => [c.name.toLowerCase(), c]));

export function getCompany(name: string): Company | undefined {
  return byName.get(name.trim().toLowerCase());
}

/** Iniciales de reserva cuando no hay logo registrado. */
export function companyInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}
