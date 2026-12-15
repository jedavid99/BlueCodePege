import type { Dict } from './es';

export const en: Dict = {
  lang: {
    switch: 'Page language',
    names: { es: 'Español', en: 'English', pt: 'Português' },
  },

  nav: {
    cta: 'Start a Project',
    sections: {
      inicio: 'Home',
      clientes: 'Clients',
      servicios: 'Services',
      cobertura: '3D Coverage',
      galeria: 'Gallery',
      casos: 'Cases',
      proceso: 'Process',
      tarifas: 'Pricing',
      equipo: 'Team',
      faq: 'FAQ',
      contacto: 'Contact',
    },
  },

  hero: {
    words: ['INNOVATE', 'DESIGN', 'AUTOMATE', 'DEPLOY'],
    line2: 'BUILD.',
    line3: 'SCALE.',
    subtitle:
      'We design custom digital ecosystems and mission-critical software. No templates, no shortcuts, just high-performance engineering.',
    note: 'We craft digital experiences and scalable products from a blank sheet for ambitious companies.',
    ctaPrimary: 'Book a Technical Call',
    ctaSecondary: 'View Success Stories',
    a11yTitle: 'Bespoke software engineering and cloud architecture',
  },

  clients: {
    eyebrow: 'Clients & Technology Partners',
    title: 'Companies that trust our engineering',
  },

  services: {
    eyebrow: 'Technical Capabilities',
    title: 'Software Engineering for Demanding Environments.',
    intro:
      'We cover the entire digital product lifecycle: from the initial architecture to massively resilient cloud implementation.',
    items: {
      'Arquitectura Cloud & Kubernetes': {
        title: 'Cloud & Kubernetes Architecture',
        text: 'Design and implementation of topologies on AWS, Google Cloud and Azure. CI/CD automation with Terraform, orchestrated microservices and Datadog telemetry.',
      },
      'Desarrollo Web & Plataformas SaaS': {
        title: 'Web Development & SaaS Platforms',
        text: 'Reactive web applications with Next.js 15, Node.js and Golang. Headless architectures, PostgreSQL and distributed messaging with Kafka and RabbitMQ.',
      },
      'Apps Móviles de Alto Rendimiento': {
        title: 'High-Performance Mobile Apps',
        text: 'Native experiences on iOS and Android with Swift and React Native. Smooth 60 FPS rendering, offline-first sync and BLE connectivity.',
      },
      'Ciberseguridad & Compliance': {
        title: 'Cybersecurity & Compliance',
        text: 'SAST/DAST audits, Zero-Trust architectures and rigorous alignment with SOC2 Type II, ISO27001 and GDPR standards using HashiCorp Vault.',
      },
      'Ingeniería de Datos & Analytics': {
        title: 'Data Engineering & Analytics',
        text: 'Batch and streaming pipelines with Kafka, dbt and Snowflake. Dimensional modeling, real-time dashboards and automated data quality.',
      },
      'IA Generativa & Agentes': {
        title: 'Generative AI & Agents',
        text: 'RAG over your documentation, tool-using agents and an AI Gateway with multi-model routing, cost control and full traceability.',
      },
      'Integraciones & APIs': {
        title: 'Integrations & APIs',
        text: 'Connectors for ERP, CRM and payment gateways, versioned contracts, signed webhooks and integration contracts with a sandbox.',
      },
      'Rendimiento & Escalado': {
        title: 'Performance & Scaling',
        text: 'Core Web Vitals audits, query and multi-level cache optimization, load testing with k6 and cost-per-user tuning.',
      },
      'Design Systems & UX': {
        title: 'Design Systems & UX',
        text: 'Accessible component library (WCAG 2.2), design tokens synced between Figma and code, and usability testing.',
      },
      'Observabilidad & SRE': {
        title: 'Observability & SRE',
        text: 'Correlated metrics, traces and logs, error budgets, actionable alerts and availability dashboards.',
      },
      'Migraciones & Modernización': {
        title: 'Migrations & Modernization',
        text: 'Monolith-to-services migration with gradual cutovers, zero-downtime database moves and framework upgrades without freezing the business.',
      },
      'Soporte & Evolución Continua': {
        title: 'Support & Continuous Evolution',
        text: 'Service level agreements with on-call rotation, monthly evolutive maintenance and improvements prioritized by business impact.',
      },
    },
  },

  coverage: {
    eyebrow: 'Global Deployment & International Clients',
    title: 'SOFTWARE WITHOUT BORDERS: IMPACT IN 10+ COUNTRIES.',
    intro:
      'Cloud architectures and mobile applications deployed with low latency across the main technology hubs and markets of Latin America, North America and Europe.',
    hint: '💡 Click any node or country to see its technical sheet and production projects',
    drag: 'Drag to rotate the 3D globe with crisp borders',
    nodes: '10 Active Nodes in Production',
    usaSuffix: ' (SF & NY)',
    sla: {
      'Uptime Global SLA': 'Global SLA Uptime',
      'Latencia Media Edge': 'Average Edge Latency',
      'Países Activos': 'Active Countries',
      'Soporte Multizona': 'Multi-zone Support',
    },
    card: {
      projects: 'Production Projects',
      stack: 'Technology Stack',
      metric: 'Impact Metric',
    },
    countries: {
      arg: 'Argentina',
      bra: 'Brazil',
      chl: 'Chile',
      col: 'Colombia',
      mex: 'Mexico',
      ecu: 'Ecuador',
      usa: 'United States',
      esp: 'Spain',
      gbr: 'United Kingdom',
      deu: 'Germany',
    },
    regions: {
      'América Latina': {
        title: 'Latin America',
        note: '78% adoption across fintech and healthtech platforms.',
      },
      'Norteamérica': {
        title: 'North America',
        note: 'Cloud systems on AWS us-east & us-west.',
      },
      Europa: {
        title: 'Europe',
        note: 'Strict GDPR and SOC2 Type II regulatory compliance.',
      },
    },
  },

  gallery: {
    filters: { all: 'All', web: 'Web & SaaS', mobile: 'Mobile Apps', fintech: 'Fintech & Cloud' },
    eyebrow: 'Screenshots of Systems in Production',
    title: 'Gallery of Projects & Applications We Built.',
    intro:
      'Explore our real work: SaaS platforms, fintech terminals, biometric health applications and cybersecurity infrastructure.',
    projects: {
      'Aura Capital Ledger': {
        tag: 'Fintech & Trading',
        text: 'Financial trading terminal with real-time WebSocket data streaming and an ultra-low latency order book.',
        metric: '$4.2B+ Processed yearly',
      },
      'Vitalis BioSync Mobile': {
        tag: 'HealthTech Mobile',
        text: 'Medical app connected over Bluetooth to dermal sensors for continuous monitoring of vital signs and ECG.',
        metric: 'CE Medical Certification IIa',
      },
      'Aura Soundworks E-Shop': {
        tag: 'Web & SaaS',
        text: 'Luxury audio and hardware platform built on Shopify Headless with incremental rendering and sub-second checkout.',
        metric: '+38% Conversion & 99 Vitals',
      },
      'ShieldCore Zero-Trust': {
        tag: 'Cybersecurity & Cloud',
        text: 'Perimeter control infrastructure and banking secret management with automated Zero-Trust policies.',
        metric: '100% SOC2 & GDPR Compliance',
      },
      'Kubernetes Mesh Multi-Region': {
        tag: 'DevOps & Infra',
        text: 'Multi-cloud deployment with Istio Service Mesh, metric-driven elastic autoscaling and cold failover switching.',
        metric: '99.999% SLA Uptime',
      },
      'Squads Dedicados de Alto Calibre': {
        tag: 'Fullstack Engineering',
        text: 'Autonomous engineering cells embedded with the client to accelerate the technology roadmap, refactoring and continuous delivery.',
        metric: '4x Delivery Speed',
      },
    },
  },

  cases: {
    eyebrow: 'SELECTED CASES',
    title: 'ENGINEERING IN ACTION.',
    viewAll: 'View all projects',
    featured: {
      caption: 'Zero-Trust perimeter architecture & predictive ML analysis',
      text: 'Complete redesign and reengineering of a European banking cybersecurity console with real-time predictive threat analysis and autonomous blocking.',
      detect: 'Anomaly detection',
      detectValue: '0.4 SEC',
      nis2: 'NIS2 compliance',
      cta: 'READ CASE STUDY',
    },
    small: {
      'SCALENET GLOBAL MESH': {
        tag: 'DEVOPS & INFRASTRUCTURE',
        text: 'Complete migration from a monolithic architecture to over 80 microservices orchestrated on Kubernetes clusters with dynamic autoscaling.',
        metric: '-62% AWS COMPUTE COSTS',
      },
      'CARDIOPULSE COMPANION': {
        tag: 'HEALTHTECH MOBILE',
        text: 'CE Class IIa certified mobile app for remote monitoring of cardiac arrhythmias with low-latency hospital synchronization.',
        metric: '250K+ MONITORED PATIENTS',
      },
    },
  },

  process: {
    eyebrow: 'Our Methodology',
    title: 'From Specification to Deployment in 4 Phases.',
    intro:
      'A transparent iterative process that removes the friction between conceptual design and final code engineering.',
    phases: {
      'Descubrimiento & Estrategia': {
        title: 'Discovery & Strategy',
        text: 'Deep immersion in your business model, infrastructure dependency analysis and strict definition of quantitative goals.',
        deliverable: 'Architectural Blueprint',
      },
      'Arquitectura & Prototipado': {
        title: 'Architecture & Prototyping',
        text: 'Atomic design systems in Figma and schema-first data modeling for REST, gRPC APIs and databases.',
        deliverable: 'Prototype & API Specs',
      },
      'Desarrollo & QA Riguroso': {
        title: 'Development & Rigorous QA',
        text: 'Two-week agile sprints with continuous integration. Unit and end-to-end test coverage plus vulnerability analysis.',
        deliverable: 'Code in Staging',
      },
      'Despliegue & Escala Continua': {
        title: 'Deployment & Continuous Scale',
        text: 'Zero-downtime production launches, 24/7 synthetic monitoring and second-line engineering support SLA.',
        deliverable: '99.99% Uptime in Production',
      },
      'Auditoría Técnica': {
        title: 'Technical Audit',
        text: 'Review of code, infrastructure and technical debt with findings prioritized by risk and effort.',
        deliverable: 'Findings Report',
      },
      'Definición de Alcance': {
        title: 'Scope Definition',
        text: 'Workshop with stakeholders to set measurable goals, constraints and acceptance criteria.',
        deliverable: 'Prioritized Backlog',
      },
      'Diseño de Solución': {
        title: 'Solution Design',
        text: 'Target architecture, data model and a navigable prototype before writing production code.',
        deliverable: 'ADR & Prototype',
      },
      'Implementación Incremental': {
        title: 'Incremental Implementation',
        text: 'Fortnightly production deliveries after each increment, with mandatory code review.',
        deliverable: 'Increments in Production',
      },
      'Endurecimiento & Pruebas': {
        title: 'Hardening & Testing',
        text: 'Load testing, fault injection, security review and fixing of critical findings.',
        deliverable: 'Test Report',
      },
      'Traspaso & Formación': {
        title: 'Handover & Training',
        text: 'Operational documentation, sessions with your team and support through the first weeks.',
        deliverable: 'Runbooks & Training',
      },
    },
  },

  pricing: {
    eyebrow: 'Investment Models & Approx. Pricing',
    title: 'Estimated Investment Scales.',
    intro:
      'Transparent, indicative ranges calculated by technical complexity, data architecture and concurrency requirements.',
    disclaimerTitle: 'Technical Transparency Note:',
    disclaimerText:
      'Amounts are reference ranges calculated by technical complexity, data architecture and user volume. We define exact budgets after the initial Technical Blueprint.',
    featured: 'Most Popular',
    indicative: 'Indicative',
    from: 'From',
    locale: 'en-US',
    plans: {
      'MVP Ágil & Prototipo': {
        title: 'Agile MVP & Prototype',
        duration: '4 – 6 Weeks',
        desc: 'For startups and fast technical validation with an architecture ready to scale.',
        note: 'Fixed-scope project',
        features: [
          'Initial cloud architecture on AWS / GCP',
          'Next.js 15 frontend or React Native app',
          'Scalable PostgreSQL database',
        ],
        cta: 'Estimate Scope',
      },
      'Plataforma SaaS Core': {
        title: 'Core SaaS Platform',
        duration: '8 – 14 Weeks',
        desc: 'For digital products in the traction and exponential growth phase.',
        note: 'Scalable project',
        features: [
          'Multi-tenant & microservices architecture',
          'High-speed RESTful APIs / gRPC',
          'Global payment gateways (Stripe / Adyen)',
        ],
        cta: 'Discuss a Project',
      },
      'Squad Dedicado': {
        title: 'Dedicated Squad',
        duration: 'Fortnightly Sprints',
        desc: 'For organizations that need continuous development acceleration.',
        note: 'Monthly / Dedicated team',
        features: [
          'Senior Tech Lead & Fullstack Engineers',
          'DevOps / Cloud engineer on demand',
          'Agile management with Jira, Slack and GitHub',
        ],
        cta: 'Set Up a Squad',
      },
      'Infraestructura Enterprise': {
        title: 'Enterprise Infrastructure',
        duration: 'Custom',
        desc: 'Mission-critical systems, high availability and strict compliance.',
        note: 'Customized at scale',
        features: [
          'Multi-region topology on Kubernetes Mesh',
          'Zero-Trust architecture & SOC2 readiness',
          'Service level agreement (99.99% SLA)',
        ],
        cta: 'Request Blueprint',
      },
      'Diagnóstico Express': {
        title: 'Express Diagnosis',
        duration: '1 – 2 Weeks',
        desc: 'Architecture, performance and security review with a prioritized action plan.',
        note: 'Fixed price',
        features: ['Kickoff session with the team', 'Documented technical audit', 'Improvement plan with estimates'],
        cta: 'Book a Diagnosis',
      },
      'Plataforma a Medida': {
        title: 'Custom Platform',
        duration: '2 – 3 Months',
        desc: 'Your own digital product with a full team, designed around your business process.',
        note: 'By phases',
        features: ['Product design and design system', 'Cloud architecture with IaC', 'Analytics and dashboards included'],
        cta: 'Request a Proposal',
      },
      'Consultoría Técnica': {
        title: 'Technical Consulting',
        duration: 'Monthly',
        desc: 'Continuous support for your team: design reviews, mentoring and architecture decisions.',
        note: 'Month / dedicated hours',
        features: ['Weekly architecture committee', 'Key pull request reviews', 'Monthly risk report'],
        cta: 'Talk to an Architect',
      },
      'App Móvil Multiplataforma': {
        title: 'Cross-Platform Mobile App',
        duration: '3 – 5 Months',
        desc: 'iOS and Android application with an admin panel and store publication.',
        note: 'Per project',
        features: ['Shared code with React Native', 'Design adapted to each system', 'App Store and Play publication'],
        cta: 'Tell Us Your Idea',
      },
    },
  },

  team: {
    eyebrow: 'Talent & Technical Leadership',
    title: 'The Minds Behind the Code.',
    intro:
      'Systems engineers, software architects and product designers with a track record on global, high-concurrency platforms.',
  },

  faq: {
    eyebrow: 'WE ANSWER YOUR DOUBTS',
    titleA: 'FREQUENT QUESTIONS ABOUT OUR',
    titleB: 'ENGINEERING',
    intro:
      'Absolute transparency on development methodologies, intellectual property, service level agreements (SLA) and collaboration models.',
    items: [
      {
        q: 'How do you handle intellectual property (IP) and source code?',
        a: '100% of repositories, source code, containers and architectural blueprints are transferred to your exclusive ownership from the first commit. We use no captive code or restrictive licenses.',
      },
      {
        q: 'What does the 99.99% SLA guarantee and post-launch support include?',
        a: 'All Enterprise-level builds include 90 days of continuous post-deployment support with 24/7 monitoring on Datadog/Prometheus and security patches with guaranteed response under 15 minutes on critical incidents.',
      },
      {
        q: 'How are costs and development hour pools calculated?',
        a: 'We offer fixed budgets per biweekly sprints based on the initial Architectural Blueprint, or dedicated squads on monthly demand with transparent billing per hours worked on a real-time dashboard.',
      },
      {
        q: 'Do you sign NDAs before reviewing requirements?',
        a: 'Absolutely. Every project starts with the mutual signing of a binding corporate NDA before the first architecture session or repository exchange.',
      },
      {
        q: 'Can you integrate with our existing internal teams or do you work 100% autonomously?',
        a: 'We operate under both models: as an end-to-end Autonomous Squad or as reinforcement engineering embedded in your agile ceremonies (Jira, Slack, PRs on GitHub/GitLab).',
      },
      {
        q: 'What payment methods and currencies do you accept?',
        a: 'We accept international bank transfers (ACH/Wire Swift in USD and EUR), plus local invoicing in Latin American currencies (ARS, BRL, CLP, COP, MXN) calculated by our real-time converter.',
      },
    ],
    cta: {
      title: 'Have a specific technical question?',
      text: 'Talk directly to a senior software architect.',
      button: 'Talk to an architect',
    },
  },

  contact: {
    eyebrow: 'START YOUR NEXT TECH LEAP',
    title: 'READY TO BUILD YOUR NEXT COMPETITIVE EDGE?',
    intro:
      'We partner with ambitious teams to design and ship digital products that define industries. Let us talk technical requirements, no sales talk.',
    fields: {
      name: 'Full Name',
      email: 'Work Email',
      company: 'Company / Organization',
      budget: 'Estimated Investment Range',
      type: 'Project Type / Service',
      message: 'Technical Requirements / Summary',
    },
    placeholders: {
      name: 'e.g. Carlos Mendoza',
      email: 'carlos@company.com',
      company: 'e.g. Nova Corp',
      message: 'Describe your current stack, expected concurrency, launch goals or required integrations...',
    },
    budgets: [
      '$8,500 – $15,000 USD (MVP / Prototype)',
      '$18,000 – $40,000 USD (SaaS Core)',
      '$35,000+ USD (Enterprise Mesh)',
    ],
    types: {
      saas: 'Web & SaaS',
      cloud: 'Cloud & K8s',
      mobile: 'Mobile Apps',
      security: 'Cybersecurity',
    },
    nda: 'I need a standard NDA signed before exchanging technical specifications.',
    submit: 'Send Technical Request',
    whatsapp: 'Direct WhatsApp',
    success: {
      badge: 'Request Received Successfully',
      ticket: 'Assigned Ticket:',
      text: 'Our architecture team will review the attached requirements. We will contact you within 24 hours with the pre-analysis and the NDA to coordinate the technical session.',
      again: 'Send another request',
      explore: 'Browse Projects',
      wa: 'Continue on WhatsApp',
    },
    noCompany: 'Not specified',
  },

  footer: {
    language: 'Language',
    columns: {
      soluciones: {
        title: 'Solutions',
        links: {
          desdeCero: 'From Scratch (0 to 1)',
          ingenieria: 'Software Engineering',
          cloud: 'Cloud Architecture',
          saas: 'SaaS Platforms',
        },
      },
      estudio: {
        title: 'Studio',
        links: {
          galeria: 'App Gallery',
          casos: 'Case Portfolio',
          metodo: 'Methodology',
          equipo: 'Leadership Team',
        },
      },
      mas: {
        title: 'More sections',
        links: {
          clientes: 'Clients',
          faq: 'Frequently asked questions',
          contacto: 'Direct Contact',
        },
      },
    },
    socialsAria: 'Social media',
    mailAria: 'Send us an email',
    mailTitle: 'Email',
    newsletterDone: 'Done. Check your inbox to confirm the subscription.',
    newsletterPlaceholder: 'name@company.com',
    newsletterError: 'That email does not look valid. Use the format name@company.com.',
    newsletterNote: 'No spam. Unsubscribe anytime.',
    tagline:
      'Premium software engineering studio, high-impact web design and cloud architecture. We build scalable, mission-critical digital products.',
    copyright: '© 2026 Blue Codes Engineering Studio. All rights reserved.',
    legal: {
      privacy: 'Privacy',
      terms: 'Terms of Service',
      security: 'Security & Compliance',
    },
  },

  newsletter: {
    title: 'Technology Radar',
    text: 'One technical deep-dive a month on distributed architecture, AI and cybersecurity.',
    button: 'Join the radar',
  },

  whatsapp: {
    label: ' WhatsApp',
    title: 'Message us on WhatsApp',
    intro: "Tell us what you need and we'll reply in minutes.",
    typeLabel: 'What kind of app would you like?',
    messageLabel: 'Your inquiry',
    placeholder: 'Share your idea, timeline or budget…',
    send: 'Send on WhatsApp',
    close: 'Close',
    other: 'Other / Not sure yet',
  },
};
