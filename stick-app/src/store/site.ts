import { useSyncExternalStore } from 'react';

/**
 * Ajustes de la landing (marca, portada, secciones, redes…).
 *
 * Es la única fuente de verdad: el formulario del panel escribe aquí y la
 * landing (Hero, Nav, Footer, Home) lee desde el mismo almacén, así que los
 * cambios se ven recargando o incluso en vivo en otra pestaña.
 * Persistido en localStorage.
 */

export interface HeroImage {
  id: string;
  src: string;
  alt: string;
  enabled: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  path: string;
  enabled: boolean;
}

export interface SectionSetting {
  id: string;
  /** Etiqueta que se muestra en la navegación primaria */
  label: string;
  anchor: string;
  visible: boolean;
  /** ¿Aparece en la barra de navegación? */
  inNav: boolean;
}

export interface SiteSettings {
  brand: { main: string; accent: string };
  /** Párrafo de presentación bajo la marca en el pie */
  tagline: string;
  copyright: string;
  navCta: { label: string; href: string };

  hero: {
    /** Palabras del efecto typewriter */
    words: string[];
    line2: string;
    line3: string;
    subtitle: string;
    note: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    /** ms por carácter al escribir */
    speed: number;
    /** ms de pausa al terminar una palabra */
    pause: number;
  };

  heroImages: HeroImage[];
  sections: SectionSetting[];
  socials: SocialLink[];

  newsletter: { enabled: boolean; title: string; text: string; button: string };

  /** Capacidades Técnicas */
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ServiceItem[];
  };

  /** Nuestra Metodología */
  methodology: {
    eyebrow: string;
    title: string;
    intro: string;
    phases: MethodPhase[];
  };

  /** Modelos de Inversión & Tarifas Aprox. */
  pricing: {
    eyebrow: string;
    title: string;
    intro: string;
    disclaimerTitle: string;
    disclaimerText: string;
    plans: PricePlan[];
  };

  /** Botón flotante de WhatsApp */
  whatsapp: WhatsAppSetting;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  tags: string[];
  enabled: boolean;
}

export interface MethodPhase {
  id: string;
  num: string;
  title: string;
  text: string;
  deliverable: string;
  enabled: boolean;
}

export interface PricePlan {
  id: string;
  duration: string;
  title: string;
  desc: string;
  minUsd: number;
  /** null = «Desde X+» */
  maxUsd: number | null;
  note: string;
  features: string[];
  cta: string;
  featured: boolean;
  enabled: boolean;
}

export interface WhatsAppSetting {
  enabled: boolean;
  /** Formato internacional sin +, ej. 5491155550000 */
  number: string;
  message: string;
  /** Texto del botón flotante */
  label: string;
  position: 'izquierda' | 'derecha';
}

const KEY = 'bc-site';

export const SOCIAL_PATHS: Record<string, string> = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  stackoverflow:
    'M15.725 0l-1.72 1.277 6.39 8.588 1.72-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.357 4.345.905-1.94-9.357-4.346zm-1.85 4.86l-.44 2.093 10.07 2.11.44-2.092-10.07-2.11zM4.194 12.12l-1.035 2.192 11.614 5.414 1.035-2.192-11.614-5.414zm-.904 4.63l.696 2.05 11.366-3.52-.696-2.05-11.366 3.52zM8.9 19.764l.17 2.166 10.643-1.517-.17-2.166-10.643 1.517z',
};

const IMG_SRC = {
  auraLedger: '/images/aura-ledger.svg',
  vitalis: '/images/vitalis-biosync.svg',
  soundworks: '/images/aura-soundworks.svg',
  shieldcore: '/images/shieldcore.svg',
  kubernetes: '/images/kubernetes-mesh.svg',
  devops: '/images/devops-suites.svg',
};

/* ------------------------------------------------------------------ *
 * Contenido por defecto de las secciones editables (idéntico al diseño
 * original de partida) + catálogos de opciones para el panel.
 * ------------------------------------------------------------------ */

