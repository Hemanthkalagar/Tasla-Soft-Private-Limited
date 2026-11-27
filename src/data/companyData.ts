export type MarketRegion = 'international' | 'domestic';

export type TechCapabilityId =
  | 'iot-systems'
  | 'gis-geospatial'
  | 'software-engineering'
  | 'cloud-analytics';

export type SolutionDomainId =
  | 'erp-operations'
  | 'business-management'
  | 'portals-platforms'
  | 'digital-solutions';

export type ServiceDivisionId =
  | 'ai-data'
  | 'enterprise-automation'
  | 'cloud-engineering'
  | 'cybersecurity'
  | 'healthcare-life-sciences'
  | 'banking-fintech'
  | 'bpo-services';

export interface TechCapabilityItem {
  number: string;
  id: TechCapabilityId;
  title: string;
  subtitle: string;
  shortLabel: string;
  description: string;
  focusAreas: string[];
  linkedIndustries: string[];
}

export interface ServiceBreakdownItem {
  category: string;
  services: string;
}

export interface ServiceDivision {
  number: string;
  id: ServiceDivisionId;
  title: string;
  tags: string;
  subtitle: string;
  description: string;
  items: string[];
  breakdown: ServiceBreakdownItem[];
}

export interface BpoSubGroup {
  code: string;
  title: string;
  subtitle: string;
  items: string[];
  breakdown?: ServiceBreakdownItem[];
}

export interface IndustrySector {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  extendedMatter: string[];
  keySolutions: string[];
}

export interface ProductCategory {
  number: string;
  title: string;
  description: string;
}

