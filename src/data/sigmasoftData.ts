export interface NavItem {
  label: string;
  path: string;
  children?: { label: string; path: string; description?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Our Journey', path: '/our-journey' },
  {
    label: 'Track Record',
    path: '/track-record',
    children: [
      { label: 'SigmaSoft in Numbers', path: '/track-record', description: 'Key delivery & retention metrics' },
      { label: 'Healthcare R&D Center', path: '/case-studies/healthcare-rnd', description: 'BOT model, 96% retention' },
      { label: 'Fintech Payment Platform', path: '/case-studies/fintech', description: '24-month BOT, 92% technical retention' },
      { label: 'Mobility & Logistics Platform', path: '/case-studies/mobility-platform', description: 'Greenfield build & IP handover' },
      { label: 'AI Driver Onboarding', path: '/case-studies/ai-driver-onboarding', description: 'LLM onboarding & validation agent' },
    ],
  },
  {
    label: 'What We Do',
    path: '/what-we-do',
    children: [
      { label: 'Practice Areas Overview', path: '/what-we-do', description: 'Three core practice areas' },
      { label: 'Digital, Cloud & AI', path: '/what-we-do/digital-cloud-ai', description: 'Engineering, cloud, data & generative AI' },
      { label: 'E-Invoice, Compliance & ERP', path: '/what-we-do/e-invoice-compliance-erp', description: 'Avalara implementation & ERP integration' },
      { label: 'Consulting, GCC & Offshore', path: '/what-we-do/consulting-gcc-offshore', description: 'Advisory, BOT, managed services & security' },
    ],
  },
  {
    label: 'GCC Solutions',
    path: '/gcc-solutions',
    children: [
      { label: 'GCC-as-a-Service Overview', path: '/gcc-solutions', description: 'Flagship India GCC delivery' },
      { label: 'Strategy & Advisory', path: '/gcc-solutions/strategy-advisory', description: 'Feasibility, business case & operating model' },
      { label: 'Setup & Infrastructure', path: '/gcc-solutions/setup-infrastructure', description: 'Workspace, IT, network & compliance' },
      { label: 'Operations & Talent', path: '/gcc-solutions/operations-talent', description: 'Hiring, leadership & governance' },
      { label: 'Scaling & CoEs', path: '/gcc-solutions/scaling-coes', description: 'Engineering, AI, cloud & analytics CoEs' },
      { label: 'Transition & Transfer', path: '/gcc-solutions/transition-transfer', description: 'Workforce, governance & IP handover' },
    ],
  },
  { label: 'Our Capabilities', path: '/capabilities' },
  { label: 'Industries', path: '/industries' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Our Partners', path: '/partners' },
  { label: 'Why SigmaSoft', path: '/why-sigmasoft' },
  { label: 'Contact', path: '/contact' },
];

export const COMPANY_METRICS = [
  {
    value: '11 years',
    shortValue: '11',
    unit: 'Years',
    description: 'In enterprise technology consulting, since 2015.',
  },
  {
    value: '20+',
    shortValue: '20+',
    unit: 'Clients',
    description: 'Enterprise clients, including Fortune 500 companies.',
  },
  {
    value: '8',
    shortValue: '8',
    unit: 'Industries',
    description: 'Industries served, from healthcare to the public sector.',
  },
  {
    value: '96%',
    shortValue: '96%',
    unit: 'Retention',
    description: 'Team retention at a healthcare R&D center built under BOT.',
  },
  {
    value: '92%',
    shortValue: '92%',
    unit: 'Technical Retention',
    description: 'Technical team retention on a fintech BOT program.',
  },
  {
    value: '24 months',
    shortValue: '24',
    unit: 'Months',
    description: 'From setup to handover on two BOT programs.',
  },
];

export const JOURNEY_MILESTONES = [
  {
    id: '2015',
    period: '2015',
    title: 'Founded',
    summary: 'Technology consulting firm started in the US, serving enterprise IT teams.',
    details: [
      'Established in 2015 in the United States as a technology consulting and engineering firm.',
      'Focused on serving enterprise IT teams across core business systems and data initiatives.',
    ],
    tags: ['US Founding', 'Enterprise IT'],
  },
  {
    id: 'enterprise-programs',
    period: '2016–2025',
    title: 'Enterprise Programs',
    summary: 'Oracle, Microsoft, Salesforce and BI work for healthcare, finance and telecom clients.',
    details: [
      'Delivered Oracle, Microsoft, Salesforce and business intelligence programs.',
      'Supported enterprise clients across healthcare, financial services, retail, telecom and the public sector.',
    ],
    tags: ['Oracle', 'Microsoft', 'Salesforce', 'BI'],
  },
  {
    id: 'first-gcc',
    period: '2016–2025',
    title: 'First GCC Build',
    summary: 'India R&D center for a global healthcare wearables company, under a BOT model.',
    details: [
      'Built an India R&D center for a global healthcare wearables company under a Build-Operate-Transfer (BOT) model.',
      'Achieved over 96% team retention across cross-functional architects, developers, DevOps and agile leaders.',
    ],
    tags: ['Healthcare', 'BOT Model', '96% Retention'],
  },
  {
    id: 'fintech-bot',
    period: '2016–2025',
    title: 'Fintech BOT',
    summary: 'Payment platform team built, run and transferred to the client over 24 months.',
    details: [
      'Built, operated and transferred a secure payment gateway engineering organization in India over 24 months.',
      'Achieved 92% technical team retention and 100% leadership and operations retention at handover.',
    ],
    tags: ['Fintech', '24-Month BOT', '92% Retention'],
  },
  {
    id: 'mobility-platform',
    period: '2016–2025',
    title: 'Mobility Platform',
    summary: 'Ride and logistics platform engineered from scratch, launched and handed over.',
    details: [
      'Engineered a greenfield ride and logistics platform from scratch through production launch.',
      'Transferred teams, assets, software and full IP to the client with continued rollout partnership.',
    ],
    tags: ['Product Engineering', 'Full IP Transfer'],
  },
  {
    id: '2026',
    period: '2026',
    title: 'India Delivery and Partnerships',
    summary: 'Global Development and Capability Center opened in Madhapur, Hyderabad.',
    details: [
      'Opened SigmaSoft’s Global Development and Capability Center in Madhapur, Hyderabad.',
      'Established strategic partnerships with Avalara, Zenious and Endurance Security.',
    ],
    tags: ['Hyderabad GCC', 'Avalara', 'Zenious', 'Endurance Security'],
  },
];

export interface CaseStudyData {
  slug: string;
  route: string;
  number: string;
  category: string;
  shortTitle: string;
  title: string;
  summary: string;
  highlightMetric: string;
  challenge: string;
  columns: {
    heading: string;
    items: string[];
  }[];
}

export const CASE_STUDIES: CaseStudyData[] = [
  {
    slug: 'healthcare-rnd',
    route: '/case-studies/healthcare-rnd',
    number: '01',
    category: 'HEALTHCARE',
    shortTitle: 'Healthcare R&D Center',
    title: 'Building a Global Healthcare R&D Center',
    summary: 'Global wearables company. India R&D center built under BOT, with 96% team retention.',
    highlightMetric: '96% Team Retention',
    challenge:
      'A global healthcare wearables company needed an India R&D center with captive-like ownership, operational control and a structured transition path.',
    columns: [
      {
        heading: 'Engagement Model',
        items: [
          'Build-Operate-Transfer (BOT) for long-term teams and infrastructure',
          'Managed FP/T&M delivery for short-term projects',
          '24-month transition and change-control plan',
        ],
      },
      {
        heading: 'Execution',
        items: [
          'Client-aligned governance, SLAs and SOPs',
          'Secure, scalable workplace and technology operations',
          'Hiring, onboarding and skills development',
          'Enterprise, mobile, cloud, DevOps and data engineering',
        ],
      },
      {
        heading: 'Value Delivered',
        items: [
          'R&D team formed with over 96% retention',
          'Cross-functional architects, developers, DevOps and agile leaders',
          'Autonomous operating culture and clear IP ownership framework',
        ],
      },
    ],
  },
  {
    slug: 'fintech',
    route: '/case-studies/fintech',
    number: '02',
    category: 'FINTECH',
    shortTitle: 'Fintech Payment Platform',
    title: 'Launching a Scalable Payment Platform',
    summary: 'Payment gateway in India, built, run and transferred in 24 months. 92% technical retention.',
    highlightMetric: '92% Technical Retention',
    challenge:
      'A financial services company needed a secure payment gateway in India, with local regulatory compliance, infrastructure and engineering teams.',
    columns: [
      {
        heading: 'Build | Months 1–6',
        items: [
          'Set up offices, IT infrastructure and network security',
          'Hire Java, Spring Boot, React, cloud and DevSecOps teams',
          'Establish agile delivery metrics and knowledge transfer',
        ],
      },
      {
        heading: 'Operate | Months 7–21',
        items: [
          'Ramp up engineering, product and support teams',
          'Manage operations, training and optimization',
          'Implement PCI-DSS-aligned controls',
          'Adopt Scrum, Kanban and value-stream mapping',
        ],
      },
      {
        heading: 'Transfer | Months 21–24',
        items: [
          'Gradual handover to parent organization',
          '92% technical team retention; 100% leadership and operations retention',
          'Scalable cloud architecture, HRMS/CRM and ongoing support',
        ],
      },
    ],
  },
  {
    slug: 'mobility-platform',
    route: '/case-studies/mobility-platform',
    number: '03',
    category: 'PRODUCT',
    shortTitle: 'Mobility Platform',
    title: 'Engineering a Mobility & Logistics Platform',
    summary: 'Ride and logistics platform built from scratch, launched, and handed over with full IP.',
    highlightMetric: 'Full IP Handover',
    challenge:
      'Build a greenfield ride and logistics platform, establish product and business operations, secure approvals and transfer ownership to the client.',
    columns: [
      {
        heading: 'Product Engineering',
        items: [
          'End-to-end development through production launch',
          'Mobile-first, cloud-first microservices',
          'Native iOS/Android apps and React administration UI',
          'Java, Python, Spring Boot, Kafka and Redis',
        ],
      },
      {
        heading: 'Business Enablement',
        items: [
          'Set up technology, marketing, partner and customer-success teams',
          'Support legal entity formation and regulatory approvals',
          'Establish product KPIs, processes and partner ecosystem',
        ],
      },
      {
        heading: 'Value Delivered',
        items: [
          'Scalable Kubernetes-based deployment and disaster recovery',
          'Efficient ramp-up and ramp-down during delivery',
          'Transfer of teams, assets, software and IP',
          'Continued partnership for city-by-city rollout',
        ],
      },
    ],
  },
  {
    slug: 'ai-driver-onboarding',
    route: '/case-studies/ai-driver-onboarding',
    number: '04',
    category: 'AI & AUTOMATION',
    shortTitle: 'AI Driver Onboarding',
    title: 'AI Agent for Driver Onboarding',
    summary: 'Ride-hailing platform. AI agent that handles driver registration and document checks.',
    highlightMetric: 'Automated Onboarding',
    challenge:
      'A ride-hailing platform needed to onboard drivers faster, with document checks and approvals handled without manual back-and-forth.',
    columns: [
      {
        heading: 'Solution',
        items: [
          'AI agent that guides drivers through registration',
          'Document capture, extraction and validation',
          'Hand-off to background checks and approvals',
          'Human review for exceptions only',
        ],
      },
      {
        heading: 'Technology',
        items: [
          'Conversational agent built on a large language model',
          'Document extraction and validation',
          'Integration with the platform’s onboarding back end',
        ],
      },
      {
        heading: 'Results',
        items: [
          'Registration and document checks handled by the agent',
          'Operations team reviews exceptions only',
          'Shorter time from sign-up to first ride',
        ],
      },
    ],
  },
];

export const PRACTICE_AREAS = [
  {
    number: '01',
    slug: 'digital-cloud-ai',
    route: '/what-we-do/digital-cloud-ai',
    title: 'Digital, Cloud & AI',
    tagline: 'End-to-end product engineering, cloud modernization, enterprise data platforms and agentic AI.',
    services: [
      {
        name: 'Digital Engineering',
        summary: 'Products, applications, modernization, experience',
        description: 'New product builds, application development and modernization of legacy systems.',
        skills: ['.NET', 'Java', 'Web', 'Mobile'],
        typicalWork: ['Platform rebuilds', 'API layers', 'Legacy migration'],
      },
      {
        name: 'Cloud Transformation',
        summary: 'Advisory, migration, cloud-native, FinOps',
        description: 'Cloud assessment, migration and cloud-native development, including FinOps.',
        skills: ['Cloud architecture', 'DevOps', 'FinOps'],
        typicalWork: ['Landing zones', 'Workload migration', 'Cost optimization'],
      },
      {
        name: 'Data & Analytics',
        summary: 'Data platforms, BI, advanced analytics, governance',
        description: 'Data platforms, pipelines, reporting and data governance.',
        skills: ['Data engineering', 'BI', 'Data quality'],
        typicalWork: ['Data warehouse builds', 'Dashboards', 'Data migration'],
      },
      {
        name: 'AI & Generative AI',
        summary: 'Assistants, agentic AI, knowledge intelligence, ML',
        description: 'AI assistants, agent-based automation, document processing and ML models.',
        skills: ['LLM applications', 'AI agents', 'ML engineering'],
        typicalWork: ['Invoice processing agents', 'Knowledge assistants', 'Process automation'],
      },
    ],
  },
  {
    number: '02',
    slug: 'e-invoice-compliance-erp',
    route: '/what-we-do/e-invoice-compliance-erp',
    title: 'E-Invoice, Compliance & ERP',
    tagline: 'E-invoicing and tax compliance integrated directly with your existing ERP and finance workflows.',
    services: [
      {
        name: 'E-Invoicing',
        summary: 'Invoice generation, validation and submission',
        description: 'Avalara Certified Implementation Partner for E-Invoicing and Live Reporting, with connectors for SAP, Oracle NetSuite, Microsoft Dynamics and Workday.',
        skills: ['Avalara', 'Live Reporting', 'Mandate compliance'],
        typicalWork: ['Connector configuration', 'Validation rules', 'End-to-end testing'],
      },
      {
        name: 'Tax Compliance',
        summary: 'Reporting, reconciliation, audit trail',
        description: 'Structured tax reporting, exception handling, reconciliation and continuous mandate updates.',
        skills: ['Tax reporting', 'Reconciliation', 'Audit trail'],
        typicalWork: ['Monitoring', 'Exception handling', 'Mandate updates'],
      },
      {
        name: 'ERP Integration',
        summary: 'Connecting invoicing and tax data to ERP systems',
        description: 'Integration of invoicing and tax data with standard and custom ERPs through connectors or APIs.',
        skills: ['SAP', 'Oracle NetSuite', 'Microsoft Dynamics', 'Workday'],
        typicalWork: ['API integration', 'ERP data mapping', 'Custom ERP connectors'],
      },
      {
        name: 'Enterprise Applications',
        summary: 'ERP, CRM, workflow automation',
        description: 'ERP, CRM and workflow automation for finance and core enterprise processes.',
        skills: ['ERP', 'CRM', 'Workflow automation'],
        typicalWork: ['Finance automation', 'Enterprise system integration', 'Process workflows'],
      },
    ],
  },
  {
    number: '03',
    slug: 'consulting-gcc-offshore',
    route: '/what-we-do/consulting-gcc-offshore',
    title: 'Consulting, GCC & Offshore',
    tagline: 'Strategic advisory, Global Capability Centers under BOT, dedicated offshore teams, managed services and cybersecurity.',
    services: [
      {
        name: 'Professional Consulting',
        summary: 'Roadmaps, operating models, PMO, governance',
        description: 'Technology and delivery roadmaps, operating models, PMO and client governance.',
        skills: ['Roadmaps', 'Operating models', 'PMO', 'Governance'],
        typicalWork: ['Advisory engagements', 'Costed option recommendations', 'GCC location decisions'],
      },
      {
        name: 'GCC & BOT Services',
        summary: 'Build-Operate-Transfer and managed GCCs',
        description: 'GCC-as-a-Service from our Global Development and Capability Center in Madhapur, Hyderabad: a structured path from idea to ownership transfer.',
        skills: ['Build-Operate-Transfer', 'Managed GCC', 'Hybrid GCC', 'Center of Excellence (CoE)'],
        typicalWork: ['Strategy & advisory', 'Infrastructure & compliance setup', 'Workforce & IP handover'],
      },
      {
        name: 'Offshore Teams',
        summary: 'Dedicated teams and specialist staffing',
        description: 'Dedicated engineering teams and specialist staffing working as an extension of your organization.',
        skills: ['.NET', 'Java', 'Data', 'Cloud', 'AI'],
        typicalWork: ['Dedicated engineering pods', 'Specialist staffing', 'Team scale-up'],
      },
      {
        name: 'Managed Services',
        summary: 'Application, cloud, DevSecOps and SRE support',
        description: 'Application managed services, cloud operations, DevSecOps and site reliability engineering.',
        skills: ['L1/L2/L3 support', 'DevSecOps', 'SRE', 'Infrastructure as code'],
        typicalWork: ['CI/CD & secure releases', 'Backup & recovery', 'Capacity planning'],
      },
      {
        name: 'Cybersecurity',
        summary: 'Assessment, cloud security, managed security, compliance (Delivered with Endurance Security)',
        description: 'Security, risk and vulnerability assessments, penetration testing, Zero Trust, IAM, threat monitoring and compliance.',
        skills: ['ISO 27001', 'SOC 2', 'GDPR', 'HIPAA', 'PCI DSS'],
        typicalWork: ['Penetration testing', 'Zero Trust & IAM', 'SOC & incident response'],
      },
    ],
  },
];

export const EINVOICE_PROCESS = [
  {
    step: '01',
    title: 'Assess',
    description: 'Applicable mandates, current invoice process, ERP and data gaps',
  },
  {
    step: '02',
    title: 'Design & integrate',
    description: 'ERP data mapped to e-invoice formats through connectors or APIs',
  },
  {
    step: '03',
    title: 'Implement & test',
    description: 'Configuration, validation rules and end-to-end testing',
  },
  {
    step: '04',
    title: 'Support',
    description: 'Monitoring, exception handling, reconciliation and mandate updates',
  },
];

export const GCC_STAGES = [
  {
    number: '01',
    slug: 'strategy-advisory',
    route: '/gcc-solutions/strategy-advisory',
    title: 'Strategy & Advisory',
    shortDesc: 'Feasibility, business case, operating model',
    fullTitle: 'GCC Strategy & Advisory',
    overview:
      'Establish a clear foundation before committing capital or headcount. We evaluate feasibility, build the business case with costed options, and define the target operating model.',
    deliverables: [
      'Feasibility assessment and GCC location decision support',
      'Business case modeling and costed engagement options',
      'Target operating model and governance structure',
      'Role roadmap across engineering, data, AI and shared services',
    ],
  },
  {
    number: '02',
    slug: 'setup-infrastructure',
    route: '/gcc-solutions/setup-infrastructure',
    title: 'Build',
    shortDesc: 'Setup, infrastructure, compliance',
    fullTitle: 'GCC Setup & Infrastructure',
    overview:
      'Rapidly stand up your India center from our Global Development and Capability Center in Madhapur, Hyderabad, with enterprise-grade IT infrastructure, network security and local compliance.',
    deliverables: [
      'Office workspace setup in Madhapur, Hyderabad',
      'IT infrastructure, cloud landing zones and network security',
      'Local regulatory compliance and legal entity formation support',
      'HRMS, CRM and operational tooling setup',
    ],
  },
  {
    number: '03',
    slug: 'operations-talent',
    route: '/gcc-solutions/operations-talent',
    title: 'Operate',
    shortDesc: 'Talent, leadership hiring, governance',
    fullTitle: 'GCC Operations & Talent',
    overview:
      'Hire, onboard and retain high-performing engineering and leadership teams while running day-to-day operations under client-aligned SLAs, SOPs and agile delivery metrics.',
    deliverables: [
      'Technical and leadership hiring, onboarding and skills development',
      'Client-aligned governance, SLAs and standard operating procedures (SOPs)',
      'Scrum, Kanban and value-stream delivery management',
      'Ongoing HR, retention programs and workplace operations',
    ],
  },
  {
    number: '04',
    slug: 'scaling-coes',
    route: '/gcc-solutions/scaling-coes',
    title: 'Scale',
    shortDesc: 'Engineering, AI, cloud and analytics CoEs',
    fullTitle: 'GCC Scaling & Centers of Excellence',
    overview:
      'Expand your capability center beyond initial teams into specialized Centers of Excellence across Engineering, AI & Data, Cloud, Security and Shared Services.',
    deliverables: [
      'Product and platform engineering scale-up (.NET, Java, web, mobile)',
      'AI & Data Centers of Excellence (LLMs, AI agents, BI, data governance)',
      'Cloud & DevSecOps Centers of Excellence',
      'Security and shared services centers',
    ],
  },
  {
    number: '05',
    slug: 'transition-transfer',
    route: '/gcc-solutions/transition-transfer',
    title: 'Transfer',
    shortDesc: 'Governance, workforce and knowledge handover',
    fullTitle: 'GCC Transition & Transfer',
    overview:
      'Execute a structured, low-risk handover of teams, assets, governance, software and IP to your parent organization on an agreed timeline.',
    deliverables: [
      'Structured 24-month transition and change-control execution',
      'Gradual workforce, leadership and operations handover',
      'Transfer of assets, software, documentation and IP ownership framework',
      'Post-transfer advisory and ongoing support options',
    ],
  },
];

export const GCC_ENGAGEMENT_MODELS = [
  {
    name: 'Build-Operate-Transfer (BOT)',
    summary: 'For clients who want their own offshore center built, operated and transferred on an agreed timeline.',
    details:
      'SigmaSoft handles setup, infrastructure, compliance, hiring and day-to-day operations during the Build and Operate phases, then executes a structured transition of governance, workforce, assets and IP to your organization.',
  },
  {
    name: 'Managed GCC',
    summary: 'Dedicated capability center operated continuously by SigmaSoft under client-aligned SLAs and governance.',
    details:
      'Ideal for enterprises that want the stability, talent quality and dedicated culture of a Global Capability Center in Hyderabad without assuming local entity administration.',
  },
  {
    name: 'Hybrid GCC',
    summary: 'A blended model combining your core captive team with SigmaSoft-managed engineering and specialist capacity.',
    details:
      'Enables flexible scaling across specialized skills in AI, cloud, .NET, Java and data while maintaining unified governance and delivery standards.',
  },
  {
    name: 'Center of Excellence (CoE)',
    summary: 'Focused capability hubs built around specific technology domains such as Engineering, AI & Data, Cloud or Security.',
    details:
      'Establishes reusable architecture, standards, automation and specialist talent pools across priority enterprise initiatives.',
  },
];

export const GCC_FOCUS_AREAS = [
  'Engineering',
  'AI & Data',
  'Cloud',
  'Security',
  'Shared Services Centers',
];

export const ENGAGEMENT_MODELS_GENERAL = [
  {
    title: 'Advisory',
    suitedFor: 'Roadmaps, business cases and GCC location decisions.',
    output: 'Recommendations with costed options.',
  },
  {
    title: 'Project Delivery',
    suitedFor: 'Defined scope such as a migration, e-invoicing rollout or AI build.',
    output: 'Fixed-scope delivery against milestones.',
  },
  {
    title: 'Dedicated Team',
    suitedFor: 'Additional capacity in .NET, Java, Data, Cloud or AI.',
    output: 'A team working as an extension of yours.',
  },
  {
    title: 'GCC & BOT',
    suitedFor: 'Clients who want their own offshore center.',
    output: 'An operating center, transferred on an agreed timeline.',
  },
];

export const INDUSTRIES = [
  {
    name: 'Healthcare & Life Sciences',
    supportedNote: 'Enterprise applications, data, cloud, product engineering and India R&D centers for healthcare organizations.',
  },
  {
    name: 'Banking & Financial Services',
    supportedNote: 'Secure payment platforms, regulatory compliance, enterprise systems and BI programs.',
  },
  {
    name: 'Retail & Consumer Goods',
    supportedNote: 'Enterprise applications, data, cloud and digital engineering.',
  },
  {
    name: 'Manufacturing',
    supportedNote: 'Enterprise applications, ERP integration and cloud transformation.',
  },
  {
    name: 'Transportation & Logistics',
    supportedNote: 'Greenfield ride and logistics platforms, AI driver onboarding and scalable cloud systems.',
  },
  {
    name: 'Technology & SaaS',
    supportedNote: 'Product engineering, cloud-native development, AI agents and dedicated offshore teams.',
  },
  {
    name: 'Education',
    supportedNote: 'Enterprise IT, data platforms and digital applications.',
  },
  {
    name: 'Public Sector',
    supportedNote: 'Enterprise applications, data, cloud and compliance-driven delivery.',
  },
];

export const LEADERSHIP_TEAM = [
  {
    initials: 'NM',
    name: 'Naveen Mamidi',
    position: 'Country Head',
    experience: '30 years in technology and offshore delivery across India, the US, UAE and Malaysia.',
    responsibilities: 'Leads India operations, GCC engagements and partnerships.',
  },
  {
    initials: 'SP',
    name: 'SriManjunath Parvatheneni',
    position: 'Head of Technology',
    experience: null,
    responsibilities: 'Architecture and delivery across AI, cloud, .NET and Java.',
  },
  {
    initials: 'MK',
    name: 'Murthy KVRLN',
    position: 'Head of Data',
    experience: null,
    responsibilities: 'Data platforms, analytics and data governance.',
  },
  {
    initials: 'PC',
    name: 'Praveen Chennagowni',
    position: 'Head of Business Operations',
    experience: null,
    responsibilities: 'Delivery operations, client governance and commercials.',
  },
  {
    initials: 'PM',
    name: 'Prabhakar Moginigundla',
    position: 'Head of Human Resources',
    experience: null,
    responsibilities: 'Hiring, onboarding and retention for client teams and GCCs.',
  },
];

export const STRATEGIC_PARTNERS = [
  {
    name: 'Avalara',
    category: 'Certified Implementation Partner',
    description: 'E-invoicing and live reporting compliance platform.',
    role: 'Implementation, ERP integration and post go-live support.',
    extra: 'Avalara Certified Implementation Partner for E-Invoicing and Live Reporting, with connectors for SAP, Oracle NetSuite, Microsoft Dynamics and Workday.',
  },
  {
    name: 'Zenious',
    category: 'Channel & Sales Partner',
    description: 'AI marketing platform.',
    role: 'Channel and sales partner for Zenious with its clients.',
    extra: null,
  },
  {
    name: 'Endurance Security',
    category: 'Cybersecurity Partner',
    description: 'Security assessment, cloud security, managed security and compliance.',
    role: 'Cybersecurity services delivered jointly with Endurance Security.',
    extra: null,
  },
];

export const TECHNOLOGY_PARTNERS = [
  {
    name: 'Microsoft',
    description: 'Certified partner: Microsoft technology implementation and early product insights.',
  },
  {
    name: 'Oracle',
    description: 'E-Business Suite, Fusion Middleware, databases and enterprise applications.',
  },
  {
    name: 'Salesforce',
    description: 'Cloud strategy, implementation, integration and support across Salesforce products.',
  },
  {
    name: 'IBM Cognos',
    description: 'Performance management, planning, budgeting and reporting solutions.',
  },
  {
    name: 'Tableau | QlikView',
    description: 'Business intelligence, dashboards, visualization and data-driven insights.',
  },
  {
    name: 'Cherwell',
    description: 'Flexible IT service management and service desk capabilities.',
  },
];

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Consulting First',
    description: 'We start from the business problem and the numbers behind it. Technology choices come after.',
  },
  {
    number: '02',
    title: 'Proven BOT Delivery',
    description: 'Two 24-month build-operate-transfer programs taken from setup to handover, with 92 to 96% retention.',
  },
  {
    number: '03',
    title: 'Leadership That Has Done It',
    description: 'Thirty years of software engineering, GCC setup and offshore delivery across India, the US, UAE and Malaysia.',
  },
  {
    number: '04',
    title: 'Certified Partnerships',
    description: 'Avalara Certified Implementation Partner and Microsoft certified partner, with Zenious and Endurance Security.',
  },
  {
    number: '05',
    title: 'One Point of Contact',
    description: 'A single SigmaSoft lead owns delivery, including work done with our partners.',
  },
  {
    number: '06',
    title: 'Start Small, Scale Later',
    description: 'Begin with advisory work or a small team, then grow into a dedicated team or your own GCC.',
  },
];

export const CONTACT_INFO = {
  name: 'Naveen Mamidi',
  title: 'Country Head',
  email: 'naveenm@sigmatrix.io',
  phone: '+91 98660 12475',
  phoneHref: 'tel:+919866012475',
  linkedin: 'linkedin.com/in/naveenmamidi',
  linkedinUrl: 'https://www.linkedin.com/in/naveenmamidi',
  website: 'www.sigmasoftusa.com',
  websiteUrl: 'https://www.sigmasoftusa.com',
  location: 'Global Development and Capability Center, Madhapur, Hyderabad',
};