const DEFAULT_SERVICES: SiteSettings['services'] = {
  eyebrow: 'Capacidades Técnicas',
  title: 'Ingeniería de Software para Entornos Exigentes.',
  intro:
    'Cubrimos todo el ciclo de vida del producto digital: desde la arquitectura inicial hasta la implementación cloud de resiliencia masiva.',
  items: [
    {
      id: 'sv-cloud',
      icon: 'cloud',
      title: 'Arquitectura Cloud & Kubernetes',
      text: 'Diseño e implementación de topologías en AWS, Google Cloud y Azure. Automatización CI/CD con Terraform, microservicios orquestados y telemetría Datadog.',
      tags: ['Kubernetes', 'Terraform', 'AWS Multi-Region', 'Docker Mesh'],
      enabled: true,
    },
    {
      id: 'sv-web',
      icon: 'terminal',
      title: 'Desarrollo Web & Plataformas SaaS',
      text: 'Aplicaciones web reactivas con Next.js 15, Node.js y Golang. Arquitecturas headless, PostgreSQL y mensajería distribuida con Kafka y RabbitMQ.',
      tags: ['Next.js 15', 'TypeScript', 'GraphQL / gRPC', 'PostgreSQL'],
      enabled: true,
    },
    {
      id: 'sv-mobile',
      icon: 'phone_iphone',
      title: 'Apps Móviles de Alto Rendimiento',
      text: 'Experiencias nativas en iOS y Android con Swift y React Native. Renderizado fluido a 60 FPS, sincronización offline-first y conectividad BLE.',
      tags: ['React Native', 'Swift', 'Offline-First', 'CoreBluetooth'],
      enabled: true,
    },
    {
      id: 'sv-security',
      icon: 'security',
      title: 'Ciberseguridad & Compliance',
      text: 'Auditorías SAST/DAST, arquitecturas Zero-Trust y adecuación rigurosa a normativas SOC2 Tipo II, ISO27001 y GDPR con HashiCorp Vault.',
      tags: ['Zero-Trust', 'SOC2 Readiness', 'Pen-Testing', 'HashiCorp Vault'],
      enabled: true,
    },
  ],
};

const DEFAULT_METHODOLOGY: SiteSettings['methodology'] = {
  eyebrow: 'Nuestra Metodología',
  title: 'De la Especificación al Despliegue en 4 Fases.',
  intro:
    'Un proceso iterativo transparente que elimina la fricción entre el diseño conceptual y la ingeniería de código final.',
  phases: [
    {
      id: 'ph-01',
      num: '01',
      title: 'Descubrimiento & Estrategia',
      text: 'Inmersión profunda en tu modelo de negocio, análisis de dependencias de infraestructura y definición estricta de objetivos cuantitativos.',
      deliverable: 'Blueprint Arquitectónico',
      enabled: true,
    },
    {
      id: 'ph-02',
      num: '02',
      title: 'Arquitectura & Prototipado',
      text: 'Diseño de sistemas de diseño atómicos en Figma y modelado de datos schema-first para APIs REST, gRPC y bases de datos.',
      deliverable: 'Prototipo & API Specs',
      enabled: true,
    },
    {
      id: 'ph-03',
      num: '03',
      title: 'Desarrollo & QA Riguroso',
      text: 'Sprints ágiles de dos semanas con integración continua. Cobertura de tests unitarios, end-to-end y análisis de vulnerabilidades.',
      deliverable: 'Código en Staging',
      enabled: true,
    },
    {
      id: 'ph-04',
      num: '04',
      title: 'Despliegue & Escala Continua',
      text: 'Lanzamiento en producción con zero-downtime, monitorización sintética 24/7 y SLA de soporte de ingeniería de segundo nivel.',
      deliverable: 'Producción 99.99% Uptime',
      enabled: true,
    },
  ],
};