export interface TechEcosystemGroup {
  category: string;
  technologies: string[];
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface ClientProject {
  id: string;
  clientName: string;
  country: string;
  region: MarketRegion;
  solutionSummary: string;
  domainId: SolutionDomainId;
  domainLabel: string;
  sectorContext: string;
  imageUrl: string;
}

export interface DeliveryPhase {
  number: string;
  title: string;
  description: string;
}

export interface InsightCategory {
  number: string;
  title: string;
  description: string;
}

export interface BrandValue {
  title: string;
  description: string;
  imageUrl: string;
}

export interface ColorSwatch {
  name: string;
  role: string;
  hex: string;
  usage: string;
  contrastNote: string;
  category: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  textLight: boolean;
}

export type LegalDocKey = 'privacy' | 'terms' | 'cookies' | 'disclaimer';

export interface LegalDocument {
  key: LegalDocKey;
  title: string;
  body: string[];
}

export const BRAND_ASSETS = {
  logoHorizontal: '/assets/aistudio/image_b60adb12.png',
  faviconEmblem: '/assets/aistudio/image_0606e319.png',
  portfolioSlide: '/assets/aistudio/image_4f65e3f0.png',
} as const;

export const HERO_IMAGES = {
  corporateBuilding: '/src/assets/images/hero_corporate_building_1795160955819.jpg',
  taslaHorizon: '/src/assets/images/hero_tasla_horizon_1795582636191.jpg',
  ambientStreams: '/src/assets/images/tasla_ambient_streams_1795590640460.jpg',
} as const;

export const PORTFOLIO_IMAGES = {
  enterpriseOperations: '/src/assets/images/portfolio_enterprise_operations_1795087102843.jpg',
  businessManagement: '/src/assets/images/portfolio_business_management_1795087106020.jpg',
  portalsReservation: '/src/assets/images/portfolio_portals_reservation_1795087102305.jpg',
  digitalSolutions: '/src/assets/images/portfolio_digital_solutions_1795087101926.jpg',
  softwareEngineering: '/src/assets/images/portfolio_software_engineering_1795087106293.jpg',
} as const;

export const COMPANY_INFO = {
  legalName: 'Tasla Soft Private Limited',
  shortName: 'Tasla Soft',
  tagline: 'Empower · IT · Solutions',
  worldStatement: 'Technology solutions for a connected, data-driven world.',
  email: 'info@taslasoft.com',
  website: 'www.taslasoft.com',
  address:
    'Tasla Soft Private Limited, A3 Module, Quadrant-2, 5th Floor, Cyber Towers, Hitech City, Madhapur, Hyderabad - 500 081.',
  markets: ['India', 'United States', 'Malaysia', 'Australia', 'Hong Kong'],
} as const;

export const HERO_CONTENT = {
  eyebrow: 'TECHNOLOGY. INNOVATION. BUSINESS VALUE.',
  headline: 'Engineering Intelligence. Transforming Businesses.',
  lead: 'We design and develop technology-driven solutions that help businesses improve operations, accelerate growth and navigate digital transformation.',
  supportingCopy:
    'From software engineering and AI-powered solutions to cloud infrastructure, GIS, data intelligence and business process services, Tasla Soft brings technology and business objectives together.',
  primaryCta: 'Explore Our Services',
  secondaryCta: 'Talk to Our Experts',
  bottomNote: 'Technology Solutions for a Connected, Data-Driven World.',
} as const;

export const TECH_CAPABILITIES: TechCapabilityItem[] = [
  {
    number: '01.',
    id: 'gis-geospatial',
    title: 'GIS & Geospatial Intelligence',
    subtitle: 'Spatial Data & Mapping Solutions',
    shortLabel: 'GIS & Geospatial Intelligence',
    description:
      'We develop GIS-based applications and geospatial solutions that help organisations collect, manage, analyse and visualise location-based information. Our services cover GIS application development, digital mapping, spatial database management, geospatial analytics and web-based mapping platforms.',
    focusAreas: [
      'GIS Application Development',
      'Web GIS & Mapping Solutions',
      'Spatial Database Management',
      'Geospatial Data Processing',
      'Remote Sensing & Spatial Analysis',
      'Location Intelligence Solutions',
    ],
    linkedIndustries: ['GIS', 'Government & Public Sector', 'Logistics & Transportation'],
  },
  {
    number: '02.',
    id: 'iot-systems',
    title: 'IoT Systems & Solutions',
    subtitle: 'Connected Systems & Industrial Intelligence',
    shortLabel: 'IoT Systems & Solutions',
    description:
      'We design and develop IoT-based solutions that connect devices, sensors and industrial equipment for real-time data collection, remote monitoring and operational control. Our services include IoT application development, telemetry systems, sensor integration, edge computing and industrial monitoring platforms.',
    focusAreas: [
      'IoT Application Development',
      'Sensor & Device Integration',
      'Remote Monitoring Systems',
      'Telemetry & Data Acquisition',
      'Edge Computing Solutions',
      'Industrial IoT Platforms',
    ],
    linkedIndustries: ['Logistics & Transportation', 'Automotive & Manufacturing'],
  },
  {
    number: '03.',
    id: 'software-engineering',
    title: 'Software Engineering',
    subtitle: 'Applications & Enterprise Platforms',
    shortLabel: 'Software Engineering',
    description:
      'We provide end-to-end software engineering services to design, develop, integrate and maintain business applications and enterprise platforms. Our capabilities include custom software development, web application development, API integration, database solutions, enterprise portals and application modernisation.',
    focusAreas: [
      'Custom Software Development',
      'Web Application Development',
      'Enterprise Portal Development',
      'API & System Integration',
      'Database Design & Management',
      'Application Maintenance & Modernisation',
    ],
    linkedIndustries: [
      'Healthcare & Life Sciences',
      'Banking & Financial Services',
      'Retail & E-commerce',
    ],
  },
  {
    number: '04.',
    id: 'cloud-analytics',
    title: 'Cloud, AI & Data Intelligence',
    subtitle: 'Cloud Platforms & Intelligent Systems',
    shortLabel: 'Cloud, AI & Data Intelligence',
    description:
      'We help organisations leverage cloud technologies, data analytics and artificial intelligence to build connected, scalable and intelligent business systems. Our services include cloud architecture, cloud application deployment, data engineering, business intelligence, AI integration and intelligent process automation.',
    focusAreas: [
      'Cloud Architecture & Deployment',
      'Cloud Application Development',
      'Data Engineering & Management',
      'Business Intelligence & Analytics',
      'AI & Machine Learning Integration',
      'Intelligent Process Automation',
    ],
    linkedIndustries: ['Banking & Financial Services', 'Retail & E-commerce', 'Healthcare & Life Sciences'],
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    number: '01.',
    id: 'ai-data',
    title: 'AI & Data Intelligence',
    tags: 'AI Solutions · Data Engineering · Analytics',
    subtitle: 'Artificial Intelligence, Data Engineering & Business Intelligence',
    description:
      'We develop AI-powered solutions and data intelligence capabilities that help organisations process information, automate analytical tasks and make informed business decisions.',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Annotation',
      'LLM & Generative AI',
      'Data Engineering',
      'Analytics & BI',
    ],
    breakdown: [
      {
        category: 'Artificial Intelligence',
        services:
          'AI solution development, AI-powered applications, intelligent assistants and AI integration',
      },
      {
        category: 'Machine Learning',
        services:
          'Predictive modelling, classification, recommendation systems and machine learning application development',
      },
      {
        category: 'Data Annotation',
        services:
          'Image annotation, text annotation, audio transcription, video labelling and dataset classification',
      },
      {
        category: 'LLM & Generative AI',
        services:
          'LLM data preparation, dataset curation, prompt engineering support and retrieval-augmented generation (RAG) integration',
      },
      {
        category: 'Data Engineering',
        services:
          'Data collection, data cleaning, data transformation, ETL pipelines and data management',
      },
      {
        category: 'Analytics & BI',
        services:
          'Business intelligence dashboards, KPI reporting, data visualisation and performance analytics',
      },
    ],
  },
  {
    number: '02.',
    id: 'enterprise-automation',
    title: 'Enterprise Automation & Business Operations',
    tags: 'Process Automation · Enterprise Systems · Integration',
    subtitle: 'Workflow Automation & Enterprise Process Solutions',
    description:
      'We help organisations streamline business operations through workflow automation, enterprise application development and system integration. Our solutions reduce repetitive manual activities, improve process visibility and support operational efficiency.',
    items: [
      'Business Process Automation',
      'Workflow Automation',
      'Enterprise Applications',
      'Process Optimisation',
      'System Integration',
      'Digital Transformation',
    ],
    breakdown: [
      {
        category: 'Business Process Automation',
        services: 'Process digitisation, repetitive task automation and rule-based automation',
      },
      {
        category: 'Workflow Automation',
        services:
          'Approval workflows, document workflows, task routing and notification automation',
      },
      {
        category: 'Enterprise Applications',
        services:
          'Business management systems, operational portals and customised enterprise applications',
      },
      {
        category: 'Process Optimisation',
        services:
          'Process mapping, workflow analysis, bottleneck identification and process improvement',
      },
      {
        category: 'System Integration',
        services:
          'API integration, third-party application integration and enterprise system connectivity',
      },
      {
        category: 'Digital Transformation',
        services:
          'Legacy process digitisation, system modernisation and digital workflow implementation',
      },
    ],
  },
  {
    number: '03.',
    id: 'cloud-engineering',
    title: 'Cloud & Digital Engineering',
    tags: 'Cloud Computing · Software Development · DevOps',
    subtitle: 'Software Engineering, Cloud & DevOps Solutions',
    description:
      'We provide software engineering and cloud technology services to design, develop, deploy and maintain scalable digital applications and infrastructure. Our focus is on building reliable enterprise systems that support evolving business and technical requirements.',
    items: [
      'Software Product Engineering',
      'Cloud Application Development',
      'Cloud Infrastructure',
      'DevOps & Deployment',
      'Application Modernisation',
      'API Engineering',
    ],
    breakdown: [
      {
        category: 'Software Product Engineering',
        services: 'Custom software development, product development and application architecture',
      },
      {
        category: 'Cloud Application Development',
        services:
          'Cloud-native applications, cloud-enabled web applications and backend development',
      },
      {
        category: 'Cloud Infrastructure',
        services:
          'Cloud environment setup, infrastructure configuration and cloud resource management',
      },
      {
        category: 'DevOps & Deployment',
        services: 'CI/CD pipeline implementation, deployment automation and environment management',
      },
      {
        category: 'Application Modernisation',
        services:
          'Legacy application upgrades, architecture improvements and application migration',
      },
      {
        category: 'API Engineering',
        services:
          'REST API development, API integration, backend services and application connectivity',
      },
    ],
  },
  {
    number: '04.',
    id: 'cybersecurity',
    title: 'Cybersecurity & Assurance',
    tags: 'Application Security · Cloud Security · Risk Management',
    subtitle: 'Security Assessment, Application & Cloud Protection',
    description:
      'We support organisations in strengthening their digital security through application security reviews, vulnerability management, cloud security practices and security compliance readiness. Engagements are conducted within agreed technical scopes and authorised environments.',
    items: [
      'Security Assessment Support',
      'Vulnerability Management',
      'Cloud Security',
      'Application Security',
      'Security Compliance',
      'Security Monitoring Support',
    ],
    breakdown: [
      {
        category: 'Security Assessment Support',
        services: 'Security posture reviews, configuration reviews and security gap assessments',
      },
      {
        category: 'Vulnerability Management',
        services:
          'Vulnerability identification, tracking, remediation coordination and security reporting',
      },
      {
        category: 'Cloud Security',
        services:
          'Cloud security configuration reviews, access control reviews and infrastructure security support',
      },
      {
        category: 'Application Security',
        services:
          'Secure development reviews, application security testing support and code security reviews',
      },
      {
        category: 'Security Compliance',
        services:
          'Security documentation, compliance readiness support, control mapping and audit preparation',
      },
      {
        category: 'Security Monitoring Support',
        services:
          'Security log review, incident documentation and security monitoring integration',
      },
    ],
  },
  {
    number: '05.',
    id: 'healthcare-life-sciences',
    title: 'Healthcare & Life Sciences',
    tags: 'Healthcare Applications · Digital Health · Data Management',
    subtitle: 'Digital Healthcare Platforms & Healthcare Process Solutions',
    description:
      'We develop digital solutions for healthcare organisations to support patient engagement, healthcare administration, clinical workflows and information management. Our solutions focus on improving accessibility, operational coordination and the digital management of healthcare services.',
    items: [
      'Healthcare Application Development',
      'Patient Engagement',
      'Healthcare System Integration',
      'Healthcare Workflow Automation',
      'Healthcare Data Management',
      'Healthcare Reporting & Analytics',
    ],
    breakdown: [
      {
        category: 'Healthcare Application Development',
        services:
          'Hospital management applications, clinic management systems and healthcare web applications',
      },
      {
        category: 'Patient Engagement',
        services:
          'Patient portals, appointment booking, patient registration and communication platforms',
      },
      {
        category: 'Healthcare System Integration',
        services:
          'Integration of healthcare applications, third-party systems and authorised data exchange interfaces',
      },
      {
        category: 'Healthcare Workflow Automation',
        services:
          'Appointment workflows, patient onboarding, administrative workflows and notification systems',
      },
      {
        category: 'Healthcare Data Management',
        services:
          'Healthcare database management, medical record information systems and data processing',
      },
      {
        category: 'Healthcare Reporting & Analytics',
        services:
          'Operational dashboards, patient service reports and healthcare performance analytics',
      },
    ],
  },
  {
    number: '06.',
    id: 'banking-fintech',
    title: 'Banking & Financial Technology',
    tags: 'FinTech Applications · Financial Automation · Analytics',
    subtitle: 'Financial Technology, Payment Integration & Reconciliation',
    description:
      'We develop technology solutions for banking and financial operations, supporting financial application development, payment system integration, transaction processing workflows, reconciliation and reporting. Our solutions help organisations improve operational visibility, data accuracy and financial process efficiency.',
    items: [
      'Financial Application Development',
      'Payment Integration',
      'Transaction Management',
      'Reconciliation Solutions',
      'Financial Workflow Automation',
      'Financial Data & Reporting',
    ],
    breakdown: [
      {
        category: 'Financial Application Development',
        services:
          'Financial management applications, banking portals and finance-related enterprise systems',
      },
      {
        category: 'Payment Integration',
        services:
          'Payment gateway integration, payment API connectivity and transaction status management',
      },
      {
        category: 'Transaction Management',
        services:
          'Transaction tracking, transaction processing workflows and exception management',
      },
      {
        category: 'Reconciliation Solutions',
        services:
          'Automated reconciliation workflows, transaction matching and discrepancy reporting',
      },
      {
        category: 'Financial Workflow Automation',
        services:
          'Approval workflows, payment processing coordination and financial document management',
      },
      {
        category: 'Financial Data & Reporting',
        services:
          'Financial dashboards, management reports, KPI monitoring and data analytics',
      },
    ],
  },
];

