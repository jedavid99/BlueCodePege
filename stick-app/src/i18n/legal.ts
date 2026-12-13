import type { Lang } from './index';

/**
 * Contenido de las páginas legales (/privacidad, /terminos, /seguridad)
 * en los tres idiomas de la landing.
 *
 * - El español es la fuente original (idéntico al texto previamente en JSX).
 * - `SHELL` son las cadenas propias de la plantilla LegalShell.
 * - Los documentos se indexan por idioma: la página elige con `useLang()`.
 * - Los `id` de sección son iguales en los tres idiomas para que los
 *   enlaces de ancla del índice sigan funcionando al cambiar de idioma.
 */

export interface LegalNote {
  tone: 'blue' | 'dark';
  /** Cabecera mono del bloque oscuro */
  title?: string;
  /** Línea monoespaciada del bloque oscuro (correo + asunto) */
  code?: string;
  text: string;
}

export interface LegalSection {
  id: string;
  title: string;
  /** Párrafos */
  p?: string[];
  /** Lista con viñetas */
  list?: string[];
  /** Bloque especial (nota informativa) */
  note?: LegalNote;
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  summary: string;
  /** Fecha de la cabecera, ya localizada */
  updated: string;
  sections: LegalSection[];
}

/** Cadenas de la plantilla LegalShell (índice, cajas de contacto…). */
export interface LegalShellText {
  back: string;
  /** Se muestra antes de la fecha: «Última actualización: 6 de…» */
  updatedLabel: string;
  /** `{path}` se sustituye por la ruta canónica del documento */
  docMeta: string;
  indexAria: string;
  indexTitle: string;
  askText: string;
  askButton: string;
  closingText: string;
  closingButton: string;
}

export const SHELL: Record<Lang, LegalShellText> = {
  es: {
    back: 'Volver al inicio',
    updatedLabel: 'Última actualización:',
    docMeta: 'Documento {path} · Blue Codes Engineering Studio',
    indexAria: 'Índice del documento',
    indexTitle: 'En este documento',
    askText: '¿Preguntas sobre este documento? Escríbenos y te respondemos en 48 h.',
    askButton: 'Contactar',
    closingText:
      'Este documento forma parte de las condiciones de uso de bluecodes.dev. Si necesitas una versión firmada, un DPA o responder a nuestro cuestionario de seguridad, dínoslo: lo enviamos en menos de 2 días laborables.',
    closingButton: 'Solicitar documentación',
  },
  en: {
    back: 'Back to home',
    updatedLabel: 'Last updated:',
    docMeta: 'Document {path} · Blue Codes Engineering Studio',
    indexAria: 'Document index',
    indexTitle: 'On this page',
    askText: 'Questions about this document? Write to us and we reply within 48 h.',
    askButton: 'Contact us',
    closingText:
      'This document is part of the terms of use of bluecodes.dev. If you need a signed version, a DPA or answers to our security questionnaire, let us know: we send it within 2 business days.',
    closingButton: 'Request documentation',
  },
  pt: {
    back: 'Voltar ao início',
    updatedLabel: 'Última atualização:',
    docMeta: 'Documento {path} · Blue Codes Engineering Studio',
    indexAria: 'Índice do documento',
    indexTitle: 'Neste documento',
    askText: 'Perguntas sobre este documento? Escreva-nos e respondemos em 48 h.',
    askButton: 'Contato',
    closingText:
      'Este documento faz parte das condições de uso do bluecodes.dev. Se precisar de uma versão assinada, de um DPA ou responder ao nosso questionário de segurança, diga-nos: enviamos em menos de 2 dias úteis.',
    closingButton: 'Solicitar documentação',
  },
};

/* ------------------------------------------------------------------ */
/* Política de privacidad                                              */
/* ------------------------------------------------------------------ */