const DEFAULT_PRICING: SiteSettings['pricing'] = {
  eyebrow: 'Modelos de Inversión & Tarifas Aprox.',
  title: 'Escalas de Inversión Estimadas.',
  intro:
    'Rangos orientativos y transparentes calculados según complejidad técnica, arquitectura de datos y requerimientos de concurrencia.',
  disclaimerTitle: 'Nota de Transparencia Técnica:',
  disclaimerText:
    'Los importes son rangos de referencia calculados según complejidad técnica, arquitectura de datos y volumen de usuarios. Definimos presupuestos exactos tras el Blueprint Técnico inicial.',
  plans: [
    {
      id: 'pl-mvp',
      duration: '4 – 6 Semanas',
      title: 'MVP Ágil & Prototipo',
      desc: 'Para startups y validación técnica rápida con arquitectura lista para escalar.',
      minUsd: 8500,
      maxUsd: 15000,
      note: 'Por proyecto cerrado',
      features: [
        'Arquitectura cloud inicial en AWS / GCP',
        'Frontend en Next.js 15 o app React Native',
        'Base de datos PostgreSQL escalable',
      ],
      cta: 'Calcular Alcance',
      featured: false,
      enabled: true,
    },
    {
      id: 'pl-saas',
      duration: '8 – 14 Semanas',
      title: 'Plataforma SaaS Core',
      desc: 'Para productos digitales en fase de tracción y crecimiento exponencial.',
      minUsd: 18000,
      maxUsd: 40000,
      note: 'Por proyecto escalable',
      features: [
        'Arquitectura multi-tenant & microservicios',
        'APIs RESTful de alta velocidad / gRPC',
        'Pasarelas de cobro global (Stripe / Adyen)',
      ],
      cta: 'Consultar Proyecto',
      featured: true,
      enabled: true,
    },
    {
      id: 'pl-squad',
      duration: 'Sprints Quincenales',
      title: 'Squad Dedicado',
      desc: 'Para organizaciones que requieren aceleración continua de desarrollo.',
      minUsd: 9500,
      maxUsd: 18000,
      note: 'Mensual / Equipo dedicado',
      features: [
        'Tech Lead senior & Fullstack Engineers',
        'Ingeniero DevOps / Cloud bajo demanda',
        'Gestión Agile con Jira, Slack y GitHub',
      ],
      cta: 'Configurar Squad',
      featured: false,
      enabled: true,
    },
    {
      id: 'pl-enterprise',
      duration: 'A Medida',
      title: 'Infraestructura Enterprise',
      desc: 'Sistemas de misión crítica, alta disponibilidad y cumplimiento estricto.',
      minUsd: 35000,
      maxUsd: null,
      note: 'Personalizado a escala',
      features: [
        'Topología multi-región en Kubernetes Mesh',
        'Arquitectura Zero-Trust & SOC2 readiness',
        'Acuerdo de nivel de servicio (SLA 99.99%)',
      ],
      cta: 'Solicitar Blueprint',
      featured: false,
      enabled: true,
    },
  ],
};

const DEFAULT_WHATSAPP: WhatsAppSetting = {
  enabled: true,
  number: '5491155550000',
  message: 'Hola Blue Codes 👋 Quiero hablar con el equipo sobre un proyecto.',
  label: ' WhatsApp',
  position: 'derecha',
};