export const BPO_SERVICE_DIVISION = {
  number: '07.',
  id: 'bpo-services' as ServiceDivisionId,
  title: 'BPO & Business Process Services',
  tags: 'Voice BPO · Non-Voice BPO · Inbound & Outbound Operations',
  subtitle: 'Voice, Non-Voice & Back-Office Outsourcing',
  description:
    'We provide Voice and Non-Voice Business Process Outsourcing services to support customer engagement, communication, data processing and back-office operations. Our services cover inbound and outbound processes, helping organisations manage customer interactions and routine operational activities through structured service delivery.',
  groups: [
    {
      code: 'A',
      title: 'Voice BPO Services',
      subtitle: 'Customer communication and telecalling operations',
      items: [
        'Customer Support',
        'Inbound Telecalling',
        'Outbound Telecalling',
        'Lead Generation',
        'Appointment Management',
        'Customer Retention',
      ],
      breakdown: [
        {
          category: 'Customer Support',
          services:
            'Product enquiries, service assistance, customer information and issue coordination',
        },
        {
          category: 'Inbound Telecalling',
          services: 'Incoming customer calls, enquiry handling and service requests',
        },
        {
          category: 'Outbound Telecalling',
          services: 'Customer outreach, follow-up calls and information communication',
        },
        {
          category: 'Lead Generation',
          services: 'Prospect calling, lead qualification and enquiry follow-ups',
        },
        {
          category: 'Appointment Management',
          services: 'Appointment booking, scheduling, confirmation and reminders',
        },
        {
          category: 'Customer Retention',
          services: 'Customer follow-ups, feedback collection and retention support',
        },
      ],
    },
    {
      code: 'B',
      title: 'Non-Voice BPO Services',
      subtitle: 'Digital communication, information processing and back-office support',
      items: [
        'Data Entry & Processing',
        'Email Support',
        'Chat Support',
        'Document Processing',
        'Document Verification',
        'Data Management',
        'Back-Office Operations',
      ],
      breakdown: [
        {
          category: 'Data Entry & Processing',
          services: 'Data entry, bulk data processing and information updating',
        },
        {
          category: 'Email Support',
          services: 'Customer email handling, response coordination and ticket management',
        },
        {
          category: 'Chat Support',
          services: 'Live chat assistance, customer query handling and response management',
        },
        {
          category: 'Document Processing',
          services: 'Document classification, information extraction and document digitisation',
        },
        {
          category: 'Document Verification',
          services:
            'Document completeness checks, information cross-verification and validation support',
        },
        {
          category: 'Data Management',
          services: 'Data cleansing, data validation, database updating and record maintenance',
        },
        {
          category: 'Back-Office Operations',
          services: 'Administrative support, record management and operational data handling',
        },
      ],
    },
    {
      code: 'C',
      title: 'Inbound Operations',
      subtitle: 'Managing incoming customer interactions',
      items: [
        'Customer care and enquiry management',
        'Inbound sales and product enquiries',
        'Complaint and service request handling',
        'Helpdesk and first-level support',
        'Order and service enquiry management',
        'Customer information and request registration',
        'Ticket creation and escalation coordination',
      ],
    },
    {
      code: 'D',
      title: 'Outbound Operations',
      subtitle: 'Managing outgoing customer communications',
      items: [
        'Telemarketing and promotional calling',
        'Telesales and sales enquiry support',
        'Lead generation and prospect qualification',
        'Customer follow-up and engagement',
        'Feedback collection and customer surveys',
        'Appointment scheduling and confirmation',
        'Customer retention and service reminders',
      ],
    },
  ] as BpoSubGroup[],
};

