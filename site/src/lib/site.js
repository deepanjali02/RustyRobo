/* Site-wide content & structured configuration for RustyRobo.com */

export const TICKER_CAPABILITIES = [
  'UI/UX & Product Design',
  'Web Development',
  'Mobile App Development',
  'AI Development',
  'Custom Software',
  'Cloud & DevOps',
  'Data Analytics',
  'Brand Identity',
  'Digital Marketing',
  'IT Consulting',
]

export const SERVICE_CATEGORIES = [
  {
    id: 'digital-product-design',
    num: '01',
    title: 'Digital Product Design',
    summary: 'Human-centered research, product strategy, wireframing and scalable interface systems.',
    route: '#services/digital-product-design',
    icon: 'design',
    items: [
      'UI/UX Design',
      'Product Design',
      'User Research',
      'Wireframing and Prototyping',
      'Design Systems',
    ],
    detail: 'We translate business goals and user needs into clear product architecture, interactive prototypes, and maintainable design systems ready for engineering handoff.',
  },
  {
    id: 'software-app-development',
    num: '02',
    title: 'Software & App Development',
    summary: 'Full-stack web applications, native and cross-platform mobile apps, and tailored software.',
    route: '#services/software-app-development',
    icon: 'software',
    items: [
      'Web Development',
      'Mobile App Development',
      'Custom Software Development',
    ],
    detail: 'From customer-facing web platforms and mobile applications to internal enterprise tools, we engineer reliable software built around your workflows.',
  },
  {
    id: 'ai-data-solutions',
    num: '03',
    title: 'AI & Data Solutions',
    summary: 'Applied AI engineering, intelligent workflow automation and actionable analytics.',
    route: '#services/ai-data-solutions',
    icon: 'ai',
    items: [
      'AI Development',
      'AI-powered Solutions',
      'Data Analytics',
    ],
    detail: 'We integrate practical AI capabilities and structured data pipelines that turn raw operational data into clearer decisions and automated workflows.',
  },
  {
    id: 'cloud-infrastructure',
    num: '04',
    title: 'Cloud & Infrastructure',
    summary: 'Resilient cloud architecture, deployment automation and dependable infrastructure management.',
    route: '#services/cloud-infrastructure',
    icon: 'cloud',
    items: [
      'Cloud Services',
      'DevOps',
      'Cloud Infrastructure',
    ],
    detail: 'We design and maintain scalable cloud environments, CI/CD pipelines, and observability tooling so applications ship reliably and adapt to demand.',
  },
  {
    id: 'business-growth-solutions',
    num: '05',
    title: 'Business & Growth Solutions',
    summary: 'Cohesive brand identity, targeted digital marketing and practical technology consulting.',
    route: '#services/business-growth-solutions',
    icon: 'growth',
    items: [
      'Brand Identity and Branding',
      'Digital Marketing',
      'IT Consulting',
    ],
    detail: 'Beyond code and interfaces, we help align brand positioning, growth channels and technical roadmaps with measurable business priorities.',
  },
]

export const CAPABILITIES = [
  { name: 'UI/UX & Product Design', tag: 'Design', line: 'Research-backed interfaces, flows and prototypes.', mark: 'ui', cat: 'Product Design' },
  { name: 'Web Development', tag: 'Web', line: 'Fast, responsive web apps and platforms.', mark: 'web', cat: 'Engineering' },
  { name: 'Mobile App Development', tag: 'Mobile', line: 'iOS, Android and cross-platform mobile builds.', mark: 'tap', cat: 'Engineering' },
  { name: 'AI Development', tag: 'AI', line: 'Applied models, copilots and automation.', mark: 'ai', cat: 'AI & Data' },
  { name: 'Brand Identity & Branding', tag: 'Brand', line: 'Visual systems, messaging and positioning.', mark: 'position', cat: 'Growth' },
  { name: 'Custom Software Development', tag: 'Software', line: 'Tailored systems for complex operations.', mark: 'tokens', cat: 'Engineering' },
  { name: 'Cloud & DevOps', tag: 'Cloud', line: 'Resilient hosting, CI/CD and infrastructure.', mark: 'cloud', cat: 'Cloud' },
  { name: 'Data Analytics', tag: 'Data', line: 'Pipelines, dashboards and decision insights.', mark: 'scan', cat: 'AI & Data' },
  { name: 'Digital Marketing', tag: 'Growth', line: 'Campaigns and channels built to convert.', mark: 'launch', cat: 'Growth' },
  { name: 'IT Consulting', tag: 'Advisory', line: 'Architecture guidance and tech roadmaps.', mark: 'roadmap', cat: 'Growth' },
]