const PRIVACY_ES: LegalDoc = {
  eyebrow: 'Legal · Privacidad',
  title: 'Política de privacidad',
  summary:
    'Cómo recogemos, usamos y protegemos tus datos personales cuando navegas por bluecodes.dev o trabajas con nosotros.',
  updated: '6 de diciembre de 2026',
  sections: [
    {
      id: 'responsable',
      title: 'Responsable del tratamiento',
      p: [
        'Blue Codes Engineering Studio (en adelante, «Blue Codes», «nosotros») es responsable del tratamiento de los datos personales que nos facilites a través de bluecodes.dev, y determina la finalidad y los medios de dicho tratamiento.',
        'Puedes contactar con nuestro equipo de privacidad en privacidad@bluecodes.dev para cualquier cuestión relativa a estos datos.',
      ],
    },
    {
      id: 'datos',
      title: 'Qué datos recopilamos',
      list: [
        'Datos de contacto del formulario: nombre, correo corporativo, empresa, presupuesto estimado y el contenido del mensaje.',
        'Datos de navegación: dirección IP truncada, tipo de dispositivo y navegador, páginas visitadas y origen del tráfico.',
        'Datos del newsletter (Radar Tecnológico): únicamente tu correo electrónico y la fecha de suscripción.',
        'Datos contractuales si te conviertes en cliente: facturación, firmas, documentación de acceso y registros de entrega.',
      ],
    },
    {
      id: 'finalidad',
      title: 'Finalidad y base jurídica',
      list: [
        'Responder a tu solicitud y preparar la reunión técnica: base jurídica de tu consentimiento (art. 6.1.a RGPD), otorgado al enviar el formulario.',
        'Enviar el análisis mensual del Radar Tecnológico: consentimiento explícito, revocable en cualquier momento con un clic.',
        'Ejecutar el contrato de servicios y emitir facturas: base jurídica contractual (art. 6.1.b RGPD).',
        'Seguridad y analítica agregada: interés legítimo en proteger la web y entender el uso de la página, siempre con herramientas anonimizadas.',
        'Obligaciones legales de conservación fiscal y de prevención del blanqueo de capitales: base jurídica legal (art. 6.1.c RGPD).',
      ],
    },
    {
      id: 'conservacion',
      title: 'Durante cuánto tiempo los conservamos',
      p: [
        'Las solicitudes de contacto que no derivan en una oportunidad se eliminan a los 12 meses. Los datos de newsletter se conservan hasta que te des de baja. La documentación contractual y fiscal se mantiene durante los plazos legales (4 años en España para el ámbito mercantil y 6 para el fiscal).',
        'Transcurridos estos plazos, los datos se suprimen o se anonimizan de forma irreversible.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies y tecnologías similares',
      p: [
        'Utilizamos cookies técnicas, necesarias para que la web funcione (sesión, preferencias de idioma y seguridad). No instalamos cookies publicitarias ni compartimos identificadores con terceros.',
        'Si en el futuro incorporamos analítica, se activará tras tu consentimiento previo y podrás modificarlo en cualquier momento desde el aviso de cookies.',
      ],
    },
    {
      id: 'encargados',
      title: 'Encargados y transferencias',
      list: [
        'Proveedores de infraestructura y correo corporativo, todos ellos con contrato de encargado de tratamiento (art. 28 RGPD).',
        'Las herramientas que usamos están alojadas en la Unión Europea; cuando alguna implique transferencia internacional, se ampara en Cláusulas Contractuales Tipo y en las garantías adicionales exigidas por el RGPD.',
        'No vendemos ni cedemos datos personales a terceros con fines comerciales.',
      ],
    },
    {
      id: 'derechos',
      title: 'Tus derechos',
      p: [
        'Puedes ejercer en cualquier momento los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, así como retirar el consentimiento otorgado, escribiendo a privacidad@bluecodes.dev e indicando «Derechos RGPD» en el asunto.',
      ],
      note: {
        tone: 'blue',
        text: 'Respondemos en un plazo máximo de 30 días, ampliable a 60 en casos complejos. Si consideras que no hemos atendido tu solicitud correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
      },
    },
    {
      id: 'seguridad',
      title: 'Seguridad de la información',
      p: [
        'Aplicamos cifrado en tránsito (TLS 1.3), cifrado en reposo, control de acceso con doble factor, segmentación de entornos y copias de seguridad verificadas. Puedes consultar el detalle de nuestros controles en la página de Seguridad & Compliance.',
      ],
    },
    {
      id: 'cambios',
      title: 'Cambios en esta política',
      p: [
        'Actualizaremos esta política cuando cambien nuestros procesos o la normativa aplicable, indicando siempre la fecha de la última revisión en la cabecera. Si el cambio afecta de forma sustancial a tus derechos, te lo notificaremos por correo con antelación razonable.',
      ],
    },
  ],
};

const PRIVACY_EN: LegalDoc = {
  eyebrow: 'Legal · Privacy',
  title: 'Privacy Policy',
  summary:
    'How we collect, use and protect your personal data when you browse bluecodes.dev or work with us.',
  updated: 'December 6, 2026',
  sections: [
    {
      id: 'responsable',
      title: 'Data controller',
      p: [
        'Blue Codes Engineering Studio (hereinafter “Blue Codes”, “we”) is responsible for processing the personal data you provide through bluecodes.dev, and determines the purposes and means of such processing.',
        'You can contact our privacy team at privacidad@bluecodes.dev with any questions about this data.',
      ],
    },
    {
      id: 'datos',
      title: 'What data we collect',
      list: [
        'Contact form data: name, work email, company, estimated budget and the content of the message.',
        'Browsing data: truncated IP address, device and browser type, pages visited and traffic source.',
        'Newsletter (Technology Radar) data: only your email address and the subscription date.',
        'Contractual data if you become a client: billing, signatures, access documentation and delivery records.',
      ],
    },
    {
      id: 'finalidad',
      title: 'Purpose and legal basis',
      list: [
        'Answering your request and preparing the technical meeting: legal basis of your consent (Art. 6.1.a GDPR), granted when you submit the form.',
        'Sending the monthly Technology Radar analysis: explicit consent, revocable at any time with one click.',
        'Performing the services contract and issuing invoices: contractual legal basis (Art. 6.1.b GDPR).',
        'Security and aggregated analytics: legitimate interest in protecting the website and understanding how the page is used, always with anonymised tools.',
        'Legal obligations on tax retention and money laundering prevention: legal basis (Art. 6.1.c GDPR).',
      ],
    },
    {
      id: 'conservacion',
      title: 'How long we keep it',
      p: [
        'Contact requests that do not become an opportunity are deleted after 12 months. Newsletter data is kept until you unsubscribe. Contractual and tax documentation is retained for the statutory periods (4 years in Spain for commercial matters and 6 for tax matters).',
        'Once these periods have elapsed, the data is deleted or irreversibly anonymised.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and similar technologies',
      p: [
        'We use technical cookies required for the website to work (session, language preferences and security). We do not install advertising cookies or share identifiers with third parties.',
        'If we add analytics in the future, it will be enabled after your prior consent and you can change it at any time from the cookie notice.',
      ],
    },
    {
      id: 'encargados',
      title: 'Processors and transfers',
      list: [
        'Infrastructure and corporate email providers, all of them under a data processing agreement (Art. 28 GDPR).',
        'The tools we use are hosted in the European Union; where a transfer is involved, it relies on Standard Contractual Clauses and the additional safeguards required by the GDPR.',
        'We do not sell or share personal data with third parties for commercial purposes.',
      ],
    },
    {
      id: 'derechos',
      title: 'Your rights',
      p: [
        'You may at any time exercise your rights of access, rectification, erasure, objection, restriction and portability, as well as withdraw the consent you have given, by writing to privacidad@bluecodes.dev with “GDPR Rights” in the subject line.',
      ],
      note: {
        tone: 'blue',
        text: 'We reply within a maximum of 30 days, extendable to 60 in complex cases. If you believe we have not handled your request correctly, you can lodge a complaint with the Spanish Data Protection Agency (aepd.es).',
      },
    },
    {
      id: 'seguridad',
      title: 'Information security',
      p: [
        'We apply encryption in transit (TLS 1.3), encryption at rest, two-factor access control, environment segmentation and verified backups. You can find the detail of our controls on the Security & Compliance page.',
      ],
    },
    {
      id: 'cambios',
      title: 'Changes to this policy',
      p: [
        'We will update this policy when our processes or the applicable regulations change, always indicating the date of the last revision in the header. If the change substantially affects your rights, we will notify you by email with reasonable notice.',
      ],
    },
  ],
};

const PRIVACY_PT: LegalDoc = {
  eyebrow: 'Legal · Privacidade',
  title: 'Política de privacidade',
  summary:
    'Como recolhemos, usamos e protegemos os seus dados pessoais quando navega no bluecodes.dev ou trabalha connosco.',
  updated: '6 de dezembro de 2026',
  sections: [
    {
      id: 'responsable',
      title: 'Responsável pelo tratamento',
      p: [
        'Blue Codes Engineering Studio (doravante «Blue Codes», «nós») é responsável pelo tratamento dos dados pessoais que nos facilite através do bluecodes.dev, e determina a finalidade e os meios desse tratamento.',
        'Pode contactar a nossa equipa de privacidade em privacidad@bluecodes.dev para qualquer questão relativa a estes dados.',
      ],
    },
    {
      id: 'datos',
      title: 'Que dados recolhemos',
      list: [
        'Dados de contacto do formulário: nome, correio corporativo, empresa, orçamento estimado e o conteúdo da mensagem.',
        'Dados de navegação: endereço IP truncado, tipo de dispositivo e navegador, páginas visitadas e origem do tráfego.',
        'Dados da newsletter (Radar Tecnológico): apenas o seu endereço de email e a data de subscrição.',
        'Dados contratuais se se tornar cliente: faturação, assinaturas, documentação de acesso e registos de entrega.',
      ],
    },
    {
      id: 'finalidad',
      title: 'Finalidade e base jurídica',
      list: [
        'Responder ao seu pedido e preparar a reunião técnica: base jurídica do seu consentimento (art. 6.1.a RGPD), concedido ao enviar o formulário.',
        'Enviar a análise mensal do Radar Tecnológico: consentimento explícito, revogável a qualquer momento com um clique.',
        'Executar o contrato de serviços e emitir faturas: base jurídica contratual (art. 6.1.b RGPD).',
        'Segurança e análise agregada: interesse legítimo em proteger o site e perceber o uso da página, sempre com ferramentas anonimizadas.',
        'Obrigações legais de conservação fiscal e de prevenção do branqueamento de capitais: base jurídica legal (art. 6.1.c RGPD).',
      ],
    },
    {
      id: 'conservacion',
      title: 'Durante quanto tempo os conservamos',
      p: [
        'Os pedidos de contacto que não se convertem em oportunidade são eliminados aos 12 meses. Os dados da newsletter são conservados até se dar de baixa. A documentação contratual e fiscal mantém-se durante os prazos legais (4 anos em Espanha para a área mercantil e 6 para a fiscal).',
        'Decorridos estes prazos, os dados são suprimidos ou anonimizados de forma irreversível.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies e tecnologias semelhantes',
      p: [
        'Usamos cookies técnicos, necessários para que o site funcione (sessão, preferências de idioma e segurança). Não instalamos cookies publicitários nem partilhamos identificadores com terceiros.',
        'Se no futuro incorporarmos análise, será ativada após o seu consentimento prévio e poderá alterá-lo a qualquer momento a partir do aviso de cookies.',
      ],
    },
    {
      id: 'encargados',
      title: 'Subcontratados e transferências',
      list: [
        'Fornecedores de infraestrutura e de email corporativo, todos com contrato de subcontratação (art. 28 RGPD).',
        'As ferramentas que usamos estão alojadas na União Europeia; quando alguma implique transferência internacional, baseia-se em Cláusulas Contratuais Tipo e nas garantias adicionais exigidas pelo RGPD.',
        'Não vendemos nem cedemos dados pessoais a terceiros para fins comerciais.',
      ],
    },
    {
      id: 'derechos',
      title: 'Os seus direitos',
      p: [
        'Pode exercer a qualquer momento os direitos de acesso, retificação, apagamento, oposição, limitação e portabilidade, bem como retirar o consentimento concedido, escrevendo para privacidad@bluecodes.dev e indicando «Direitos RGPD» no assunto.',
      ],
      note: {
        tone: 'blue',
        text: 'Respondemos num prazo máximo de 30 dias, prorrogável para 60 em casos complexos. Se considerar que não tratámos o seu pedido corretamente, pode apresentar reclamação à Agência Espanhola de Proteção de Dados (aepd.es).',
      },
    },
    {
      id: 'seguridad',
      title: 'Segurança da informação',
      p: [
        'Aplicamos cifragem em trânsito (TLS 1.3), cifragem em repouso, controlo de acesso com duplo fator, segmentação de ambientes e cópias de segurança verificadas. Pode consultar o detalhe dos nossos controlos na página Segurança & Compliance.',
      ],
    },
    {
      id: 'cambios',
      title: 'Alterações a esta política',
      p: [
        'Atualizaremos esta política quando os nossos processos ou a regulamentação aplicável mudarem, indicando sempre a data da última revisão no cabeçalho. Se a alteração afetar substancialmente os seus direitos, notificá-lo-emos por email com antecedência razoável.',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Términos de servicio                                                */
/* ------------------------------------------------------------------ */

const TERMS_ES: LegalDoc = {
  eyebrow: 'Legal · Términos',
  title: 'Términos de servicio',
  summary:
    'Reglas de uso del sitio y condiciones bajo las que contratamos y entregamos proyectos de ingeniería.',
  updated: '6 de diciembre de 2026',
  sections: [
    {
      id: 'objeto',
      title: 'Objeto',
      p: [
        'Estas condiciones regulan el acceso y uso de bluecodes.dev (el «Sitio») y los términos bajo los que prestamos nuestros servicios de ingeniería de software, diseño y arquitectura cloud. El acceso al Sitio implica la aceptación de estas condiciones; si no estás de acuerdo, te pedimos que no lo uses.',
      ],
    },
    {
      id: 'servicios',
      title: 'Alcance de los servicios',
      p: [
        'Cada proyecto se formaliza mediante una propuesta o un contrato de servicios que especifica alcance, entregables, calendario y equipo asignado. En ausencia de contrato específico, ninguna información publicada en el Sitio constituye una oferta vinculante.',
      ],
      list: [
        'Consultoría y diseño de producto (investigación, prototipos, sistemas de diseño).',
        'Ingeniería de software: aplicaciones web, backends, integraciones y plataformas SaaS.',
        'Arquitectura cloud y DevOps: infraestructura como código, observabilidad y ciclos de despliegue.',
        'Auditorías de rendimiento, seguridad y escalabilidad con informe accionable.',
      ],
    },
    {
      id: 'colaboracion',
      title: 'Colaboración y dependencias del cliente',
      p: [
        'El éxito del proyecto depende de información oportuna, acceso a entornos y decisiones a tiempo por parte del cliente. Los retrasos en estas dependencias pueden afectar al calendario y al coste, que se ajustarán de mutuo acuerdo y de forma documentada antes de ejecutarse.',
      ],
    },
    {
      id: 'propiedad',
      title: 'Propiedad intelectual',
      p: [
        'Una vez abonada la totalidad de los hitos, el cliente adquiere los derechos de explotación del código fuente, el diseño y la documentación entregados en exclusiva para el uso previsto en la propuesta.',
        'Las librerías, utilidades y componentes preexistentes de Blue Codes, así cualquiera que desarrollemos de forma reutilizable, se ceden bajo licencia perpetua, no exclusiva y libre de regalías para su uso dentro del proyecto. Blue Codes se reserva el derecho de mostrar el proyecto en su portafolio salvo acuerdo de confidencialidad en contrario.',
      ],
    },
    {
      id: 'confidencialidad',
      title: 'Confidencialidad',
      p: [
        'Ambas partes se comprometen a tratar como confidencial toda información marcada como tal o razonablemente considerada sensible. Firmamos acuerdos de no divulgación (NDA) antes de la primera sesión técnica cuando el proyecto lo requiera; la confidencialidad sobrevive a la finalización de la relación por 3 años.',
      ],
    },
    {
      id: 'precios',
      title: 'Precios, pagos y facturación',
      list: [
        'Los precios y divisas indicados en tarifas son orientativos; la oferta formal prevalece sobre cualquier cifra publicada.',
        'Facturación por hitos: 30 % a la firma, 40 % en el hito intermedio y 30 % a la entrega. En retainer mensual, el cargo se emite por adelantado el día 1 de cada mes.',
        'Pagos a 15 días desde la fecha de factura. El impago de 30 días faculta a Blue Codes a pausar el trabajo tras aviso escrito.',
        'Los precios no incluyen impuestos indirectos aplicables, que se repercutirán según la normativa vigente.',
      ],
    },
    {
      id: 'cambios',
      title: 'Cambios de alcance',
      p: [
        'Cualquier petición fuera del alcance acordado se valora con un coste y un calendario estimados antes de ejecutarse. Aprobación expresa del cliente por escrito y sin aprobación no se inicia el trabajo adicional.',
      ],
    },
    {
      id: 'garantias',
      title: 'Garantías y disponibilidad',
      p: [
        'Garantizamos que los entregables se ajustan a las especificaciones acordadas y que corregiremos sin coste cualquier defecto reproducible reportado dentro de los 30 días siguientes a la entrega.',
        'No garantizamos resultados comerciales, posicionamiento ni disponibilidad ininterrumpida de servicios de terceros (nube, DNS, APIs externas), cuyo funcionamiento escapa a nuestro control.',
      ],
    },
    {
      id: 'responsabilidad',
      title: 'Limitación de responsabilidad',
      p: [
        'En la máxima medida permitida por la ley, la responsabilidad total acumulada de Blue Codes se limita al importe efectivamente pagado por el cliente en los 12 meses anteriores al hecho que la origine. Ninguna parte responderá por daños indirectos, lucro cesante o pérdida de datos derivados de un uso no autorizado o de la interrupción del servicio.',
        'Esta limitación no aplica en casos de dolo o negligencia grave, ni cuando la ley prohíbe dicha limitación.',
      ],
    },
    {
      id: 'terminacion',
      title: 'Terminación',
      p: [
        'Cualquiera de las partes puede dar por terminado el contrato con 15 días de preaviso por escrito. En caso de terminación, el cliente abona el trabajo realizado hasta la fecha y Blue Codes entrega los avances pendientes en un estado funcional documentado.',
      ],
    },
    {
      id: 'ley',
      title: 'Ley aplicable y jurisdicción',
      p: [
        'Estas condiciones se rigen por la legislación española. Cualquier controversia se someterá a los juzgados y tribunales de la ciudad donde Blue Codes tenga su domicilio principal, salvo que la normativa de consumidores establezca un fuero imperativo distinto.',
      ],
    },
  ],
};

const TERMS_EN: LegalDoc = {
  eyebrow: 'Legal · Terms',
  title: 'Terms of Service',
  summary:
    'Rules for using the site and the terms under which we contract and deliver engineering projects.',
  updated: 'December 6, 2026',
  sections: [
    {
      id: 'objeto',
      title: 'Purpose',
      p: [
        'These conditions govern access to and use of bluecodes.dev (the “Site”) and the terms under which we provide our software engineering, design and cloud architecture services. Accessing the Site implies acceptance of these conditions; if you do not agree, please do not use it.',
      ],
    },
    {
      id: 'servicios',
      title: 'Scope of services',
      p: [
        'Each project is formalised through a proposal or a services contract specifying scope, deliverables, timeline and assigned team. In the absence of a specific contract, no information published on the Site constitutes a binding offer.',
      ],
      list: [
        'Consulting and product design (research, prototypes, design systems).',
        'Software engineering: web applications, backends, integrations and SaaS platforms.',
        'Cloud architecture and DevOps: infrastructure as code, observability and deployment cycles.',
        'Performance, security and scalability audits with an actionable report.',
      ],
    },
    {
      id: 'colaboracion',
      title: 'Client collaboration and dependencies',
      p: [
        'Project success depends on timely information, access to environments and on-time decisions from the client. Delays in these dependencies may affect the timeline and cost, which will be adjusted by mutual agreement and in writing before being executed.',
      ],
    },
    {
      id: 'propiedad',
      title: 'Intellectual property',
      p: [
        'Once all milestones have been paid, the client acquires exclusive exploitation rights to the source code, design and documentation delivered, for the use intended in the proposal.',
        'Blue Codes’ pre-existing libraries, utilities and components, as well as anything we develop in a reusable way, are licensed under a perpetual, non-exclusive, royalty-free licence for use within the project. Blue Codes reserves the right to feature the project in its portfolio unless a confidentiality agreement states otherwise.',
      ],
    },
    {
      id: 'confidencialidad',
      title: 'Confidentiality',
      p: [
        'Both parties agree to treat as confidential any information marked as such or reasonably deemed sensitive. We sign non-disclosure agreements (NDAs) before the first technical session when the project requires it; confidentiality survives the end of the relationship for 3 years.',
      ],
    },
    {
      id: 'precios',
      title: 'Pricing, payments and invoicing',
      list: [
        'Prices and currencies shown in the pricing table are indicative; the formal quote prevails over any published figure.',
        'Milestone invoicing: 30% on signature, 40% at the intermediate milestone and 30% on delivery. On a monthly retainer, the charge is issued in advance on the 1st of each month.',
        'Payments due 15 days from the invoice date. Non-payment after 30 days entitles Blue Codes to pause the work following written notice.',
        'Prices do not include applicable indirect taxes, which will be charged according to the legislation in force.',
      ],
    },
    {
      id: 'cambios',
      title: 'Scope changes',
      p: [
        'Any request outside the agreed scope is quoted with an estimated cost and timeline before execution. Express written approval from the client, and no additional work starts without approval.',
      ],
    },
    {
      id: 'garantias',
      title: 'Warranties and availability',
      p: [
        'We warrant that deliverables meet the agreed specifications and that we will fix at no cost any reproducible defect reported within 30 days of delivery.',
        'We do not warrant commercial results, search rankings or uninterrupted availability of third-party services (cloud, DNS, external APIs), whose operation is beyond our control.',
      ],
    },
    {
      id: 'responsabilidad',
      title: 'Limitation of liability',
      p: [
        'To the maximum extent permitted by law, Blue Codes’ total aggregated liability is limited to the amount actually paid by the client in the 12 months preceding the event giving rise to it. Neither party shall be liable for indirect damages, lost profits or data loss arising from unauthorised use or interruption of the service.',
        'This limitation does not apply in cases of wilful misconduct or gross negligence, nor where the law prohibits such limitation.',
      ],
    },
    {
      id: 'terminacion',
      title: 'Termination',
      p: [
        'Either party may terminate the contract with 15 days’ prior written notice. Upon termination, the client pays for the work performed to date and Blue Codes delivers the pending progress in a documented functional state.',
      ],
    },
    {
      id: 'ley',
      title: 'Governing law and jurisdiction',
      p: [
        'These conditions are governed by Spanish law. Any dispute shall be submitted to the courts of the city where Blue Codes has its principal place of business, unless consumer legislation provides a different mandatory jurisdiction.',
      ],
    },
  ],
};

const TERMS_PT: LegalDoc = {
  eyebrow: 'Legal · Termos',
  title: 'Termos de serviço',
  summary:
    'Regras de utilização do site e condições sob as quais contratamos e entregamos projetos de engenharia.',
  updated: '6 de dezembro de 2026',
  sections: [
    {
      id: 'objeto',
      title: 'Objeto',
      p: [
        'Estas condições regulam o acesso e a utilização do bluecodes.dev (o «Site») e os termos sob os quais prestamos os nossos serviços de engenharia de software, design e arquitetura cloud. O acesso ao Site implica a aceitação destas condições; se não concordar, pedimos que o não utilize.',
      ],
    },
    {
      id: 'servicios',
      title: 'Âmbito dos serviços',
      p: [
        'Cada projeto é formalizado através de uma proposta ou de um contrato de serviços que especifica âmbito, entregas, calendário e equipa atribuída. Na ausência de contrato específico, nenhuma informação publicada no Site constitui uma oferta vinculativa.',
      ],
      list: [
        'Consultoria e design de produto (investigação, protótipos, sistemas de design).',
        'Engenharia de software: aplicações web, backends, integrações e plataformas SaaS.',
        'Arquitetura cloud e DevOps: infraestrutura como código, observabilidade e ciclos de implantação.',
        'Auditorias de desempenho, segurança e escalabilidade com relatório acionável.',
      ],
    },
    {
      id: 'colaboracion',
      title: 'Colaboração e dependências do cliente',
      p: [
        'O sucesso do projeto depende de informação oportuna, acesso a ambientes e decisões atempadas por parte do cliente. Os atrasos nestas dependências podem afetar o calendário e o custo, que serão ajustados de mútuo acordo e de forma documentada antes de serem executados.',
      ],
    },
    {
      id: 'propiedad',
      title: 'Propriedade intelectual',
      p: [
        'Após o pagamento integral dos marcos, o cliente adquire os direitos de exploração do código-fonte, do design e da documentação entregues em exclusiva para a utilização prevista na proposta.',
        'As bibliotecas, utilidades e componentes pré-existentes da Blue Codes, bem como tudo o que desenvolvamos de forma reutilizável, são cedidos sob licença perpétua, não exclusiva e royalty-free para uso dentro do projeto. A Blue Codes reserva-se o direito de mostrar o projeto no seu portefólio, salvo acordo de confidencialidade em contrário.',
      ],
    },
    {
      id: 'confidencialidad',
      title: 'Confidencialidade',
      p: [
        'Ambas as partes comprometem-se a tratar como confidencial toda a informação marcada como tal ou razoavelmente considerada sensível. Assinamos acordos de não divulgação (NDA) antes da primeira sessão técnica quando o projeto o exigir; a confidencialidade sobrevive à conclusão da relação por 3 anos.',
      ],
    },
    {
      id: 'precios',
      title: 'Preços, pagamentos e faturação',
      list: [
        'Os preços e moedas indicados na tabela de preços são orientativos; a proposta formal prevalece sobre qualquer cifra publicada.',
        'Faturação por marcos: 30 % à assinatura, 40 % no marco intermédio e 30 % na entrega. Em retainer mensal, a cobrança é emitida por adiantado no dia 1 de cada mês.',
        'Pagamentos a 15 dias da data da fatura. O não pagamento a 30 dias faculta à Blue Codes pausar o trabalho após aviso escrito.',
        'Os preços não incluem os impostos indiretos aplicáveis, que serão faturados segundo a regulamentação em vigor.',
      ],
    },
    {
      id: 'cambios',
      title: 'Alterações de âmbito',
      p: [
        'Qualquer pedido fora do âmbito acordado é orçamentado com custo e calendário estimados antes de ser executado. Aprovação expressa do cliente por escrito e sem aprovação não é iniciado o trabalho adicional.',
      ],
    },
    {
      id: 'garantias',
      title: 'Garantias e disponibilidade',
      p: [
        'Garantimos que as entregas cumprem as especificações acordadas e que corrigiremos sem custo qualquer defeito reproduzível reportado dentro dos 30 dias seguintes à entrega.',
        'Não garantimos resultados comerciais, posicionamento nem disponibilidade ininterrupta de serviços de terceiros (nuvem, DNS, APIs externas), cujo funcionamento escapa ao nosso controlo.',
      ],
    },
    {
      id: 'responsabilidad',
      title: 'Limitação de responsabilidade',
      p: [
        'Na máxima medida permitida por lei, a responsabilidade total acumulada da Blue Codes limita-se ao montante efetivamente pago pelo cliente nos 12 meses anteriores ao fato que a origine. Nenhuma parte responderá por danos indiretos, lucros cessantes ou perda de dados derivados de uso não autorizado ou da interrupção do serviço.',
        'Esta limitação não se aplica em casos de dolo ou negligência grave, nem quando a lei proíbe essa limitação.',
      ],
    },
    {
      id: 'terminacion',
      title: 'Cessação',
      p: [
        'Qualquer das partes pode denunciar o contrato com 15 dias de aviso prévio por escrito. Em caso de cessação, o cliente paga o trabalho realizado até à data e a Blue Codes entrega os avanços pendentes num estado funcional documentado.',
      ],
    },
    {
      id: 'ley',
      title: 'Lei aplicável e jurisdição',
      p: [
        'Estas condições regem-se pela legislação espanhola. Qualquer controvérsia será submetida aos tribunais da cidade onde a Blue Codes tenha a sua sede principal, salvo quando a regulamentação de consumidores estabeleça uma foro imperativo diferente.',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Seguridad & Compliance                                              */
/* ------------------------------------------------------------------ */

const SECURITY_ES: LegalDoc = {
  eyebrow: 'Trust · Cumplimiento',
  title: 'Seguridad & Compliance',
  summary:
    'Los controles técnicos y organizativos con los que protegemos tus datos, tu código y la continuidad de tu negocio.',
  updated: '6 de diciembre de 2026',
  sections: [
    {
      id: 'compromiso',
      title: 'Nuestro compromiso',
      p: [
        'Construimos software de misión crítica, así que la seguridad no es una capa posterior: forma parte del diseño desde el primer diagrama de arquitectura. Este documento describe los controles que aplicamos en nuestros proyectos y en la operación de bluecodes.dev.',
      ],
    },
    {
      id: 'tecnicos',
      title: 'Controles técnicos',
      list: [
        'Cifrado en tránsito con TLS 1.3 y HSTS; cifrado en reposo con AES-256 en bases de datos, almacenes y copias de seguridad.',
        'Gestión de secretos en un gestor dedicado: ninguna credencial vive en el código ni en los repositorios, con rotación periódica y acceso auditado.',
        'Autenticación con SSO y segundo factor obligatorio para todos los entornos, incluido el acceso de proveedores.',
        'Segmentación por entornos (desarrollo, staging y producción) con políticas de red de mínimo privilegio y sin rutas directas a producción desde el exterior.',
        'Dependencias vigiladas con análisis de vulnerabilidades en cada integración; los hallazgos de severidad alta se corrigen antes de desplegar.',
        'Registros de auditoría centralizados e inmutables con retención mínima de 12 meses y alertas ante accesos anómalos.',
      ],
    },
    {
      id: 'ciclo-vida',
      title: 'Seguridad en el ciclo de vida',
      list: [
        'Revisión obligatoria de código por al menos un segundo ingeniero antes de cualquier fusión a rama principal.',
        'Pruebas automatizadas de seguridad (SAST y dependencias vulnerables) ejecutadas en el pipeline de integración continua.',
        'Pruebas de penetración anuales realizadas por un proveedor externo en plataformas críticas, con plan de remediación con fechas.',
        'Threat modeling en cada componente nuevo que toque datos sensibles o dinero.',
        'SBOM (lista de materiales de software) generado en cada release para trazabilidad total.',
      ],
    },
    {
      id: 'continuidad',
      title: 'Continuidad y respaldos',
      list: [
        'Copias de seguridad automáticas y cifradas con verificación de restauración trimestral (no basta con copiar: probamos que funciona).',
        'Objetivo de recuperación (RPO) de 24 horas y objetivo de tiempo de recuperación (RTO) de 4 horas en infraestructura crítica.',
        'Infraestructura descrita como código: cualquier entorno se reconstruye de cero sin dependencia de una máquina concreta.',
        'Objetivo de disponibilidad del 99.9 % en los servicios que operamos, con monitorización 24/7 y guardia de incidentes.',
      ],
    },
    {
      id: 'cumplimiento',
      title: 'Cumplimiento normativo',
      list: [
        'RGPD y LOPDGDD: tratamiento de datos conforme a la política de privacidad, con evaluaciones de impacto cuando el riesgo lo exige.',
        'Nuestros controles están alineados con el marco ISO/IEC 27001 y con los criterios SOC 2 Type II; la documentación de nuestro programa está disponible para clientes bajo acuerdo de confidencialidad.',
        'Proveedores con contrato de encargado de tratamiento, cláusulas contractuales tipo y revisiones de seguridad periódicas.',
        'Facturación y pagos procesados por pasarelas certificadas PCI DSS: nunca almacenamos datos completos de tarjetas.',
      ],
    },
    {
      id: 'incidentes',
      title: 'Gestión de incidentes',
      p: [
        'Mantenemos un plan de respuesta a incidentes con roles definidos, canal de escalado y comunicación a clientes afectados sin dilación indebida y, en todo caso, dentro de los plazos exigidos por la normativa (72 h para brechas de datos personales).',
        'Cada incidente termina con un análisis de causa raíz y acciones preventivas compartidas con los clientes implicados.',
      ],
    },
    {
      id: 'divulgacion',
      title: 'Divulgación responsable',
      p: [
        'Si detectas una vulnerabilidad en bluecodes.dev o en uno de nuestros productos, no la explotes: avísanos y te responderemos en un plazo máximo de 5 días laborables.',
      ],
      note: {
        tone: 'dark',
        title: 'Contacto de seguridad',
        code: 'security@bluecodes.dev · asunto: [VULN] descripción resumida',
        text: 'Aceptamos informes de buena fe, no penalizamos la divulgación coordinada y, cuando corresponde, reconocemos tu hallazgo en nuestros agradecimientos.',
      },
    },
    {
      id: 'auditorias',
      title: 'Informes y auditorías',
      p: [
        'Los clientes pueden solicitar nuestro informe anual de seguridad, la matriz de controles y evidencias de cumplimiento. Para cuestionarios de seguridad, respuestas a terceros o requisitos de un auditor externo, nuestro equipo responde en menos de 2 días laborables.',
      ],
    },
  ],
};

const SECURITY_EN: LegalDoc = {
  eyebrow: 'Trust · Compliance',
  title: 'Security & Compliance',
  summary:
    'The technical and organisational controls with which we protect your data, your code and the continuity of your business.',
  updated: 'December 6, 2026',
  sections: [
    {
      id: 'compromiso',
      title: 'Our commitment',
      p: [
        'We build mission-critical software, so security is not an afterthought: it is part of the design from the very first architecture diagram. This document describes the controls we apply to our projects and to the operation of bluecodes.dev.',
      ],
    },
    {
      id: 'tecnicos',
      title: 'Technical controls',
      list: [
        'Encryption in transit with TLS 1.3 and HSTS; encryption at rest with AES-256 on databases, storage and backups.',
        'Secrets management in a dedicated vault: no credential lives in the code or in repositories, with periodic rotation and audited access.',
        'Authentication with SSO and mandatory second factor for all environments, including vendor access.',
        'Environment segmentation (development, staging and production) with least-privilege network policies and no direct routes to production from outside.',
        'Dependencies monitored with vulnerability analysis on every integration; high-severity findings are fixed before deploying.',
        'Centralised, immutable audit logs with a minimum retention of 12 months and alerts on anomalous access.',
      ],
    },
    {
      id: 'ciclo-vida',
      title: 'Security in the lifecycle',
      list: [
        'Mandatory code review by at least a second engineer before any merge to the main branch.',
        'Automated security tests (SAST and vulnerable dependencies) run in the continuous integration pipeline.',
        'Annual penetration tests carried out by an external provider on critical platforms, with a dated remediation plan.',
        'Threat modelling on every new component that touches sensitive data or money.',
        'SBOM (software bill of materials) generated on every release for full traceability.',
      ],
    },
    {
      id: 'continuidad',
      title: 'Continuity and backups',
      list: [
        'Automatic, encrypted backups with quarterly restore verification (copying is not enough: we test that it works).',
        'Recovery point objective (RPO) of 24 hours and recovery time objective (RTO) of 4 hours on critical infrastructure.',
        'Infrastructure described as code: any environment is rebuilt from scratch with no dependency on a specific machine.',
        '99.9% availability target on the services we operate, with 24/7 monitoring and on-call incident response.',
      ],
    },
    {
      id: 'cumplimiento',
      title: 'Regulatory compliance',
      list: [
        'GDPR and the Spanish LOPDGDD: data processing in line with the privacy policy, with impact assessments when the risk requires it.',
        'Our controls are aligned with the ISO/IEC 27001 framework and SOC 2 Type II criteria; the documentation of our programme is available to clients under a confidentiality agreement.',
        'Vendors under a data processing agreement, standard contractual clauses and periodic security reviews.',
        'Invoicing and payments processed by PCI DSS certified gateways: we never store full card data.',
      ],
    },
    {
      id: 'incidentes',
      title: 'Incident management',
      p: [
        'We maintain an incident response plan with defined roles, an escalation channel and communication to affected clients without undue delay and, in any case, within the deadlines required by the regulations (72 h for personal data breaches).',
        'Every incident ends with a root cause analysis and preventive actions shared with the clients involved.',
      ],
    },
    {
      id: 'divulgacion',
      title: 'Responsible disclosure',
      p: [
        'If you find a vulnerability in bluecodes.dev or in one of our products, do not exploit it: let us know and we will reply within a maximum of 5 business days.',
      ],
      note: {
        tone: 'dark',
        title: 'Security contact',
        code: 'security@bluecodes.dev · subject: [VULN] brief description',
        text: 'We accept good-faith reports, we do not penalise coordinated disclosure and, where appropriate, we credit your finding in our acknowledgements.',
      },
    },
    {
      id: 'auditorias',
      title: 'Reports and audits',
      p: [
        'Clients can request our annual security report, the control matrix and compliance evidence. For security questionnaires, third-party responses or external auditor requirements, our team replies within 2 business days.',
      ],
    },
  ],
};

const SECURITY_PT: LegalDoc = {
  eyebrow: 'Trust · Conformidade',
  title: 'Segurança & Conformidade',
  summary:
    'Os controlos técnicos e organizacionais com que protegemos os seus dados, o seu código e a continuidade do seu negócio.',
  updated: '6 de dezembro de 2026',
  sections: [
    {
      id: 'compromiso',
      title: 'O nosso compromisso',
      p: [
        'Construímos software de missão crítica, pelo que a segurança não é uma camada posterior: faz parte do design desde o primeiro diagrama de arquitetura. Este documento descreve os controlos que aplicamos nos nossos projetos e na operação do bluecodes.dev.',
      ],
    },
    {
      id: 'tecnicos',
      title: 'Controlos técnicos',
      list: [
        'Cifragem em trânsito com TLS 1.3 e HSTS; cifragem em repouso com AES-256 em bases de dados, armazenamentos e cópias de segurança.',
        'Gestão de segredos num gestor dedicado: nenhuma credencial vive no código nem nos repositórios, com rotação periódica e acesso auditado.',
        'Autenticação com SSO e segundo fator obrigatório para todos os ambientes, incluindo o acesso de fornecedores.',
        'Segmentação por ambientes (desenvolvimento, staging e produção) com políticas de rede de mínimo privilégio e sem rotas diretas para produção a partir do exterior.',
        'Dependências vigiladas com análise de vulnerabilidades em cada integração; as descobertas de severidade alta são corrigidas antes de implementar.',
        'Registos de auditoria centralizados e imutáveis com retenção mínima de 12 meses e alertas para acessos anómalos.',
      ],
    },
    {
      id: 'ciclo-vida',
      title: 'Segurança no ciclo de vida',
      list: [
        'Revisão obrigatória de código por pelo menos um segundo engenheiro antes de qualquer fusão para a rama principal.',
        'Testes automatizados de segurança (SAST e dependências vulneráveis) executados na pipeline de integração contínua.',
        'Testes de penetração anuais realizados por um fornecedor externo em plataformas críticas, com plano de remediação com datas.',
        'Modelação de ameaças em cada componente novo que toque dados sensíveis ou dinheiro.',
        'SBOM (lista de materiais de software) gerado em cada release para total rastreabilidade.',
      ],
    },
    {
      id: 'continuidad',
      title: 'Continuidade e cópias de segurança',
      list: [
        'Cópias de segurança automáticas e cifradas com verificação de restauração trimestral (não basta copiar: testamos que funciona).',
        'Objetivo de recuperação (RPO) de 24 horas e objetivo de tempo de recuperação (RTO) de 4 horas na infraestrutura crítica.',
        'Infraestrutura descrita como código: qualquer ambiente é reconstruído de raiz sem dependência de uma máquina concreta.',
        'Objetivo de disponibilidade de 99.9 % nos serviços que operamos, com monitorização 24/7 e permanência de incidentes.',
      ],
    },
    {
      id: 'cumplimiento',
      title: 'Conformidade regulamentar',
      list: [
        'RGPD e LOPDGDD: tratamento de dados conforme a política de privacidade, com avaliações de impacto quando o risco o exige.',
        'Os nossos controlos estão alinhados com o quadro ISO/IEC 27001 e com os critérios SOC 2 Type II; a documentação do nosso programa está disponível para clientes sob acordo de confidencialidade.',
        'Fornecedores com contrato de subcontratação, cláusulas contratuais tipo e revisões de segurança periódicas.',
        'Faturação e pagamentos processados por passarelas certificadas PCI DSS: nunca armazenamos dados completos de cartões.',
      ],
    },
    {
      id: 'incidentes',
      title: 'Gestão de incidentes',
      p: [
        'Mantemos um plano de resposta a incidentes com funções definidas, canal de escalonamento e comunicação aos clientes afetados sem dilação indevida e, em todo o caso, dentro dos prazos exigidos pela regulamentação (72 h para violações de dados pessoais).',
        'Cada incidente termina com uma análise de causa raiz e ações preventivas partilhadas com os clientes implicados.',
      ],
    },
    {
      id: 'divulgacion',
      title: 'Divulgação responsável',
      p: [
        'Se detetar uma vulnerabilidade no bluecodes.dev ou num dos nossos produtos, não a explore: avise-nos e responderemos num prazo máximo de 5 dias úteis.',
      ],
      note: {
        tone: 'dark',
        title: 'Contacto de segurança',
        code: 'security@bluecodes.dev · assunto: [VULN] descrição resumida',
        text: 'Aceitamos relatórios de boa-fé, não penalizamos a divulgação coordenada e, quando aplicável, reconhecemos a sua descoberta nos nossos agradecimentos.',
      },
    },
    {
      id: 'auditorias',
      title: 'Relatórios e auditorias',
      p: [
        'Os clientes podem solicitar o nosso relatório anual de segurança, a matriz de controlos e evidências de conformidade. Para questionários de segurança, respostas a terceiros ou requisitos de um auditor externo, a nossa equipa responde em menos de 2 dias úteis.',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Documentos indexados por idioma                                     */
/* ------------------------------------------------------------------ */

export const PRIVACY: Record<Lang, LegalDoc> = {
  es: PRIVACY_ES,
  en: PRIVACY_EN,
  pt: PRIVACY_PT,
};

export const TERMS: Record<Lang, LegalDoc> = {
  es: TERMS_ES,
  en: TERMS_EN,
  pt: TERMS_PT,
};

export const SECURITY: Record<Lang, LegalDoc> = {
  es: SECURITY_ES,
  en: SECURITY_EN,
  pt: SECURITY_PT,
};