export const INDUSTRIES_WE_SERVE: IndustrySector[] = [
  {
    id: 'healthcare',
    title: 'Healthcare & Life Sciences',
    description:
      'Healthcare applications, patient engagement platforms, clinical workflow automation, and structured health data management.',
    imageUrl: '/src/assets/images/industry_healthcare_1795585420871.jpg',
    extendedMatter: [
      'Tasla Soft engineers secure, compliant healthcare platforms that connect patients, clinicians, and administrative teams across hospitals, clinics, and diagnostic networks—reducing manual bottlenecks while safeguarding sensitive clinical data.',
      'Backed by structured health data engineering, Azure and AWS cloud architecture, and cybersecurity assurance, we modernize legacy healthcare workflows with reliable operational continuity.',
    ],
    keySolutions: [
      'Patient Engagement Portals',
      'Clinical Workflow Automation',
      'Structured Health Data Management',
      'Cloud Security & Compliance Readiness',
    ],
  },
  {
    id: 'banking',
    title: 'Banking & Financial Services',
    description:
      'Financial applications, payment and API integration, transaction reconciliation, and regulatory reporting analytics.',
    imageUrl: '/src/assets/images/industry_banking_1795585422472.jpg',
    extendedMatter: [
      'We build resilient financial software systems engineered for high-integrity transaction processing, real-time API connectivity, and automated settlement reconciliation across modern banking operations.',
      'Integrated business intelligence dashboards, automated regulatory reporting pipelines, and enterprise security assessments empower financial teams to operate with full auditability and speed.',
    ],
    keySolutions: [
      'Core Financial Applications & APIs',
      'Automated Transaction Reconciliation',
      'Regulatory & Risk BI Analytics',
      'Security Assessment & Hardening',
    ],
  },
  {
    id: 'logistics',
    title: 'Logistics & Transportation',
    description:
      'Warehouse, inventory, relocation management, IoT fleet visibility, and GIS route planning systems.',
    imageUrl: '/src/assets/images/industry_logistics_1795585424282.jpg',
    extendedMatter: [
      'From international freight and corporate relocations to regional distribution centers, Tasla Soft delivers unified supply chain software connecting warehouse inventory, dispatch scheduling, and live shipment milestones.',
      'Combining IoT fleet telemetry with GIS and PostGIS spatial route optimization gives logistics teams real-time asset visibility and faster location-driven execution.',
    ],
    keySolutions: [
      'Warehouse & Relocation Management',
      'IoT Connected Fleet Telemetry',
      'GIS Spatial Route Optimization',
      'Automated Freight & Dispatch Tracking',
    ],
  },
  {
    id: 'retail',
    title: 'Retail & E-commerce',
    description:
      'Scalable digital storefronts, order management portals, customer engagement BPO, and business intelligence.',
    imageUrl: '/src/assets/images/industry_retail_1795585424902.jpg',
    extendedMatter: [
      'Tasla Soft partners with retail brands and digital commerce teams to engineer high-performance online storefronts, omnichannel order portals, and integrated inventory management built for peak demand.',
      'Our Voice and Non-Voice BPO teams complement digital commerce with responsive customer support, while Power BI analytics transform transactional data into clear merchandising insights.',
    ],
    keySolutions: [
      'Scalable Digital Storefronts',
      'Omnichannel Order & ERP Sync',
      'Customer Engagement BPO Support',
      'Merchandising & Sales BI Analytics',
    ],
  },
  {
    id: 'automotive',
    title: 'Automotive & Manufacturing',
    description:
      'Connected operational monitoring, process automation, ERP integration, and enterprise resource workflows.',
    imageUrl: '/src/assets/images/industry_automotive_1795585429221.jpg',
    extendedMatter: [
      'We help automotive and manufacturing organizations connect plant-floor telemetry directly with back-office ERP systems, process automation, and structured quality tracking workflows.',
      'From automated contract and maintenance lifecycles to real-time production analytics, our software improves asset visibility, throughput, and operational consistency.',
    ],
    keySolutions: [
      'Connected Plant IoT Monitoring',
      'ERP & Resource Workflow Integration',
      'Automated Quality & Maintenance',
      'Production & Supply Chain Analytics',
    ],
  },
  {
    id: 'government',
    title: 'Government & Public Sector',
    description:
      'GIS mapping portals, spatial data management, secure cloud modernization, and citizen digital platforms.',
    imageUrl: '/src/assets/images/industry_government_1795585427656.jpg',
    extendedMatter: [
      'Tasla Soft delivers citizen-centric digital platforms, spatial data infrastructures, and secure cloud modernization tailored for public-sector agencies and municipal departments.',
      'Powered by ArcGIS, QGIS, and PostGIS alongside strong cybersecurity governance, our platforms enable transparent digital service delivery, land mapping, and smart urban planning.',
    ],
    keySolutions: [
      'ArcGIS, QGIS & PostGIS Portals',
      'Citizen Digital Service Platforms',
      'Secure Cloud & Legacy Modernization',
      'Data Governance & Security Assurance',
    ],
  },
  {
    id: 'gis',
    title: 'GIS',
    description:
      'Enterprise spatial intelligence, digital mapping portals, geospatial data engineering, and location analytics powered by ArcGIS, QGIS, and PostGIS.',
    imageUrl: '/src/assets/images/industry_gis_1795756950874.jpg',
    extendedMatter: [
      'Tasla Soft builds enterprise Geographic Information Systems (GIS) and spatial intelligence platforms that turn complex geographic, utility, land, and infrastructure datasets into interactive, high-precision operational maps.',
      'Powered by ArcGIS, QGIS, and PostGIS architecture, our geospatial engineering teams deliver scalable web mapping portals, spatial databases, asset tracking, and location-driven analytics for public and private enterprises.',
    ],
    keySolutions: [
      'ArcGIS, QGIS & PostGIS Platforms',
      'Digital Mapping & Asset Tracking',
      'Geospatial Data Engineering & ETL',
      'Location & Infrastructure Analytics',
    ],
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    number: '01.',
    title: 'Enterprise Business Applications',
    description:
      'Modular ERP, HRMS, finance, inventory, and operational software built for structured enterprise governance.',
  },
  {
    number: '02.',
    title: 'Healthcare Technology Platforms',
    description:
      'Patient engagement portals, facility management tools, and healthcare workflow coordination systems.',
  },
  {
    number: '03.',
    title: 'GIS & Geospatial Applications',
    description:
      'Spatial intelligence and digital mapping applications powered by ArcGIS, QGIS, and PostGIS architecture.',
  },
  {
    number: '04.',
    title: 'Data Analytics Platforms',
    description:
      'Reporting dashboards, data pipelines, and intelligence platforms enabling data-driven operational clarity.',
  },
  {
    number: '05.',
    title: 'Workflow & Automation Solutions',
    description:
      'Process orchestration, RPA, and automated task routing designed to reduce manual operational bottlenecks.',
  },
];