export const FEATURED_WORK_PLACEHOLDERS = [
  {
    id: 'case-study-01',
    slot: 'Editable Placeholder 01',
    name: '[Project Name — SaaS Platform]',
    industry: 'SaaS & Technology',
    description: 'Placeholder for a verified client case study covering product discovery, UI/UX design system and full-stack web delivery.',
    services: ['UI/UX Design', 'Web Development', 'Cloud & DevOps'],
    scopeNote: 'Replace with verified project overview, challenge, delivered architecture and approved client outcomes.',
  },
  {
    id: 'case-study-02',
    slot: 'Editable Placeholder 02',
    name: '[Project Name — AI Workflow]',
    industry: 'Operations & Analytics',
    description: 'Placeholder for an applied AI and data analytics engagement, highlighting automation workflows and custom software integration.',
    services: ['AI Development', 'Data Analytics', 'Custom Software'],
    scopeNote: 'Replace with verified project summary, solution architecture and approved visual screenshots.',
  },
  {
    id: 'case-study-03',
    slot: 'Editable Placeholder 03',
    name: '[Project Name — Mobile Commerce]',
    industry: 'E-commerce & Retail',
    description: 'Placeholder for a cross-platform mobile and brand experience built to streamline customer journeys and checkout flows.',
    services: ['Brand Identity', 'Mobile App Development', 'Product Design'],
    scopeNote: 'Replace with verified client details, deliverables and approved project media.',
  },
  {
    id: 'case-study-04',
    slot: 'Editable Placeholder 04',
    name: '[Project Name — Cloud Modernization]',
    industry: 'FinTech & Enterprise',
    description: 'Placeholder for a legacy modernization and IT consulting engagement migrating core services to resilient cloud infrastructure.',
    services: ['IT Consulting', 'Cloud Infrastructure', 'Custom Software'],
    scopeNote: 'Replace with verified migration scope, engineering deliverables and approved client attribution.',
  },
]

export const INDUSTRIES = [
  {
    title: 'Healthcare',
    icon: 'healthcare',
    line: 'Patient portals, clinical workflows, data-secure platforms and intuitive health applications.',
  },
  {
    title: 'FinTech & Banking',
    icon: 'fintech',
    line: 'Digital banking interfaces, payment workflows, analytics dashboards and compliant software systems.',
  },
  {
    title: 'Education',
    icon: 'education',
    line: 'Learning platforms, interactive courseware, student tools and scalable content delivery.',
  },
  {
    title: 'E-commerce & Retail',
    icon: 'ecommerce',
    line: 'Storefronts, omnichannel mobile apps, inventory integrations and conversion-focused UX.',
  },
  {
    title: 'SaaS & Technology',
    icon: 'saas',
    line: 'Multi-tenant web products, design systems, AI features and resilient cloud foundations.',
  },
  {
    title: 'Real Estate',
    icon: 'realestate',
    line: 'Property discovery platforms, CRM integrations, booking workflows and data visualization.',
  },
]

