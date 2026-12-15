/**
 * Diccionario en español: idioma por defecto de la landing y fuente de las
 * traducciones. Los textos que se editan desde el panel de administración no
 * se traducen (se muestran tal cual en los tres idiomas).
 */

export interface Dict {
  lang: { switch: string; names: Record<string, string> };

  nav: { cta: string; sections: Record<string, string> };

  hero: {
    words: string[];
    line2: string;
    line3: string;
    subtitle: string;
    note: string;
    ctaPrimary: string;
    ctaSecondary: string;
    /** H1 estable para buscadores (el typewriter es decorativo). */
    a11yTitle: string;
  };

  clients: { eyebrow: string; title: string };

  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Record<string, { title: string; text: string }>;
  };

  coverage: {
    eyebrow: string;
    title: string;
    intro: string;
    hint: string;
    drag: string;
    nodes: string;
    usaSuffix: string;
    sla: Record<string, string>;
    card: { projects: string; stack: string; metric: string };
    countries: Record<string, string>;
    regions: Record<string, { title: string; note: string }>;
  };

  gallery: {
    filters: Record<string, string>;
    eyebrow: string;
    title: string;
    intro: string;
    projects: Record<string, { tag: string; text: string; metric: string }>;
  };

  cases: {
    eyebrow: string;
    title: string;
    viewAll: string;
    featured: { caption: string; text: string; detect: string; detectValue: string; nis2: string; cta: string };
    small: Record<string, { tag: string; text: string; metric: string }>;
  };

  process: {
    eyebrow: string;
    title: string;
    intro: string;
    phases: Record<string, { title: string; text: string; deliverable: string }>;
  };

  pricing: {
    eyebrow: string;
    title: string;
    intro: string;
    disclaimerTitle: string;
    disclaimerText: string;
    featured: string;
    indicative: string;
    from: string;
    /** Locale de formato numérico del selector de divisas */
    locale: string;
    plans: Record<
      string,
      { title: string; duration: string; desc: string; note: string; features: string[]; cta: string }
    >;
  };

  team: { eyebrow: string; title: string; intro: string };

  faq: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    intro: string;
    items: Array<{ q: string; a: string }>;
    cta: { title: string; text: string; button: string };
  };

  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    fields: { name: string; email: string; company: string; budget: string; type: string; message: string };
    placeholders: { name: string; email: string; company: string; message: string };
    budgets: string[];
    types: Record<string, string>;
    nda: string;
    submit: string;
    whatsapp: string;
    success: { badge: string; ticket: string; text: string; again: string; explore: string; wa: string };
    noCompany: string;
  };

  footer: {
    language: string;
    columns: {
      soluciones: { title: string; links: Record<string, string> };
      estudio: { title: string; links: Record<string, string> };
      mas: { title: string; links: Record<string, string> };
    };
    socialsAria: string;
    mailAria: string;
    mailTitle: string;
    newsletterDone: string;
    newsletterPlaceholder: string;
    newsletterError: string;
    newsletterNote: string;
    tagline: string;
    copyright: string;
    legal: { privacy: string; terms: string; security: string };
  };

  /** Valores por defecto editables desde el panel */
  newsletter: { title: string; text: string; button: string };
  whatsapp: {
    label: string;
    /** Panel de consulta desplegable del botón flotante */
    title: string;
    intro: string;
    typeLabel: string;
    messageLabel: string;
    placeholder: string;
    send: string;
    close: string;
    other: string;
  };
}