export const TECH_ECOSYSTEM: TechEcosystemGroup[] = [
  {
    category: 'Frontend Development',
    technologies: ['React', 'Next.js', 'Angular'],
  },
  {
    category: 'Backend Development',
    technologies: ['Node.js', 'Python', 'Java', '.NET'],
  },
  {
    category: 'Mobile Development',
    technologies: ['Android', 'Flutter', 'React Native'],
  },
  {
    category: 'Cloud Platforms',
    technologies: ['Microsoft Azure', 'AWS'],
  },
  {
    category: 'Database & Analytics',
    technologies: ['PostgreSQL', 'Power BI', 'Python'],
  },
  {
    category: 'GIS Technologies',
    technologies: ['ArcGIS', 'QGIS', 'PostGIS'],
  },
  {
    category: 'AI & Automation',
    technologies: ['Artificial Intelligence', 'LLMs', 'RPA'],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01.',
    title: 'Business-Focused Solutions',
    description: 'Technology aligned with business requirements and objectives.',
  },
  {
    number: '02.',
    title: 'Integrated Capabilities',
    description: 'A combination of software, data, cloud, GIS and business process services.',
  },
  {
    number: '03.',
    title: 'Scalable Approach',
    description: 'Solutions designed to accommodate evolving business needs.',
  },
  {
    number: '04.',
    title: 'Collaborative Engagement',
    description: 'Working closely with clients throughout the project lifecycle.',
  },
  {
    number: '05.',
    title: 'Practical Innovation',
    description: 'Applying technology to solve real operational challenges.',
  },
];