export const DEFAULT_SETTINGS: SiteSettings = {
  brand: { main: 'BLUE', accent: 'CODES.' },
  tagline:
    'Estudio de ingeniería de software premium, diseño web de alto impacto y arquitectura cloud. Creamos productos digitales escalables y de misión crítica.',
  copyright: '© 2026 Blue Codes Engineering Studio. Todos los derechos reservados.',
  navCta: { label: 'Iniciar Proyecto', href: '#contacto' },

  hero: {
    words: ['INNOVA', 'DISEÑA', 'AUTOMATIZA', 'DESPLIEGA'],
    line2: 'CONSTRUYE.',
    line3: 'ESCALA.',
    subtitle:
      'Diseñamos ecosistemas digitales y software de misión crítica a medida. Sin plantillas, sin atajos, con ingeniería de alto rendimiento.',
    note: 'Creamos experiencias digitales y productos escalables desde una hoja en blanco para empresas ambiciosas.',
    ctaPrimary: { label: 'Agendar Reunión Técnica', href: '#contacto' },
    ctaSecondary: { label: 'Ver Casos de Éxito', href: '#galeria' },
    speed: 120,
    pause: 2200,
  },

  heroImages: [
    { id: 'aura-ledger', src: IMG_SRC.auraLedger, alt: 'Aura Capital Ledger: terminal de negociación financiera con datos en tiempo real', enabled: true },
    { id: 'vitalis', src: IMG_SRC.vitalis, alt: 'Vitalis BioSync: aplicación médica de monitorización continua de signos vitales', enabled: true },
    { id: 'soundworks', src: IMG_SRC.soundworks, alt: 'Aura Soundworks: tienda e-commerce de audio profesional', enabled: true },
    { id: 'shieldcore', src: IMG_SRC.shieldcore, alt: 'ShieldCore: plataforma de ciberseguridad Zero-Trust para banca', enabled: true },
    { id: 'kubernetes', src: IMG_SRC.kubernetes, alt: 'Kubernetes Mesh: infraestructura multi-región orquestada en clústeres', enabled: true },
    { id: 'devops', src: IMG_SRC.devops, alt: 'DevOps Suite: consola de despliegue e integración continua', enabled: true },
  ],

  sections: [
    { id: 'inicio', label: 'Inicio', anchor: '#inicio', visible: true, inNav: true },
    { id: 'clientes', label: 'Clientes', anchor: '#clientes', visible: true, inNav: false },
    { id: 'servicios', label: 'Servicios', anchor: '#servicios', visible: true, inNav: true },
    { id: 'cobertura', label: 'Cobertura 3D', anchor: '#cobertura', visible: true, inNav: true },
    { id: 'galeria', label: 'Galería', anchor: '#galeria', visible: true, inNav: true },
    { id: 'casos', label: 'Casos', anchor: '#casos', visible: true, inNav: false },
    { id: 'proceso', label: 'Proceso', anchor: '#proceso', visible: true, inNav: false },
    { id: 'tarifas', label: 'Tarifas', anchor: '#tarifas', visible: true, inNav: true },
    { id: 'equipo', label: 'Equipo', anchor: '#equipo', visible: true, inNav: false },
    { id: 'faq', label: 'FAQ', anchor: '#faq', visible: true, inNav: false },
    { id: 'contacto', label: 'Contacto', anchor: '#contacto', visible: true, inNav: true },
  ],

  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/bluecodes', path: SOCIAL_PATHS.github, enabled: true },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/bluecodes',
      path: SOCIAL_PATHS.linkedin,
      enabled: true,
    },
    { id: 'x', label: 'X', href: 'https://x.com/bluecodes', path: SOCIAL_PATHS.x, enabled: true },
    {
      id: 'stackoverflow',
      label: 'Stack Overflow',
      href: 'https://stackoverflow.com/users/bluecodes',
      path: SOCIAL_PATHS.stackoverflow,
      enabled: true,
    },
  ],

  newsletter: {
    enabled: true,
    title: 'Radar Tecnológico',
    text: 'Un análisis técnico al mes sobre arquitectura distribuida, IA y ciberseguridad.',
    button: 'Unirme al radar',
  },

  services: DEFAULT_SERVICES,
  methodology: DEFAULT_METHODOLOGY,
  pricing: DEFAULT_PRICING,
  whatsapp: DEFAULT_WHATSAPP,
};

let cache: SiteSettings | null = null;
const listeners = new Set<() => void>();

function merge(base: SiteSettings, patch: Partial<SiteSettings>): SiteSettings {
  return {
    ...base,
    ...patch,
    brand: { ...base.brand, ...patch.brand },
    navCta: { ...base.navCta, ...patch.navCta },
    hero: { ...base.hero, ...patch.hero },
    newsletter: { ...base.newsletter, ...patch.newsletter },
    services: { ...base.services, ...patch.services },
    methodology: { ...base.methodology, ...patch.methodology },
    pricing: { ...base.pricing, ...patch.pricing },
    whatsapp: { ...base.whatsapp, ...patch.whatsapp },
  };
}