export const es: Dict = {
  lang: {
    switch: 'Idioma de la página',
    names: { es: 'Español', en: 'English', pt: 'Português' },
  },

  nav: {
    cta: 'Iniciar Proyecto',
    sections: {
      inicio: 'Inicio',
      clientes: 'Clientes',
      servicios: 'Servicios',
      cobertura: 'Cobertura 3D',
      galeria: 'Galería',
      casos: 'Casos',
      proceso: 'Proceso',
      tarifas: 'Tarifas',
      equipo: 'Equipo',
      faq: 'FAQ',
      contacto: 'Contacto',
    },
  },

  hero: {
    words: ['INNOVA', 'DISEÑA', 'AUTOMATIZA', 'DESPLIEGA'],
    line2: 'CONSTRUYE.',
    line3: 'ESCALA.',
    subtitle:
      'Diseñamos ecosistemas digitales y software de misión crítica a medida. Sin plantillas, sin atajos, con ingeniería de alto rendimiento.',
    note: 'Creamos experiencias digitales y productos escalables desde una hoja en blanco para empresas ambiciosas.',
    ctaPrimary: 'Agendar Reunión Técnica',
    ctaSecondary: 'Ver Casos de Éxito',
    a11yTitle: 'Ingeniería de software y arquitectura cloud a medida',
  },

  clients: {
    eyebrow: 'Clientes & Partners Tecnológicos',
    title: 'Empresas que confían en nuestra ingeniería',
  },

  services: {
    eyebrow: 'Capacidades Técnicas',
    title: 'Ingeniería de Software para Entornos Exigentes.',
    intro:
      'Cubrimos todo el ciclo de vida del producto digital: desde la arquitectura inicial hasta la implementación cloud de resiliencia masiva.',
    items: {
      'Arquitectura Cloud & Kubernetes': {
        title: 'Arquitectura Cloud & Kubernetes',
        text: 'Diseño e implementación de topologías en AWS, Google Cloud y Azure. Automatización CI/CD con Terraform, microservicios orquestados y telemetría Datadog.',
      },
      'Desarrollo Web & Plataformas SaaS': {
        title: 'Desarrollo Web & Plataformas SaaS',
        text: 'Aplicaciones web reactivas con Next.js 15, Node.js y Golang. Arquitecturas headless, PostgreSQL y mensajería distribuida con Kafka y RabbitMQ.',
      },
      'Apps Móviles de Alto Rendimiento': {
        title: 'Apps Móviles de Alto Rendimiento',
        text: 'Experiencias nativas en iOS y Android con Swift y React Native. Renderizado fluido a 60 FPS, sincronización offline-first y conectividad BLE.',
      },
      'Ciberseguridad & Compliance': {
        title: 'Ciberseguridad & Compliance',
        text: 'Auditorías SAST/DAST, arquitecturas Zero-Trust y adecuación rigurosa a normativas SOC2 Tipo II, ISO27001 y GDPR con HashiCorp Vault.',
      },
      'Ingeniería de Datos & Analytics': {
        title: 'Ingeniería de Datos & Analytics',
        text: 'Pipelines batch y streaming con Kafka, dbt y Snowflake. Modelado dimensional, dashboards en tiempo real y calidad de datos automatizada.',
      },
      'IA Generativa & Agentes': {
        title: 'IA Generativa & Agentes',
        text: 'RAG sobre tu documentación, agentes con herramientas y Gateway de IA con enrutado multi-modelo, control de costes y trazabilidad.',
      },
      'Integraciones & APIs': {
        title: 'Integraciones & APIs',
        text: 'Conectores con ERP, CRM y pasarelas de pago, contratos versionados, webhooks firmados y contratos de integración con sandbox.',
      },
      'Rendimiento & Escalado': {
        title: 'Rendimiento & Escalado',
        text: 'Auditorías de Core Web Vitals, optimización de consultas y caché multi-nivel, pruebas de carga con k6 y ajuste de coste por usuario.',
      },
      'Design Systems & UX': {
        title: 'Design Systems & UX',
        text: 'Biblioteca de componentes accesible (WCAG 2.2), tokens de diseño sincronizados entre Figma y código y testeo de usabilidad.',
      },
      'Observabilidad & SRE': {
        title: 'Observabilidad & SRE',
        text: 'Métricas, trazas y logs correlacionados, presupuestos de error, alertas accionables y cuadros de mando de disponibilidad.',
      },
      'Migraciones & Modernización': {
        title: 'Migraciones & Modernización',
        text: 'Traslado de monolitos a servicios con corte gradual, migración de bases sin caídas y actualización de frameworks sin congelar el negocio.',
      },
      'Soporte & Evolución Continua': {
        title: 'Soporte & Evolución Continua',
        text: 'Acuerdos de nivel de servicio con guardias, mantenimiento evolutivo mensual y mejoras priorizadas por impacto en negocio.',
      },
    },
  },

  coverage: {
    eyebrow: 'Despliegue Global & Clientes Internacionales',
    title: 'SOFTWARE SIN FRONTERAS: IMPACTO EN MÁS DE 10 PAÍSES.',
    intro:
      'Arquitecturas cloud y aplicaciones móviles desplegadas con baja latencia en los principales centros tecnológicos y mercados de América Latina, Norteamérica y Europa.',
    hint: '💡 Haz clic en cualquier nodo o país para ver la ficha técnica y proyectos en producción',
    drag: 'Arrastra para rotar el globo 3D con fronteras nítidas',
    nodes: '10 Nodos Activos en Producción',
    usaSuffix: ' (SF & NY)',
    sla: {
      'Uptime Global SLA': 'Uptime Global SLA',
      'Latencia Media Edge': 'Latencia Media Edge',
      'Países Activos': 'Países Activos',
      'Soporte Multizona': 'Soporte Multizona',
    },
    card: {
      projects: 'Proyectos en Producción',
      stack: 'Stack Tecnológico',
      metric: 'Métrica de Impacto',
    },
    countries: {
      arg: 'Argentina',
      bra: 'Brasil',
      chl: 'Chile',
      col: 'Colombia',
      mex: 'México',
      ecu: 'Ecuador',
      usa: 'Estados Unidos',
      esp: 'España',
      gbr: 'Reino Unido',
      deu: 'Alemania',
    },
    regions: {
      'América Latina': {
        title: 'América Latina',
        note: '78% de adopción en plataformas fintech y healthtech.',
      },
      'Norteamérica': {
        title: 'Norteamérica',
        note: 'Sistemas cloud en AWS us-east & us-west.',
      },
      Europa: {
        title: 'Europa',
        note: 'Cumplimiento normativo estricto GDPR y SOC2 Tipo II.',
      },
    },
  },

  gallery: {
    filters: { all: 'Todas', web: 'Web & SaaS', mobile: 'Mobile Apps', fintech: 'Fintech & Cloud' },
    eyebrow: 'Capturas de Sistemas en Producción',
    title: 'Galería de Proyectos & Aplicaciones Creadas.',
    intro:
      'Explora nuestros desarrollos reales: plataformas SaaS, terminales fintech, aplicaciones de salud biométrica e infraestructura de ciberseguridad.',
    projects: {
      'Aura Capital Ledger': {
        tag: 'Fintech & Trading',
        text: 'Terminal de negociación financiera con streaming de datos WebSocket en tiempo real y libro de órdenes ultra-baja latencia.',
        metric: '$4.2B+ Procesados anualmente',
      },
      'Vitalis BioSync Mobile': {
        tag: 'HealthTech Mobile',
        text: 'Aplicación médica conectada vía Bluetooth a sensores dérmicos para monitorización continua de signos vitales y ECG.',
        metric: 'Certificación CE Médica IIa',
      },
      'Aura Soundworks E-Shop': {
        tag: 'Web & SaaS',
        text: 'Plataforma de audio y hardware de lujo basada en Shopify Headless con renderizado incremental y checkout sub-segundo.',
        metric: '+38% Conversión & 99 Vitals',
      },
      'ShieldCore Zero-Trust': {
        tag: 'Ciberseguridad & Cloud',
        text: 'Infraestructura de control perimetral y gestión de secretos bancarios con políticas Zero-Trust automatizadas.',
        metric: '100% Cumplimiento SOC2 & GDPR',
      },
      'Kubernetes Mesh Multi-Region': {
        tag: 'DevOps & Infra',
        text: 'Despliegue multi-cloud con Istio Service Mesh, autoescalado elástico por métricas y conmutación en frío por failover.',
        metric: '99.999% Disponibilidad SLA',
      },
      'Squads Dedicados de Alto Calibre': {
        tag: 'Fullstack Engineering',
        text: 'Células autónomas de ingeniería embebidas en el cliente para acelerar roadmap tecnológico, refactorización y despliegues continuos.',
        metric: '4x Velocidad de Entrega',
      },
    },
  },

  cases: {
    eyebrow: 'CASOS SELECCIONADOS',
    title: 'INGENIERÍA EN ACCIÓN.',
    viewAll: 'Ver todos los proyectos',
    featured: {
      caption: 'Arquitectura perimetral Zero-Trust & Análisis Predictivo ML',
      text: 'Rediseño integral y reingeniería de la consola de ciberseguridad bancaria europea con análisis predictivo de amenazas en tiempo real y bloqueo autónomo.',
      detect: 'Detección anomalías',
      detectValue: '0.4 SEG',
      nis2: 'Cumplimiento NIS2',
      cta: 'LEER ESTUDIO DE CASO',
    },
    small: {
      'SCALENET GLOBAL MESH': {
        tag: 'DEVOPS & INFRAESTRUCTURA',
        text: 'Migración completa de arquitectura monolítica a más de 80 microservicios orquestados en clústeres Kubernetes con autoescalado dinámico.',
        metric: '-62% COSTES DE COMPUTACIÓN AWS',
      },
      'CARDIOPULSE COMPANION': {
        tag: 'HEALTHTECH MOBILE',
        text: 'Aplicación móvil certificada CE Class IIa para monitorización remota de arritmias cardíacas con sincronización hospitalaria de baja latencia.',
        metric: '250K+ PACIENTES MONITORIZADOS',
      },
    },
  },

  process: {
    eyebrow: 'Nuestra Metodología',
    title: 'De la Especificación al Despliegue en 4 Fases.',
    intro:
      'Un proceso iterativo transparente que elimina la fricción entre el diseño conceptual y la ingeniería de código final.',
    phases: {
      'Descubrimiento & Estrategia': {
        title: 'Descubrimiento & Estrategia',
        text: 'Inmersión profunda en tu modelo de negocio, análisis de dependencias de infraestructura y definición estricta de objetivos cuantitativos.',
        deliverable: 'Blueprint Arquitectónico',
      },
      'Arquitectura & Prototipado': {
        title: 'Arquitectura & Prototipado',
        text: 'Diseño de sistemas de diseño atómicos en Figma y modelado de datos schema-first para APIs REST, gRPC y bases de datos.',
        deliverable: 'Prototipo & API Specs',
      },
      'Desarrollo & QA Riguroso': {
        title: 'Desarrollo & QA Riguroso',
        text: 'Sprints ágiles de dos semanas con integración continua. Cobertura de tests unitarios, end-to-end y análisis de vulnerabilidades.',
        deliverable: 'Código en Staging',
      },
      'Despliegue & Escala Continua': {
        title: 'Despliegue & Escala Continua',
        text: 'Lanzamiento en producción con zero-downtime, monitorización sintética 24/7 y SLA de soporte de ingeniería de segundo nivel.',
        deliverable: 'Producción 99.99% Uptime',
      },
      'Auditoría Técnica': {
        title: 'Auditoría Técnica',
        text: 'Revisión del código, la infraestructura y la deuda técnica con hallazgos priorizados por riesgo y esfuerzo.',
        deliverable: 'Informe de Hallazgos',
      },
      'Definición de Alcance': {
        title: 'Definición de Alcance',
        text: 'Taller con las partes interesadas para fijar objetivos medibles, restricciones y criterios de aceptación.',
        deliverable: 'Backlog Priorizado',
      },
      'Diseño de Solución': {
        title: 'Diseño de Solución',
        text: 'Arquitectura objetivo, modelo de datos y prototipo navegable antes de escribir código de producción.',
        deliverable: 'ADR & Prototipo',
      },
      'Implementación Incremental': {
        title: 'Implementación Incremental',
        text: 'Entregas quincenales en producción tras cada incremento, con revisión de código obligatoria.',
        deliverable: 'Incrementos en Producción',
      },
      'Endurecimiento & Pruebas': {
        title: 'Endurecimiento & Pruebas',
        text: 'Pruebas de carga, inyección de fallos, revisión de seguridad y corrección de hallazgos críticos.',
        deliverable: 'Informe de Pruebas',
      },
      'Traspaso & Formación': {
        title: 'Traspaso & Formación',
        text: 'Documentación operativa, sesiones con tu equipo y acompañamiento durante las primeras semanas.',
        deliverable: 'Runbooks & Capacitación',
      },
    },
  },

  pricing: {
    eyebrow: 'Modelos de Inversión & Tarifas Aprox.',
    title: 'Escalas de Inversión Estimadas.',
    intro:
      'Rangos orientativos y transparentes calculados según complejidad técnica, arquitectura de datos y requerimientos de concurrencia.',
    disclaimerTitle: 'Nota de Transparencia Técnica:',
    disclaimerText:
      'Los importes son rangos de referencia calculados según complejidad técnica, arquitectura de datos y volumen de usuarios. Definimos presupuestos exactos tras el Blueprint Técnico inicial.',
    featured: 'Más Demandado',
    indicative: 'Orientativo',
    from: 'Desde',
    locale: 'es-ES',
    plans: {
      'MVP Ágil & Prototipo': {
        title: 'MVP Ágil & Prototipo',
        duration: '4 – 6 Semanas',
        desc: 'Para startups y validación técnica rápida con arquitectura lista para escalar.',
        note: 'Por proyecto cerrado',
        features: [
          'Arquitectura cloud inicial en AWS / GCP',
          'Frontend en Next.js 15 o app React Native',
          'Base de datos PostgreSQL escalable',
        ],
        cta: 'Calcular Alcance',
      },
      'Plataforma SaaS Core': {
        title: 'Plataforma SaaS Core',
        duration: '8 – 14 Semanas',
        desc: 'Para productos digitales en fase de tracción y crecimiento exponencial.',
        note: 'Por proyecto escalable',
        features: [
          'Arquitectura multi-tenant & microservicios',
          'APIs RESTful de alta velocidad / gRPC',
          'Pasarelas de cobro global (Stripe / Adyen)',
        ],
        cta: 'Consultar Proyecto',
      },
      'Squad Dedicado': {
        title: 'Squad Dedicado',
        duration: 'Sprints Quincenales',
        desc: 'Para organizaciones que requieren aceleración continua de desarrollo.',
        note: 'Mensual / Equipo dedicado',
        features: [
          'Tech Lead senior & Fullstack Engineers',
          'Ingeniero DevOps / Cloud bajo demanda',
          'Gestión Agile con Jira, Slack y GitHub',
        ],
        cta: 'Configurar Squad',
      },
      'Infraestructura Enterprise': {
        title: 'Infraestructura Enterprise',
        duration: 'A Medida',
        desc: 'Sistemas de misión crítica, alta disponibilidad y cumplimiento estricto.',
        note: 'Personalizado a escala',
        features: [
          'Topología multi-región en Kubernetes Mesh',
          'Arquitectura Zero-Trust & SOC2 readiness',
          'Acuerdo de nivel de servicio (SLA 99.99%)',
        ],
        cta: 'Solicitar Blueprint',
      },
      'Diagnóstico Express': {
        title: 'Diagnóstico Express',
        duration: '1 – 2 Semanas',
        desc: 'Revisión de arquitectura, rendimiento y seguridad con plan de acción priorizado.',
        note: 'Precio fijo',
        features: ['Sesión de arranque con el equipo', 'Auditoría técnica documentada', 'Plan de mejoras con estimaciones'],
        cta: 'Reservar Diagnóstico',
      },
      'Plataforma a Medida': {
        title: 'Plataforma a Medida',
        duration: '2 – 3 Meses',
        desc: 'Producto digital propio con equipo completo, diseñado para tu proceso de negocio.',
        note: 'Por fases',
        features: ['Diseño de producto y design system', 'Arquitectura cloud con IaC', 'Analítica y paneles incluidos'],
        cta: 'Solicitar Propuesta',
      },
      'Consultoría Técnica': {
        title: 'Consultoría Técnica',
        duration: 'Mensual',
        desc: 'Acompañamiento continuo a tu equipo: revisiones de diseño, mentoría y decisiones de arquitectura.',
        note: 'Mes / horas dedicadas',
        features: ['Comité semanal de arquitectura', 'Revisión de pull requests clave', 'Informe mensual de riesgos'],
        cta: 'Hablar con un Arquitecto',
      },
      'App Móvil Multiplataforma': {
        title: 'App Móvil Multiplataforma',
        duration: '3 – 5 Meses',
        desc: 'Aplicación en iOS y Android con panel de administración y publicación en tiendas.',
        note: 'Por proyecto',
        features: ['Código compartido con React Native', 'Diseño adaptado a cada sistema', 'Publicación en App Store y Play'],
        cta: 'Contar mi Idea',
      },
    },
  },

  team: {
    eyebrow: 'Talento & Liderazgo Técnico',
    title: 'Las Mentes Detrás del Código.',
    intro:
      'Ingenieros de sistemas, arquitectos de software y diseñadores de producto con trayectoria en plataformas globales de alta concurrencia.',
  },

  faq: {
    eyebrow: 'RESOLVEMOS TUS DUDAS',
    titleA: 'PREGUNTAS FRECUENTES SOBRE NUESTRA',
    titleB: 'INGENIERÍA',
    intro:
      'Transparencia absoluta en metodologías de desarrollo, propiedad intelectual, acuerdos de nivel de servicio (SLA) y esquemas de colaboración.',
    items: [
      {
        q: '¿Cómo gestionamos la propiedad intelectual (IP) y el código fuente?',
        a: 'El 100% de los repositorios, código fuente, contenedores y blueprints arquitectónicos son transferidos a tu propiedad exclusiva desde el primer commit. No utilizamos código cautivo ni licencias restrictivas.',
      },
      {
        q: '¿Qué incluye la garantía de SLA 99.99% y soporte post-lanzamiento?',
        a: 'Todos los desarrollos de nivel Enterprise incluyen 90 días de soporte continuo post-despliegue con monitoreo 24/7 en Datadog/Prometheus y parches de seguridad con respuesta garantizada menor a 15 minutos en incidencias críticas.',
      },
      {
        q: '¿Cómo se calculan los costes y las bolsas de horas de desarrollo?',
        a: 'Ofrecemos presupuestos cerrados por sprints bimensuales en base al Blueprint Arquitectónico inicial, o squads dedicados bajo demanda mensual con facturación transparente por horas devengadas en dashboard en tiempo real.',
      },
      {
        q: '¿Firmamos acuerdos de confidencialidad (NDA) antes de revisar requerimientos?',
        a: 'Absolutamente. Todo proyecto comienza con la firma mutua de un NDA corporativo vinculante antes de la primera sesión de arquitectura o intercambio de repositorios.',
      },
      {
        q: '¿Pueden integrarse con equipos internos ya existentes o trabajan 100% autónomos?',
        a: 'Operamos bajo ambos esquemas: como Squad Autónomo End-to-End o como ingeniería de refuerzo embebida en tus ceremonias ágiles (Jira, Slack, PRs en GitHub/GitLab).',
      },
      {
        q: '¿Qué métodos de pago y divisas aceptan?',
        a: 'Aceptamos transferencias bancarias internacionales (ACH/Wire Swift en USD y EUR), además de facturación local en divisas latinoamericanas (ARS, BRL, CLP, COP, MXN) calculadas según nuestro conversor en tiempo real.',
      },
    ],
    cta: {
      title: '¿Tienes una duda técnica específica?',
      text: 'Habla directamente con un arquitecto de software senior.',
      button: 'Habla con un arquitecto',
    },
  },

  contact: {
    eyebrow: 'INICIA TU PRÓXIMO SALTO TECNOLÓGICO',
    title: '¿LISTO PARA CONSTRUIR TU PRÓXIMA VENTAJA COMPETITIVA?',
    intro:
      'Colaboramos con equipos ambiciosos para diseñar y desplegar productos digitales que definen industrias. Hablemos de requerimientos técnicos sin rodeos comerciales.',
    fields: {
      name: 'Nombre y Apellido',
      email: 'Email Corporativo',
      company: 'Empresa / Organización',
      budget: 'Rango de Inversión Estimado',
      type: 'Tipo de Proyecto / Servicio',
      message: 'Requerimientos Técnicos / Resumen',
    },
    placeholders: {
      name: 'Ej. Carlos Mendoza',
      email: 'carlos@empresa.com',
      company: 'Ej. Nova Corp',
      message: 'Describe el stack actual, concurrencia esperada, metas de lanzamiento o integraciones requeridas...',
    },
    budgets: [
      '$8,500 – $15,000 USD (MVP / Prototipo)',
      '$18,000 – $40,000 USD (SaaS Core)',
      '$35,000+ USD (Enterprise Mesh)',
    ],
    types: {
      saas: 'Web & SaaS',
      cloud: 'Cloud & K8s',
      mobile: 'Apps Móviles',
      security: 'Ciberseguridad',
    },
    nda: 'Requiero firma de acuerdo de confidencialidad (NDA estándar) antes del intercambio de especificaciones técnicas.',
    submit: 'Enviar Solicitud Técnica',
    whatsapp: 'WhatsApp directo',
    success: {
      badge: 'Solicitud Recibida con Éxito',
      ticket: 'Ticket Asignado:',
      text: 'Nuestro equipo de arquitectura revisará los requerimientos adjuntos. Te contactaremos en menos de 24 horas con el pre-análisis y el NDA para coordinar la sesión técnica.',
      again: 'Enviar otra solicitud',
      explore: 'Explorar Proyectos',
      wa: 'Continuar por WhatsApp',
    },
    noCompany: 'Sin especificar',
  },

  footer: {
    language: 'Idioma',
    columns: {
      soluciones: {
        title: 'Soluciones',
        links: {
          desdeCero: 'Desde Cero (0 a 1)',
          ingenieria: 'Ingeniería Software',
          cloud: 'Arquitectura Cloud',
          saas: 'Plataformas SaaS',
        },
      },
      estudio: {
        title: 'Estudio',
        links: {
          galeria: 'Galería de Apps',
          casos: 'Portafolio de Casos',
          metodo: 'Metodología',
          equipo: 'Equipo Directivo',
        },
      },
      mas: {
        title: 'Más secciones',
        links: {
          clientes: 'Clientes',
          faq: 'Preguntas frecuentes',
          contacto: 'Contacto Directo',
        },
      },
    },
    socialsAria: 'Redes sociales',
    mailAria: 'Escríbenos un correo',
    mailTitle: 'Correo',
    newsletterDone: 'Listo. Revisa tu bandeja para confirmar la suscripción.',
    newsletterPlaceholder: 'nombre@empresa.com',
    newsletterError: 'Ese correo no parece válido. Usa el formato nombre@empresa.com.',
    newsletterNote: 'Sin spam. Baja cuando quieras.',
    tagline:
      'Estudio de ingeniería de software premium, diseño web de alto impacto y arquitectura cloud. Creamos productos digitales escalables y de misión crítica.',
    copyright: '© 2026 Blue Codes Engineering Studio. Todos los derechos reservados.',
    legal: {
      privacy: 'Privacidad',
      terms: 'Términos de Servicio',
      security: 'Seguridad & Compliance',
    },
  },

  newsletter: {
    title: 'Radar Tecnológico',
    text: 'Un análisis técnico al mes sobre arquitectura distribuida, IA y ciberseguridad.',
    button: 'Unirme al radar',
  },

  whatsapp: {
    label: ' WhatsApp',
    title: 'Escríbenos por WhatsApp',
    intro: 'Cuéntanos qué necesitas y te respondemos en minutos.',
    typeLabel: '¿Qué tipo de app te gustaría?',
    messageLabel: 'Tu consulta',
    placeholder: 'Cuéntanos tu idea, plazo o presupuesto…',
    send: 'Enviar por WhatsApp',
    close: 'Cerrar',
    other: 'Otro / Aún no lo sé',
  },
};