/**
 * Verified client engagements sourced directly from the official
 * Tasla Soft Private Limited "Our Client Portfolio" document.
 */
export const CLIENT_PORTFOLIO: ClientProject[] = [
  {
    id: 'wisesys-malaysia',
    clientName: 'Wisesys Malaysia',
    country: 'Malaysia',
    region: 'international',
    solutionSummary: 'Contract, Incident & Inventory Management System.',
    domainId: 'erp-operations',
    domainLabel: 'Enterprise Operations',
    sectorContext: 'Networking Intelligence & IT Operations',
    imageUrl: '/assets/client-logos/wisesys-malaysia.png',
  },
  {
    id: 'melbourne-discovery',
    clientName: 'Melbourne Discovery',
    country: 'Australia',
    region: 'international',
    solutionSummary: 'AdExpress Online Reservation System.',
    domainId: 'portals-platforms',
    domainLabel: 'Portals & Reservation',
    sectorContext: 'Travel & Online Reservations',
    imageUrl: '/assets/client-logos/melbourne-discovery.png',
  },
  {
    id: 'quest-net-hong-kong',
    clientName: 'Quest Net Hong Kong (QI)',
    country: 'Hong Kong',
    region: 'international',
    solutionSummary: 'Warehouse Management System.',
    domainId: 'erp-operations',
    domainLabel: 'Enterprise Operations',
    sectorContext: 'Distribution & Warehousing',
    imageUrl: '/assets/client-logos/quest-net-hong-kong.png',
  },
  {
    id: 'felix-relocations',
    clientName: 'Felix Relocations',
    country: 'Malaysia',
    region: 'international',
    solutionSummary: 'Relocation Management System.',
    domainId: 'erp-operations',
    domainLabel: 'Enterprise Operations',
    sectorContext: 'Mobility & Relocation Services',
    imageUrl: '/assets/client-logos/felix-relocations.png',
  },
  {
    id: 'friendly-consultants-inc',
    clientName: 'Friendly Consultants Inc.',
    country: 'United States',
    region: 'international',
    solutionSummary: 'ERP-related reference.',
    domainId: 'erp-operations',
    domainLabel: 'Enterprise Operations',
    sectorContext: 'Consulting & Enterprise Systems',
    imageUrl: '/assets/client-logos/friendly-consultants-inc.png',
  },
  {
    id: 'inav-pharmatech',
    clientName: 'Inav PharmaTech Private Limited',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Product Management.',
    domainId: 'business-management',
    domainLabel: 'Business Management',
    sectorContext: 'Pharmaceutical Technology',
    imageUrl: '/assets/client-logos/inav-pharmatech.png',
  },
  {
    id: 'vidour-human-care',
    clientName: 'Vidour Human Care',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Facility Management.',
    domainId: 'business-management',
    domainLabel: 'Business Management',
    sectorContext: 'Healthcare & Facility Services',
    imageUrl: '/assets/client-logos/vidour-human-care.png',
  },
  {
    id: 'advisory-alliance',
    clientName: 'Advisory Alliance',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Financial Management.',
    domainId: 'business-management',
    domainLabel: 'Business Management',
    sectorContext: 'Financial Advisory',
    imageUrl: '/assets/client-logos/advisory-alliance.png',
  },
  {
    id: 'rera-professionals',
    clientName: 'RERA Professionals',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Portal & Digital Marketing.',
    domainId: 'portals-platforms',
    domainLabel: 'Portals & Digital',
    sectorContext: 'Real Estate Regulatory Services',
    imageUrl: '/assets/client-logos/rera-professionals.png',
  },
  {
    id: 'ganti-associates',
    clientName: 'Ganti Associates',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Financial Management.',
    domainId: 'business-management',
    domainLabel: 'Business Management',
    sectorContext: 'Accounting & Financial Practice',
    imageUrl: '/assets/client-logos/ganti-associates.png',
  },
  {
    id: 'anupindi',
    clientName: 'Anupindi',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Digital Solution & Digital Marketing.',
    domainId: 'digital-solutions',
    domainLabel: 'Digital Solutions',
    sectorContext: 'Digital Services & Outreach',
    imageUrl: '/assets/client-logos/anupindi.png',
  },
  {
    id: 'saha-kids',
    clientName: 'Saha Kids',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'E-Bean Behaviour Management & Digital Marketing.',
    domainId: 'portals-platforms',
    domainLabel: 'Portals & Digital',
    sectorContext: 'Child Development & Education',
    imageUrl: '/assets/client-logos/saha-kids.png',
  },
  {
    id: 'datavangel',
    clientName: 'DataVangel',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Training Management System.',
    domainId: 'portals-platforms',
    domainLabel: 'Portals & Training',
    sectorContext: 'Corporate & Technical Training',
    imageUrl: '/assets/client-logos/datavangel.png',
  },
  {
    id: 'friendly-consulting-india',
    clientName: 'Friendly Consulting India',
    country: 'India',
    region: 'domestic',
    solutionSummary: 'Human Resource Management System.',
    domainId: 'business-management',
    domainLabel: 'Business Management',
    sectorContext: 'Consulting & Workforce Operations',
    imageUrl: '/assets/client-logos/friendly-consulting-india.png',
  },
];

