import type { Dict } from './es';

export const pt: Dict = {
  lang: {
    switch: 'Idioma da página',
    names: { es: 'Español', en: 'English', pt: 'Português' },
  },

  nav: {
    cta: 'Iniciar Projeto',
    sections: {
      inicio: 'Início',
      clientes: 'Clientes',
      servicios: 'Serviços',
      cobertura: 'Cobertura 3D',
      galeria: 'Galeria',
      casos: 'Casos',
      proceso: 'Processo',
      tarifas: 'Preços',
      equipo: 'Equipe',
      faq: 'FAQ',
      contacto: 'Contato',
    },
  },

  hero: {
    words: ['INOVA', 'PROJETA', 'AUTOMATIZA', 'IMPLANTA'],
    line2: 'CONSTRUA.',
    line3: 'ESCALA.',
    subtitle:
      'Projetamos ecossistemas digitais e software de missão crítica sob medida. Sem templates, sem atalhos, com engenharia de alto desempenho.',
    note: 'Criamos experiências digitais e produtos escaláveis a partir de uma folha em branco para empresas ambiciosas.',
    ctaPrimary: 'Agendar Reunião Técnica',
    ctaSecondary: 'Ver Casos de Sucesso',
    a11yTitle: 'Engenharia de software e arquitetura cloud sob medida',
  },

  clients: {
    eyebrow: 'Clientes & Parceiros Tecnológicos',
    title: 'Empresas que confiam na nossa engenharia',
  },

  services: {
    eyebrow: 'Capacidades Técnicas',
    title: 'Engenharia de Software para Ambientes Exigentes.',
    intro:
      'Cobrimos todo o ciclo de vida do produto digital: da arquitetura inicial até a implementação cloud de resiliência massiva.',
    items: {
      'Arquitectura Cloud & Kubernetes': {
        title: 'Arquitetura Cloud & Kubernetes',
        text: 'Desenho e implementação de topologias em AWS, Google Cloud e Azure. Automação CI/CD com Terraform, microsserviços orquestrados e telemetria Datadog.',
      },
      'Desarrollo Web & Plataformas SaaS': {
        title: 'Desenvolvimento Web & Plataformas SaaS',
        text: 'Aplicações web reativas com Next.js 15, Node.js e Golang. Arquiteturas headless, PostgreSQL e mensageria distribuída com Kafka e RabbitMQ.',
      },
      'Apps Móviles de Alto Rendimiento': {
        title: 'Apps Móveis de Alto Desempenho',
        text: 'Experiências nativas em iOS e Android com Swift e React Native. Renderização fluida a 60 FPS, sincronização offline-first e conectividade BLE.',
      },
      'Ciberseguridad & Compliance': {
        title: 'Cibersegurança & Conformidade',
        text: 'Auditorias SAST/DAST, arquiteturas Zero-Trust e aderência rigorosa às normas SOC2 Tipo II, ISO27001 e GDPR com HashiCorp Vault.',
      },
      'Ingeniería de Datos & Analytics': {
        title: 'Engenharia de Dados & Analytics',
        text: 'Pipelines batch e streaming com Kafka, dbt e Snowflake. Modelagem dimensional, dashboards em tempo real e qualidade de dados automatizada.',
      },
      'IA Generativa & Agentes': {
        title: 'IA Generativa & Agentes',
        text: 'RAG sobre a sua documentação, agentes com ferramentas e um Gateway de IA com roteamento multi-modelo, controle de custos e rastreabilidade.',
      },
      'Integraciones & APIs': {
        title: 'Integrações & APIs',
        text: 'Conectores com ERP, CRM e gateways de pagamento, contratos versionados, webhooks assinados e contratos de integração com sandbox.',
      },
      'Rendimiento & Escalado': {
        title: 'Desempenho & Escalonamento',
        text: 'Auditorias de Core Web Vitals, otimização de consultas e cache multi-nível, testes de carga com k6 e ajuste de custo por usuário.',
      },
      'Design Systems & UX': {
        title: 'Design Systems & UX',
        text: 'Biblioteca de componentes acessível (WCAG 2.2), tokens de design sincronizados entre Figma e código e testes de usabilidade.',
      },
      'Observabilidad & SRE': {
        title: 'Observabilidade & SRE',
        text: 'Métricas, traces e logs correlacionados, orçamentos de erro, alertas acionáveis e painéis de disponibilidade.',
      },
      'Migraciones & Modernización': {
        title: 'Migrações & Modernização',
        text: 'Translado de monólitos para serviços com corte gradual, migração de bases sem quedas e atualização de frameworks sem congelar o negócio.',
      },
      'Soporte & Evolución Continua': {
        title: 'Suporte & Evolução Contínua',
        text: 'Acordos de nível de serviço com plantão, manutenção evolutiva mensal e melhorias priorizadas por impacto no negócio.',
      },
    },
  },

  coverage: {
    eyebrow: 'Implantação Global & Clientes Internacionais',
    title: 'SOFTWARE SEM FRONTEIRAS: IMPACTO EM MAIS DE 10 PAÍSES.',
    intro:
      'Arquiteturas cloud e aplicações móveis implantadas com baixa latência nos principais centros tecnológicos e mercados da América Latina, América do Norte e Europa.',
    hint: '💡 Clique em qualquer nó ou país para ver a ficha técnica e projetos em produção',
    drag: 'Arraste para girar o globo 3D com fronteiras nítidas',
    nodes: '10 Nós Ativos em Produção',
    usaSuffix: ' (SF & NY)',
    sla: {
      'Uptime Global SLA': 'Uptime Global SLA',
      'Latencia Media Edge': 'Latência Média Edge',
      'Países Activos': 'Países Ativos',
      'Soporte Multizona': 'Suporte Multizona',
    },
    card: {
      projects: 'Projetos em Produção',
      stack: 'Stack Tecnológico',
      metric: 'Métrica de Impacto',
    },
    countries: {
      arg: 'Argentina',
      bra: 'Brasil',
      chl: 'Chile',
      col: 'Colômbia',
      mex: 'México',
      ecu: 'Equador',
      usa: 'Estados Unidos',
      esp: 'Espanha',
      gbr: 'Reino Unido',
      deu: 'Alemanha',
    },
    regions: {
      'América Latina': {
        title: 'América Latina',
        note: '78% de adoção em plataformas fintech e healthtech.',
      },
      'Norteamérica': {
        title: 'América do Norte',
        note: 'Sistemas cloud em AWS us-east & us-west.',
      },
      Europa: {
        title: 'Europa',
        note: 'Conformidade normativa rigorosa GDPR e SOC2 Tipo II.',
      },
    },
  },

  gallery: {
    filters: { all: 'Todas', web: 'Web & SaaS', mobile: 'Mobile Apps', fintech: 'Fintech & Cloud' },
    eyebrow: 'Capturas de Sistemas em Produção',
    title: 'Galeria de Projetos & Aplicações Criadas.',
    intro:
      'Explore os nossos projetos reais: plataformas SaaS, terminais fintech, aplicações de saúde biométrica e infraestrutura de cibersegurança.',
    projects: {
      'Aura Capital Ledger': {
        tag: 'Fintech & Trading',
        text: 'Terminal de negociação financeira com streaming de dados WebSocket em tempo real e livro de ordens de ultra-baixa latência.',
        metric: '$4.2B+ Processados anualmente',
      },
      'Vitalis BioSync Mobile': {
        tag: 'HealthTech Mobile',
        text: 'Aplicação médica conectada via Bluetooth a sensores dérmicos para monitoramento contínuo de sinais vitais e ECG.',
        metric: 'Certificação CE Médica IIa',
      },
      'Aura Soundworks E-Shop': {
        tag: 'Web & SaaS',
        text: 'Plataforma de áudio e hardware de luxo baseada em Shopify Headless com renderização incremental e checkout sub-segundo.',
        metric: '+38% Conversão & 99 Vitals',
      },
      'ShieldCore Zero-Trust': {
        tag: 'Cibersegurança & Cloud',
        text: 'Infraestrutura de controle perimetral e gestão de segredos bancários com políticas Zero-Trust automatizadas.',
        metric: '100% Conformidade SOC2 & GDPR',
      },
      'Kubernetes Mesh Multi-Region': {
        tag: 'DevOps & Infra',
        text: 'Implantação multi-cloud com Istio Service Mesh, autoescalonamento elástico por métricas e comutação fria por failover.',
        metric: '99.999% Disponibilidade SLA',
      },
      'Squads Dedicados de Alto Calibre': {
        tag: 'Fullstack Engineering',
        text: 'Células autônomas de engenharia incorporadas ao cliente para acelerar o roadmap tecnológico, refatoração e entregas contínuas.',
        metric: '4x Velocidade de Entrega',
      },
    },
  },

  cases: {
    eyebrow: 'CASOS SELECIONADOS',
    title: 'ENGENHARIA EM AÇÃO.',
    viewAll: 'Ver todos os projetos',
    featured: {
      caption: 'Arquitetura perimetral Zero-Trust & Análise Preditiva ML',
      text: 'Redesenho integral e reengenharia do console de cibersegurança bancária europeia com análise preditiva de ameaças em tempo real e bloqueio autônomo.',
      detect: 'Detecção de anomalias',
      detectValue: '0.4 SEG',
      nis2: 'Conformidade NIS2',
      cta: 'LER ESTUDO DE CASO',
    },
    small: {
      'SCALENET GLOBAL MESH': {
        tag: 'DEVOPS & INFRAESTRUTURA',
        text: 'Migração completa de arquitetura monolítica para mais de 80 microsserviços orquestrados em clusters Kubernetes com autoescalonamento dinâmico.',
        metric: '-62% CUSTOS DE COMPUTAÇÃO AWS',
      },
      'CARDIOPULSE COMPANION': {
        tag: 'HEALTHTECH MOBILE',
        text: 'Aplicação móvel certificada CE Class IIa para monitoramento remoto de arritmias cardíacas com sincronização hospitalar de baixa latência.',
        metric: '250K+ PACIENTES MONITORIZADOS',
      },
    },
  },

  process: {
    eyebrow: 'Nossa Metodologia',
    title: 'Da Especificação à Implantação em 4 Fases.',
    intro:
      'Um processo iterativo transparente que elimina a fricção entre o design conceitual e a engenharia do código final.',
    phases: {
      'Descubrimiento & Estrategia': {
        title: 'Descoberta & Estratégia',
        text: 'Imersão profunda no seu modelo de negócio, análise de dependências de infraestrutura e definição rigorosa de objetivos quantitativos.',
        deliverable: 'Blueprint Arquitetônico',
      },
      'Arquitectura & Prototipado': {
        title: 'Arquitetura & Prototipagem',
        text: 'Design de sistemas atômicos no Figma e modelagem de dados schema-first para APIs REST, gRPC e bancos de dados.',
        deliverable: 'Protótipo & API Specs',
      },
      'Desarrollo & QA Riguroso': {
        title: 'Desenvolvimento & QA Rigoroso',
        text: 'Sprints ágeis de duas semanas com integração contínua. Cobertura de testes unitários, end-to-end e análise de vulnerabilidades.',
        deliverable: 'Código em Staging',
      },
      'Despliegue & Escala Continua': {
        title: 'Implantação & Escala Contínua',
        text: 'Lançamento em produção com zero-downtime, monitoramento sintético 24/7 e SLA de suporte de engenharia de segundo nível.',
        deliverable: 'Produção 99.99% Uptime',
      },
      'Auditoría Técnica': {
        title: 'Auditoria Técnica',
        text: 'Revisão do código, da infraestrutura e da dívida técnica com achados priorizados por risco e esforço.',
        deliverable: 'Relatório de Achados',
      },
      'Definición de Alcance': {
        title: 'Definição de Escopo',
        text: 'Workshop com as partes interessadas para fixar objetivos mensuráveis, restrições e critérios de aceitação.',
        deliverable: 'Backlog Priorizado',
      },
      'Diseño de Solución': {
        title: 'Design da Solução',
        text: 'Arquitetura alvo, modelo de dados e protótipo navegável antes de escrever código de produção.',
        deliverable: 'ADR & Protótipo',
      },
      'Implementación Incremental': {
        title: 'Implementação Incremental',
        text: 'Entregas quinzenais em produção após cada incremento, com revisão de código obrigatória.',
        deliverable: 'Incrementos em Produção',
      },
      'Endurecimiento & Pruebas': {
        title: 'Endurecimento & Testes',
        text: 'Testes de carga, injeção de falhas, revisão de segurança e correção de achados críticos.',
        deliverable: 'Relatório de Testes',
      },
      'Traspaso & Formación': {
        title: 'Transferência & Formação',
        text: 'Documentação operativa, sessões com a sua equipe e acompanhamento durante as primeiras semanas.',
        deliverable: 'Runbooks & Capacitação',
      },
    },
  },

  pricing: {
    eyebrow: 'Modelos de Investimento & Preços Aprox.',
    title: 'Escalas de Investimento Estimadas.',
    intro:
      'Faixas orientativas e transparentes calculadas conforme complexidade técnica, arquitetura de dados e requisitos de concorrência.',
    disclaimerTitle: 'Nota de Transparência Técnica:',
    disclaimerText:
      'Os valores são faixas de referência calculadas conforme complexidade técnica, arquitetura de dados e volume de usuários. Definimos orçamentos exatos após o Blueprint Técnico inicial.',
    featured: 'Mais Procured',
    indicative: 'Orientativo',
    from: 'Desde',
    locale: 'pt-BR',
    plans: {
      'MVP Ágil & Prototipo': {
        title: 'MVP Ágil & Protótipo',
        duration: '4 – 6 Semanas',
        desc: 'Para startups e validação técnica rápida com arquitetura pronta para escalar.',
        note: 'Por projeto fechado',
        features: [
          'Arquitetura cloud inicial em AWS / GCP',
          'Frontend em Next.js 15 ou app React Native',
          'Banco de dados PostgreSQL escalável',
        ],
        cta: 'Calcular Escopo',
      },
      'Plataforma SaaS Core': {
        title: 'Plataforma SaaS Core',
        duration: '8 – 14 Semanas',
        desc: 'Para produtos digitais em fase de tração e crescimento exponencial.',
        note: 'Por projeto escalável',
        features: [
          'Arquitetura multi-tenant & microsserviços',
          'APIs RESTful de alta velocidade / gRPC',
          'Gateways de pagamento global (Stripe / Adyen)',
        ],
        cta: 'Consultar Projeto',
      },
      'Squad Dedicado': {
        title: 'Squad Dedicado',
        duration: 'Sprints Quinzenais',
        desc: 'Para organizações que precisam de aceleração contínua do desenvolvimento.',
        note: 'Mensal / Equipe dedicada',
        features: [
          'Tech Lead sênior & Engenheiros Fullstack',
          'Engenheiro DevOps / Cloud sob demanda',
          'Gestão Agile com Jira, Slack e GitHub',
        ],
        cta: 'Configurar Squad',
      },
      'Infraestructura Enterprise': {
        title: 'Infraestrutura Enterprise',
        duration: 'Sob Medida',
        desc: 'Sistemas de missão crítica, alta disponibilidade e conformidade rigorosa.',
        note: 'Personalizado em escala',
        features: [
          'Topologia multi-região em Kubernetes Mesh',
          'Arquitetura Zero-Trust & SOC2 readiness',
          'Acordo de nível de serviço (SLA 99,99%)',
        ],
        cta: 'Solicitar Blueprint',
      },
      'Diagnóstico Express': {
        title: 'Diagnóstico Express',
        duration: '1 – 2 Semanas',
        desc: 'Revisão de arquitetura, desempenho e segurança com plano de ação priorizado.',
        note: 'Preço fixo',
        features: ['Sessão de kickoff com a equipe', 'Auditoria técnica documentada', 'Plano de melhorias com estimativas'],
        cta: 'Reservar Diagnóstico',
      },
      'Plataforma a Medida': {
        title: 'Plataforma Sob Medida',
        duration: '2 – 3 Meses',
        desc: 'Produto digital próprio com equipe completa, desenhado para o seu processo de negócio.',
        note: 'Por fases',
        features: ['Design de produto e design system', 'Arquitetura cloud com IaC', 'Analítica e painéis incluídos'],
        cta: 'Solicitar Proposta',
      },
      'Consultoría Técnica': {
        title: 'Consultoria Técnica',
        duration: 'Mensal',
        desc: 'Acompanhamento contínuo à sua equipe: revisões de design, mentoria e decisões de arquitetura.',
        note: 'Mês / horas dedicadas',
        features: ['Comitê semanal de arquitetura', 'Revisão de pull requests chave', 'Relatório mensal de riscos'],
        cta: 'Falar com um Arquiteto',
      },
      'App Móvil Multiplataforma': {
        title: 'App Móvel Multiplataforma',
        duration: '3 – 5 Meses',
        desc: 'Aplicação em iOS e Android com painel de administração e publicação nas lojas.',
        note: 'Por projeto',
        features: ['Código compartilhado com React Native', 'Design adaptado a cada sistema', 'Publicação na App Store e Play'],
        cta: 'Contar minha Ideia',
      },
    },
  },

  team: {
    eyebrow: 'Talento & Liderança Técnica',
    title: 'As Mentes por Trás do Código.',
    intro:
      'Engenheiros de sistemas, arquitetos de software e designers de produto com trajetória em plataformas globais de alta concorrência.',
  },

  faq: {
    eyebrow: 'RESOLVEMOS AS SUAS DÚVIDAS',
    titleA: 'PERGUNTAS FREQUENTES SOBRE A NOSSA',
    titleB: 'ENGENHARIA',
    intro:
      'Transparência absoluta em metodologias de desenvolvimento, propriedade intelectual, acordos de nível de serviço (SLA) e esquemas de colaboração.',
    items: [
      {
        q: 'Como vocês gerenciam a propriedade intelectual (IP) e o código-fonte?',
        a: '100% dos repositórios, código-fonte, contêineres e blueprints arquitetônicos são transferidos para a sua propriedade exclusiva desde o primeiro commit. Não usamos código cativo nem licenças restritivas.',
      },
      {
        q: 'O que inclui a garantia de SLA 99,99% e o suporte pós-lançamento?',
        a: 'Todos os desenvolvimentos de nível Enterprise incluem 90 dias de suporte contínuo pós-deploy com monitoramento 24/7 em Datadog/Prometheus e patches de segurança com resposta garantida em menos de 15 minutos em incidentes críticos.',
      },
      {
        q: 'Como são calculados os custos e as bolsas de horas de desenvolvimento?',
        a: 'Oferecemos orçamentos fechados por sprints bimestrais com base no Blueprint Arquitetônico inicial, ou squads dedicados sob demanda mensal com faturamento transparente por horas trabalhadas em dashboard em tempo real.',
      },
      {
        q: 'Vocês assinam acordos de confidencialidade (NDA) antes de revisar requisitos?',
        a: 'Absolutamente. Todo projeto começa com a assinatura mútua de um NDA corporativo vinculante antes da primeira sessão de arquitetura ou troca de repositórios.',
      },
      {
        q: 'Vocês se integram às equipes internas já existentes ou trabalham 100% autônomos?',
        a: 'Operamos sob ambos os esquemas: como Squad Autônomo End-to-End ou como engenharia de reforço incorporada às suas cerimônias ágeis (Jira, Slack, PRs em GitHub/GitLab).',
      },
      {
        q: 'Quais métodos de pagamento e moedas vocês aceitam?',
        a: 'Aceitamos transferências bancárias internacionais (ACH/Wire Swift em USD e EUR), além de faturamento local em moedas latino-americanas (ARS, BRL, CLP, COP, MXN) calculadas pelo nosso conversor em tempo real.',
      },
    ],
    cta: {
      title: 'Tem uma dúvida técnica específica?',
      text: 'Fale diretamente com um arquiteto de software sênior.',
      button: 'Falar com um arquiteto',
    },
  },

  contact: {
    eyebrow: 'INICIE O SEU PRÓXIMO SALTO TECNOLÓGICO',
    title: 'PRONTO PARA CONSTRUIR A SUA PRÓXIMA VANTAGEM COMPETITIVA?',
    intro:
      'Colaboramos com equipes ambiciosas para projetar e implantar produtos digitais que definem indústrias. Vamos falar de requisitos técnicos sem rodeios comerciais.',
    fields: {
      name: 'Nome e Sobrenome',
      email: 'E-mail Corporativo',
      company: 'Empresa / Organização',
      budget: 'Faixa de Investimento Estimada',
      type: 'Tipo de Projeto / Serviço',
      message: 'Requisitos Técnicos / Resumo',
    },
    placeholders: {
      name: 'ex. Carlos Mendoza',
      email: 'carlos@empresa.com',
      company: 'ex. Nova Corp',
      message: 'Descreva o stack atual, concorrência esperada, metas de lançamento ou integrações necessárias...',
    },
    budgets: [
      '$8.500 – $15.000 USD (MVP / Protótipo)',
      '$18.000 – $40.000 USD (SaaS Core)',
      '$35.000+ USD (Enterprise Mesh)',
    ],
    types: {
      saas: 'Web & SaaS',
      cloud: 'Cloud & K8s',
      mobile: 'Apps Móveis',
      security: 'Cibersegurança',
    },
    nda: 'Preciso da assinatura de um acordo de confidencialidade (NDA padrão) antes do intercâmbio de especificações técnicas.',
    submit: 'Enviar Solicitação Técnica',
    whatsapp: 'WhatsApp direto',
    success: {
      badge: 'Solicitação Recebida com Sucesso',
      ticket: 'Ticket Atribuído:',
      text: 'A nossa equipe de arquitetura revisará os requisitos anexados. Entraremos em contato em menos de 24 horas com a pré-análise e o NDA para coordenar a sessão técnica.',
      again: 'Enviar outra solicitação',
      explore: 'Explorar Projetos',
      wa: 'Continuar pelo WhatsApp',
    },
    noCompany: 'Não especificado',
  },

  footer: {
    language: 'Idioma',
    columns: {
      soluciones: {
        title: 'Soluções',
        links: {
          desdeCero: 'Do Zero (0 a 1)',
          ingenieria: 'Engenharia de Software',
          cloud: 'Arquitetura Cloud',
          saas: 'Plataformas SaaS',
        },
      },
      estudio: {
        title: 'Estúdio',
        links: {
          galeria: 'Galeria de Apps',
          casos: 'Portfólio de Casos',
          metodo: 'Metodologia',
          equipe: 'Equipe de Liderança',
        },
      },
      mas: {
        title: 'Mais seções',
        links: {
          clientes: 'Clientes',
          faq: 'Perguntas frequentes',
          contacto: 'Contato Direto',
        },
      },
    },
    socialsAria: 'Redes sociais',
    mailAria: 'Envie-nos um e-mail',
    mailTitle: 'E-mail',
    newsletterDone: 'Pronto. Verifique a sua caixa de entrada para confirmar a inscrição.',
    newsletterPlaceholder: 'nome@empresa.com',
    newsletterError: 'Esse e-mail não parece válido. Use o formato nome@empresa.com.',
    newsletterNote: 'Sem spam. Cancele quando quiser.',
    tagline:
      'Estúdio premium de engenharia de software, design web de alto impacto e arquitetura cloud. Criamos produtos digitais escaláveis e de missão crítica.',
    copyright: '© 2026 Blue Codes Engineering Studio. Todos os direitos reservados.',
    legal: {
      privacy: 'Privacidade',
      terms: 'Termos de Serviço',
      security: 'Segurança & Conformidade',
    },
  },

  newsletter: {
    title: 'Radar Tecnológico',
    text: 'Uma análise técnica por mês sobre arquitetura distribuída, IA e cibersegurança.',
    button: 'Entrar no radar',
  },

  whatsapp: {
    label: ' WhatsApp',
    title: 'Fale conosco no WhatsApp',
    intro: 'Conte o que você precisa e respondemos em minutos.',
    typeLabel: 'Que tipo de app você gostaria?',
    messageLabel: 'Sua consulta',
    placeholder: 'Conte sua ideia, prazo ou orçamento…',
    send: 'Enviar no WhatsApp',
    close: 'Fechar',
    other: 'Outro / Ainda não sei',
  },
};