export const TECH_STACK = [
  {
    domain: 'Frontend & Interactive',
    tag: 'UI Layer',
    tools: ['React', 'Next.js', 'TypeScript', 'Three.js / WebGL', 'HTML / CSS Systems'],
    note: 'Interactive interfaces, responsive web apps and design-system component libraries.',
  },
  {
    domain: 'Mobile & Cross-Platform',
    tag: 'Apps',
    tools: ['React Native', 'Flutter', 'iOS / Swift', 'Android / Kotlin'],
    note: 'Native-feel mobile applications engineered for performance and maintainability.',
  },
  {
    domain: 'Backend & Custom Software',
    tag: 'Core',
    tools: ['Node.js', 'Python', 'REST & GraphQL', 'PostgreSQL', 'Redis'],
    note: 'Structured APIs, business logic, integrations and dependable data storage.',
  },
  {
    domain: 'AI & Data Engineering',
    tag: 'Intelligence',
    tools: ['LLM Workflows', 'RAG & Agents', 'Python ML', 'Analytics Pipelines'],
    note: 'Practical AI features, retrieval pipelines and clear operational reporting.',
  },
  {
    domain: 'Cloud & DevOps',
    tag: 'Infra',
    tools: ['AWS / GCP / Azure', 'Docker', 'CI/CD Automation', 'Observability'],
    note: 'Automated deployments, scalable infrastructure and production reliability.',
  },
  {
    domain: 'Design & 3D Craft',
    tag: 'Studio',
    tools: ['Figma', 'Design Tokens', 'Prototyping', 'Blender 3D'],
    note: 'End-to-end visual direction, interactive prototypes and 3D brand assets.',
  },
]

export const INSIGHTS_SAMPLE = [
  {
    category: 'Artificial Intelligence',
    status: 'Sample Article',
    title: 'Integrating AI into existing business workflows without overengineering',
    excerpt: 'A practical framework for identifying high-value automation targets, evaluating data readiness and shipping reliable AI features.',
    outline: [
      'Map manual bottlenecks before choosing a model.',
      'Design human-in-the-loop review and fallback states.',
      'Measure accuracy, latency and operational cost continuously.',
    ],
  },
  {
    category: 'Product Design',
    status: 'Sample Article',
    title: 'Why design systems speed up both product teams and engineering',
    excerpt: 'How shared tokens, accessible components and clear interaction standards keep growing digital products consistent.',
    outline: [
      'Align Figma tokens directly with production CSS variables.',
      'Document component states, edge cases and accessibility rules.',
      'Evolve the system alongside real feature releases.',
    ],
  },
  {
    category: 'Software Development',
    status: 'Sample Article',
    title: 'Choosing between custom software and off-the-shelf platforms',
    excerpt: 'Key technical and operational trade-offs when deciding whether to build tailored workflows or integrate existing tools.',
    outline: [
      'Audit unique business differentiators vs. commodity workflows.',
      'Evaluate total cost of ownership, security and integration needs.',
      'Plan modular architectures that avoid vendor lock-in.',
    ],
  },
  {
    category: 'Technology',
    status: 'Sample Article',
    title: 'Modernizing legacy applications through phased architecture upgrades',
    excerpt: 'How growing companies incrementally replace brittle systems while keeping daily operations running smoothly.',
    outline: [
      'Isolate critical bottlenecks with strangler-pattern APIs.',
      'Establish automated testing and CI/CD before migrating core modules.',
      'Prioritize stability and team onboarding at every milestone.',
    ],
  },
  {
    category: 'Digital Transformation',
    status: 'Sample Article',
    title: 'Connecting strategy, UX and cloud engineering under one roadmap',
    excerpt: 'Why cross-functional alignment prevents costly handoff gaps between discovery, design and production launch.',
    outline: [
      'Involve engineering early during product discovery and scoping.',
      'Translate business KPIs into concrete technical milestones.',
      'Maintain shared visibility from first prototype to post-launch support.',
    ],
  },
  {
    category: 'Business & Innovation',
    status: 'Sample Article',
    title: 'Validating new digital products before committing to full-scale builds',
    excerpt: 'Using targeted user research and interactive prototypes to de-risk product decisions early in the lifecycle.',
    outline: [
      'Test core value propositions with real target users first.',
      'Define the smallest complete release that delivers measurable value.',
      'Iterate from real usage signals rather than assumptions.',
    ],
  },
]