export const DELIVERY_PHASES: DeliveryPhase[] = [
  {
    number: '01.',
    title: 'Discover',
    description: 'Understand business requirements, challenges and objectives.',
  },
  {
    number: '02.',
    title: 'Design',
    description: 'Develop the solution architecture and implementation strategy.',
  },
  {
    number: '03.',
    title: 'Develop',
    description: 'Build and integrate the required technology solutions.',
  },
  {
    number: '04.',
    title: 'Deploy',
    description: 'Implement, test and deliver the solution.',
  },
  {
    number: '05.',
    title: 'Optimize',
    description: 'Support continuous improvements based on business requirements.',
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    number: '01.',
    title: 'Technology Insights',
    description:
      'Architectural perspectives on enterprise modernization, API ecosystems, and resilient software engineering.',
  },
  {
    number: '02.',
    title: 'AI & Data Intelligence',
    description:
      'Applied machine learning, LLM data preparation workflows, and enterprise business intelligence strategies.',
  },
  {
    number: '03.',
    title: 'Cloud & Digital Engineering',
    description:
      'Best practices across Microsoft Azure, AWS, DevOps automation, and cloud security readiness.',
  },
  {
    number: '04.',
    title: 'Industry Trends',
    description:
      'Sector shifts across healthcare systems, fintech infrastructure, geospatial analytics, and logistics.',
  },
  {
    number: '05.',
    title: 'Business Process Innovation',
    description:
      'Optimising enterprise operations, workflow automation, and voice/non-voice BPO service delivery.',
  },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    title: 'Professional Excellence',
    description:
      'Delivering structured project execution, professional communication and consistent quality across every engagement.',
    imageUrl: '/src/assets/images/principle_professionalism_1795160955852.jpg',
  },
  {
    title: 'Practical Innovation',
    description:
      'Applying modern technologies and intelligent approaches to solve real-world business and operational challenges.',
    imageUrl: '/src/assets/images/principle_innovation_1795160950995.jpg',
  },
  {
    title: 'Trust & Transparency',
    description:
      'Building lasting relationships through honest communication, clear commitments and accountability.',
    imageUrl: '/src/assets/images/principle_trust_1795160965200.jpg',
  },
  {
    title: 'Engineering Excellence',
    description:
      'Developing reliable, scalable and maintainable technology solutions aligned with business requirements.',
    imageUrl: '/src/assets/images/principle_technology_1795160951930.jpg',
  },
  {
    title: 'Simplicity by Design',
    description:
      'Making complex technology accessible through intuitive interfaces, clear workflows and user-focused solutions.',
    imageUrl: '/src/assets/images/principle_simplicity_1795160960060.jpg',
  },
];