function load(): SiteSettings {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteSettings>;
      cache = merge(DEFAULT_SETTINGS, parsed);
      // Si un array vino corrupto o vacío, volvemos al valor por defecto
      if (!Array.isArray(cache.heroImages) || cache.heroImages.length === 0) cache.heroImages = DEFAULT_SETTINGS.heroImages;
      if (!Array.isArray(cache.sections) || cache.sections.length === 0) cache.sections = DEFAULT_SETTINGS.sections;
      if (!Array.isArray(cache.hero.words) || cache.hero.words.length === 0) cache.hero.words = DEFAULT_SETTINGS.hero.words;
      if (!Array.isArray(cache.socials)) cache.socials = DEFAULT_SETTINGS.socials;
      if (!cache.services || !Array.isArray(cache.services.items)) cache.services = DEFAULT_SETTINGS.services;
      if (!cache.methodology || !Array.isArray(cache.methodology.phases)) cache.methodology = DEFAULT_SETTINGS.methodology;
      if (!cache.pricing || !Array.isArray(cache.pricing.plans)) cache.pricing = DEFAULT_SETTINGS.pricing;
      if (!cache.whatsapp) cache.whatsapp = DEFAULT_SETTINGS.whatsapp;
      return cache;
    }
  } catch {
    // almacenamiento no disponible: seguimos con los valores por defecto
  }
  cache = DEFAULT_SETTINGS;
  return cache;
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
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
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      try {
        cache = e.newValue ? (JSON.parse(e.newValue) as SiteSettings) : DEFAULT_SETTINGS;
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

const getSnapshot = (): SiteSettings => load();
const getServerSnapshot = (): SiteSettings => DEFAULT_SETTINGS;

/** Actualiza ajustes (los objetos anidados se combinan, los arrays se reemplazan). */
export function setSite(patch: Partial<SiteSettings>) {
  cache = merge(load(), patch);
  emit();
}

/** Restaura el diseño original. */
export function resetSite() {
  cache = DEFAULT_SETTINGS;
  emit();
}

/** Hook reactivo de la configuración de la landing. */
export function useSite(): SiteSettings {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Enlace de WhatsApp (null si está desactivado o el número no es válido). */
export function whatsappHref(setting: WhatsAppSetting): string | null {
  if (!setting.enabled) return null;
  const digits = setting.number.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const message = setting.message.trim();
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/* ------------------------------------------------------------------ *
 * Catálogos: opciones ya redactadas que el panel ofrece con búsqueda
 * para componer Capacidades Técnicas, Metodología y Tarifas.
 * ------------------------------------------------------------------ */

export const CATALOG_SERVICES: Array<Omit<ServiceItem, 'id' | 'enabled'>> = [
  {
    icon: 'data_object',
    title: 'Ingeniería de Datos & Analytics',
    text: 'Pipelines batch y streaming con Kafka, dbt y Snowflake. Modelado dimensional, dashboards en tiempo real y calidad de datos automatizada.',
    tags: ['Kafka', 'dbt', 'Snowflake', 'Airflow'],
  },
  {
    icon: 'smart_toy',
    title: 'IA Generativa & Agentes',
    text: 'RAG sobre tu documentación, agentes con herramientas y Gateway de IA con enrutado multi-modelo, control de costes y trazabilidad.',
    tags: ['RAG', 'Vector Search', 'LLM Gateway', 'Evals'],
  },
  {
    icon: 'api',
    title: 'Integraciones & APIs',
    text: 'Conectores con ERP, CRM y pasarelas de pago, contratos versionados, webhooks firmados y contratos de integración con sandbox.',
    tags: ['REST / gRPC', 'Webhooks', 'OAuth2', 'Sandbox'],
  },
  {
    icon: 'speed',
    title: 'Rendimiento & Escalado',
    text: 'Auditorías de Core Web Vitals, optimización de consultas y caché multi-nivel, pruebas de carga con k6 y ajuste de coste por usuario.',
    tags: ['k6', 'Caché multi-nivel', 'Query Tuning', 'CWV'],
  },
  {
    icon: 'design_services',
    title: 'Design Systems & UX',
    text: 'Biblioteca de componentes accesible (WCAG 2.2), tokens de diseño sincronizados entre Figma y código y testeo de usabilidad.',
    tags: ['Figma', 'WCAG 2.2', 'Tokens', 'Storybook'],
  },
  {
    icon: 'monitoring',
    title: 'Observabilidad & SRE',
    text: 'Métricas, trazas y logs correlacionados, presupuestos de error, alertas accionables y cuadros de mando de disponibilidad.',
    tags: ['OpenTelemetry', 'Grafana', 'SLO', 'On-Call'],
  },
  {
    icon: 'sync_alt',
    title: 'Migraciones & Modernización',
    text: 'Traslado de monolitos a servicios con corte gradual, migración de bases sin caídas y actualización de frameworks sin congelar el negocio.',
    tags: ['Strangler Fig', 'CDC', 'Zero-Downtime', 'Refactor'],
  },
  {
    icon: 'support_agent',
    title: 'Soporte & Evolución Continua',
    text: 'Acuerdos de nivel de servicio con guardias, mantenimiento evolutivo mensual y mejoras priorizadas por impacto en negocio.',
    tags: ['SLA 24/7', 'L2 / L3', 'Backlog ágil', 'Informes'],
  },
];

export const CATALOG_PHASES: Array<Omit<MethodPhase, 'id' | 'enabled'>> = [
  {
    num: '01',
    title: 'Auditoría Técnica',
    text: 'Revisión del código, la infraestructura y la deuda técnica con hallazgos priorizados por riesgo y esfuerzo.',
    deliverable: 'Informe de Hallazgos',
  },
  {
    num: '02',
    title: 'Definición de Alcance',
    text: 'Taller con las partes interesadas para fijar objetivos medibles, restricciones y criterios de aceptación.',
    deliverable: 'Backlog Priorizado',
  },
  {
    num: '03',
    title: 'Diseño de Solución',
    text: 'Arquitectura objetivo, modelo de datos y prototipo navegable antes de escribir código de producción.',
    deliverable: 'ADR & Prototipo',
  },
  {
    num: '04',
    title: 'Implementación Incremental',
    text: 'Entregas quincenales en producción tras cada incremento, con revisión de código obligatoria.',
    deliverable: 'Incrementos en Producción',
  },
  {
    num: '05',
    title: 'Endurecimiento & Pruebas',
    text: 'Pruebas de carga, inyección de fallos, revisión de seguridad y corrección de hallazgos críticos.',
    deliverable: 'Informe de Pruebas',
  },
  {
    num: '06',
    title: 'Traspaso & Formación',
    text: 'Documentación operativa, sesiones con tu equipo y acompañamiento durante las primeras semanas.',
    deliverable: 'Runbooks & Capacitación',
  },
];

export const CATALOG_PLANS: Array<Omit<PricePlan, 'id' | 'enabled' | 'featured'>> = [
  {
    duration: '1 – 2 Semanas',
    title: 'Diagnóstico Express',
    desc: 'Revisión de arquitectura, rendimiento y seguridad con plan de acción priorizado.',
    minUsd: 2500,
    maxUsd: 4500,
    note: 'Precio fijo',
    features: ['Sesión de arranque con el equipo', 'Auditoría técnica documentada', 'Plan de mejoras con estimaciones'],
    cta: 'Reservar Diagnóstico',
  },
  {
    duration: '2 – 3 Meses',
    title: 'Plataforma a Medida',
    desc: 'Producto digital propio con equipo completo, diseñado para tu proceso de negocio.',
    minUsd: 40000,
    maxUsd: 90000,
    note: 'Por fases',
    features: ['Diseño de producto y design system', 'Arquitectura cloud con IaC', 'Analítica y paneles incluidos'],
    cta: 'Solicitar Propuesta',
  },
  {
    duration: 'Mensual',
    title: 'Consultoría Técnica',
    desc: 'Acompañamiento continuo a tu equipo: revisiones de diseño, mentoría y decisiones de arquitectura.',
    minUsd: 3000,
    maxUsd: 7000,
    note: 'Mes / horas dedicadas',
    features: ['Comité semanal de arquitectura', 'Revisión de pull requests clave', 'Informe mensual de riesgos'],
    cta: 'Hablar con un Arquitecto',
  },
  {
    duration: '3 – 5 Meses',
    title: 'App Móvil Multiplataforma',
    desc: 'Aplicación en iOS y Android con panel de administración y publicación en tiendas.',
    minUsd: 22000,
    maxUsd: 55000,
    note: 'Por proyecto',
    features: ['Código compartido con React Native', 'Diseño adaptado a cada sistema', 'Publicación en App Store y Play'],
    cta: 'Contar mi Idea',
  },
];