export const OFFICIAL_COLOR_SWATCHES: ColorSwatch[] = [
  {
    name: 'Royal Blue',
    role: 'Primary Brand Colour (Dominant)',
    hex: '#0046B8',
    usage: 'Main headings, navigation focus, links, active states, and core brand structure.',
    contrastNote: '8.1:1 on White (WCAG AAA)',
    category: 'primary',
    textLight: true,
  },
  {
    name: 'Electric Blue',
    role: 'Primary Interactive Highlight',
    hex: '#0B63E5',
    usage: 'Link hover states, focus rings, and subtle network-inspired structural accents.',
    contrastNote: '5.3:1 on White (WCAG AA)',
    category: 'primary',
    textLight: true,
  },
  {
    name: 'Ice Blue Tint',
    role: 'Subtle Brand Wash',
    hex: '#EEF4FC',
    usage: 'Light informational strips, active filter surfaces, and subtle table headers.',
    contrastNote: 'Paired with #0046B8 ink (7.3:1)',
    category: 'primary',
    textLight: false,
  },
  {
    name: 'Tasla Orange',
    role: 'Secondary Brand Colour (Primary CTA)',
    hex: '#D94E04',
    usage: 'Primary call-to-action buttons, key interactive highlights, and active section accents.',
    contrastNote: '4.8:1 with White text (WCAG AA)',
    category: 'secondary',
    textLight: true,
  },
  {
    name: 'Orbital Orange',
    role: 'Secondary Graphic Highlight',
    hex: '#F26522',
    usage: 'Derived directly from the logo crossbar & orbit; used for large display accents and hairline dividers.',
    contrastNote: 'Large display & graphic elements',
    category: 'secondary',
    textLight: true,
  },
  {
    name: 'Crimson Red',
    role: 'Tertiary Accent Colour (Sparing Use)',
    hex: '#C81E1E',
    usage: 'Reserved strictly for selective highlights, form validation errors, required indicators, and critical details.',
    contrastNote: '5.9:1 on White (WCAG AA)',
    category: 'tertiary',
    textLight: true,
  },
  {
    name: 'Pure White',
    role: 'Primary Content Canvas (60%)',
    hex: '#FFFFFF',
    usage: 'Main page backgrounds, header canvas for seamless logo integration, and primary card surfaces.',
    contrastNote: 'Base light surface',
    category: 'neutral',
    textLight: false,
  },
  {
    name: 'Cool Light Grey',
    role: 'Supporting Section Surface',
    hex: '#F6F8FB',
    usage: 'Alternating corporate sections, subtle content grouping, and structured overview panels.',
    contrastNote: '<5% cool tint harmonised with Blue',
    category: 'neutral',
    textLight: false,
  },
  {
    name: 'Hairline Grey',
    role: 'Structural Divider',
    hex: '#E2E8F0',
    usage: '1px card borders, section dividers, table lines, and clean input borders.',
    contrastNote: 'Subtle crisp separation',
    category: 'neutral',
    textLight: false,
  },
  {
    name: 'Slate Body',
    role: 'Secondary Text Ink',
    hex: '#475569',
    usage: 'Body paragraphs, descriptions, metadata, and secondary navigation links.',
    contrastNote: '7.6:1 on White (WCAG AAA)',
    category: 'neutral',
    textLight: true,
  },
  {
    name: 'Dark Navy / Charcoal',
    role: 'Primary Text & Dark Section Surface',
    hex: '#0B162C',
    usage: 'Primary headings, high-trust dark bands, and corporate footer background.',
    contrastNote: '17.6:1 on White (WCAG AAA)',
    category: 'neutral',
    textLight: true,
  },
];

export const APPROVAL_ROADMAP = [
  {
    step: '01',
    title: 'Finalise Brand Colour Palette',
    status: 'Ready for Review',
    detail: 'Derived from the official Tasla Soft logo and favicon with WCAG AA/AAA contrast verification.',
  },
  {
    step: '02',
    title: 'Homepage UI Design',
    status: 'Ready for Review',
    detail: 'Clean international corporate layout built exclusively with verified capabilities and client portfolio data.',
  },
  {
    step: '03',
    title: 'Stakeholder Review & Approval',
    status: 'Current Stage',
    detail: 'Review visual hierarchy, colour balance, typography, and factual copy across desktop and mobile.',
  },
  {
    step: '04',
    title: 'Incorporate Feedback & Lock Design System',
    status: 'Next Step',
    detail: 'Apply review adjustments and lock shared tokens, grid rules, and reusable component standards.',
  },
  {
    step: '05',
    title: 'Develop Remaining Corporate Pages',
    status: 'Scheduled',
    detail: 'Extend the approved system to dedicated Services, Portfolio Case Briefs, About Us, Careers, and Contact pages.',
  },
] as const;

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    body: [
      'Tasla Soft Private Limited is committed to protecting the confidentiality of business and contact information submitted through our website or consultation channels.',
      'Information collected through project inquiry forms (including name, business email, organisation, and project overview) is used strictly to evaluate technical requirements and respond to direct business inquiries.',
      'For questions regarding data governance or information requests, contact info@taslasoft.com.',
    ],
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    body: [
      'Content presented on this corporate website describes the software engineering, AI, cloud, GIS, cybersecurity, and business process service capabilities of Tasla Soft Private Limited.',
      'Formal engagement scopes, deliverables, timelines, and service-level obligations are governed exclusively by executed Master Service Agreements and Statements of Work between Tasla Soft Private Limited and its clients.',
    ],
  },
  cookies: {
    key: 'cookies',
    title: 'Cookie Policy',
    body: [
      'This website prioritises performance and simplicity. Essential browser storage or session preferences may be used strictly to preserve interface navigation and accessibility preferences.',
      'We do not deploy intrusive third-party advertising trackers across this corporate interface.',
    ],
  },
  disclaimer: {
    key: 'disclaimer',
    title: 'Disclaimer',
    body: [
      'All service capabilities, technology ecosystems, and product categories outlined on this site represent active corporate practice areas of Tasla Soft Private Limited.',
      'Individual digital products, third-party technology trademarks, and platform integrations remain the property of their respective owners and are deployed in accordance with enterprise licensing terms.',
    ],
  },
};
