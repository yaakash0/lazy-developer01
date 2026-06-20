/* ── All website data — single source of truth ── */

// ─── TRUSTED BY ───────────────────────────────────────
export const trustedByData = [
  { id: 'google',     name: 'Google',     color: '#4285F4' },
  { id: 'microsoft',  name: 'Microsoft',  color: '#00A4EF' },
  { id: 'amazon',     name: 'Amazon',     color: '#FF9900' },
  { id: 'meta',       name: 'Meta',       color: '#0866FF' },
  { id: 'stripe',     name: 'Stripe',     color: '#635BFF' },
  { id: 'notion',     name: 'Notion',     color: '#000000' },
  { id: 'linear',     name: 'Linear',     color: '#5E6AD2' },
  { id: 'vercel',     name: 'Vercel',     color: '#000000' },
  { id: 'figma',      name: 'Figma',      color: '#F24E1E' },
  { id: 'openai',     name: 'OpenAI',     color: '#10A37F' },
];

// ─── STATISTICS ───────────────────────────────────────
export const statsData = [
  { id: 'projects',  value: 100, suffix: '+', label: 'Projects Delivered', icon: 'Rocket',       color: '#2563EB' },
  { id: 'clients',   value: 50,  suffix: '+', label: 'Happy Clients',      icon: 'Users',        color: '#10B981' },
  { id: 'centers',   value: 6,   suffix: '',  label: 'Dev Centers',        icon: 'Building2',    color: '#8B5CF6' },
  { id: 'support',   value: 24,  suffix: '/7', label: 'Support',           icon: 'HeadphonesIcon', color: '#F59E0B' },
];

// ─── SERVICES ─────────────────────────────────────────
export const servicesHomeData = [
  {
    id: 'ai',        icon: 'Brain',          title: 'AI Development',
    desc: 'Build intelligent ML systems, NLP pipelines, and autonomous AI agents.',
    accent: '#2563EB',
  },
  {
    id: 'web',       icon: 'Globe',          title: 'Web Development',
    desc: 'Scalable React, Next.js, and Node.js web applications built to perform.',
    accent: '#0EA5E9',
  },
  {
    id: 'mobile',    icon: 'Smartphone',     title: 'Mobile Apps',
    desc: 'Cross-platform iOS & Android apps with React Native and Flutter.',
    accent: '#8B5CF6',
  },
  {
    id: 'cloud',     icon: 'Cloud',          title: 'Cloud Solutions',
    desc: 'AWS, GCP, and Azure architecture designed for scale and resilience.',
    accent: '#06B6D4',
  },
  {
    id: 'uiux',      icon: 'Palette',        title: 'UI/UX Design',
    desc: 'Research-driven design systems and delightful user experiences.',
    accent: '#F59E0B',
  },
  {
    id: 'custom',    icon: 'Code2',          title: 'Custom Software',
    desc: 'Bespoke enterprise platforms built around your unique workflow.',
    accent: '#10B981',
  },
  {
    id: 'devops',    icon: 'GitBranch',      title: 'DevOps',
    desc: 'CI/CD pipelines, Docker, Kubernetes, and infrastructure-as-code.',
    accent: '#EF4444',
  },
  {
    id: 'edtech',    icon: 'GraduationCap',  title: 'Education Technology',
    desc: 'Adaptive LMS platforms, live streaming, and gamified learning.',
    accent: '#EC4899',
  },
];

// ─── WHY CHOOSE US ────────────────────────────────────
export const whyChooseData = [
  { icon: 'ShieldCheck',   title: 'Enterprise-Grade Security',   desc: 'ISO 27001 compliant infrastructure with end-to-end data encryption.' },
  { icon: 'Zap',           title: 'Rapid Delivery',              desc: 'Agile sprints with weekly demos — from concept to launch in weeks.' },
  { icon: 'Users',         title: 'Dedicated Teams',             desc: 'Dedicated engineers, PMs, and QA assigned per client project.' },
  { icon: 'TrendingUp',    title: 'Scalable Architecture',       desc: 'Systems built to scale from 100 to 10M users without re-architecture.' },
  { icon: 'HeadphonesIcon','title': '24/7 Support',              desc: 'Round-the-clock monitoring, incident response, and technical support.' },
  { icon: 'Award',         title: 'Award-Winning Quality',       desc: 'Best Software Company 2026 — recognized for excellence in delivery.' },
];

// ─── TECH STACK ───────────────────────────────────────
export const techStackData = [
  {
    category: 'Frontend',
    color: '#2563EB',
    techs: ['React', 'Next.js', 'Vue', 'TypeScript', 'Tailwind CSS', 'Three.js'],
  },
  {
    category: 'Backend',
    color: '#10B981',
    techs: ['Node.js', 'Python', 'Django', 'FastAPI', 'GraphQL', 'REST APIs'],
  },
  {
    category: 'Database',
    color: '#8B5CF6',
    techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'MySQL'],
  },
  {
    category: 'Cloud',
    color: '#06B6D4',
    techs: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    category: 'AI / ML',
    color: '#F59E0B',
    techs: ['OpenAI', 'LangChain', 'HuggingFace', 'TensorFlow', 'PyTorch', 'Pinecone'],
  },
];

// ─── R&D ──────────────────────────────────────────────
export const rdData = [
  { icon: 'Bot',          title: 'AI Agents',          desc: 'Autonomous multi-agent systems that plan, reason, and execute complex tasks end-to-end.',          tag: 'Active Research' },
  { icon: 'Database',     title: 'RAG Systems',         desc: 'Retrieval-augmented generation for enterprise knowledge bases with hallucination mitigation.',      tag: 'Production Ready' },
  { icon: 'Cpu',          title: 'Automation Engines',  desc: 'No-code workflow automation platforms that replace repetitive operations at enterprise scale.',    tag: 'Beta' },
  { icon: 'BrainCircuit', title: 'Large Language Models', desc: 'Fine-tuning domain-specific LLMs for healthcare, legal, finance, and education verticals.',    tag: 'Ongoing' },
  { icon: 'GraduationCap','title': 'Education Research', desc: 'Adaptive learning algorithms that personalize content paths based on student cognitive profiling.', tag: 'Pilot Phase' },
];

// ─── INDUSTRIES ───────────────────────────────────────
export const industriesData = [
  { icon: 'HeartPulse',   title: 'Healthcare',    desc: 'EHR systems, telemedicine, AI diagnostics, and HIPAA-compliant patient platforms.', color: '#EF4444' },
  { icon: 'Landmark',     title: 'FinTech',        desc: 'Payment gateways, trading platforms, compliance tools, and digital banking.', color: '#10B981' },
  { icon: 'BookOpen',     title: 'Education',      desc: 'LMS, adaptive assessments, virtual classrooms, and credential management.', color: '#8B5CF6' },
  { icon: 'Home',         title: 'Real Estate',    desc: 'Property management, virtual tours, CRM integrations, and listing platforms.', color: '#F59E0B' },
  { icon: 'Truck',        title: 'Logistics',      desc: 'Fleet tracking, route optimization, warehouse management, and supply chain AI.', color: '#06B6D4' },
  { icon: 'ShoppingBag',  title: 'E-Commerce',     desc: 'Headless storefronts, recommendation engines, inventory, and marketplace platforms.', color: '#EC4899' },
];

// ─── PROCESS ──────────────────────────────────────────
export const processData = [
  { step: '01', icon: 'Search',       title: 'Discovery',    desc: 'Deep-dive into your business goals, users, and technical constraints.' },
  { step: '02', icon: 'Map',          title: 'Planning',     desc: 'Architecture design, tech selection, sprint planning, and resource allocation.' },
  { step: '03', icon: 'Pen',          title: 'Design',       desc: 'Wireframes, design systems, interactive prototypes, and user testing.' },
  { step: '04', icon: 'Code2',        title: 'Development',  desc: 'Agile sprints with weekly demos, code reviews, and CI/CD pipelines.' },
  { step: '05', icon: 'TestTube2',    title: 'Testing',      desc: 'Automated unit, integration, and E2E testing plus performance audits.' },
  { step: '06', icon: 'Rocket',       title: 'Launch',       desc: 'Production deployment, monitoring setup, and post-launch support.' },
];

// ─── PORTFOLIO ────────────────────────────────────────
export const portfolioData = [
  {
    id: 'devconnect',
    title: 'DevConnect',
    category: 'SaaS Platform',
    desc: 'Real-time developer collaboration platform with AI-assisted code review, pair programming rooms, and PR workflow automation.',
    stack: ['React', 'Node.js', 'WebSocket', 'OpenAI', 'PostgreSQL'],
    color: '#2563EB',
    img: null, // generated
  },
  {
    id: 'afterlife-ai',
    title: 'Afterlife AI',
    category: 'AI Product',
    desc: 'Conversational AI that creates a digital persona from personal memories, voice recordings, and writing style — preserving legacies.',
    stack: ['Next.js', 'Python', 'LangChain', 'Pinecone', 'ElevenLabs'],
    color: '#8B5CF6',
    img: null,
  },
  {
    id: 'tasksphere',
    title: 'TaskSphere',
    category: 'Project Management',
    desc: 'Enterprise project management tool with AI task prioritization, Gantt charts, team analytics, and Slack/Jira integrations.',
    stack: ['Vue.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    color: '#10B981',
    img: null,
  },
  {
    id: 'restaurant-mgmt',
    title: 'Restaurant Management',
    category: 'POS & Operations',
    desc: 'Full-stack POS and kitchen management system with real-time order tracking, inventory AI, and multi-branch reporting.',
    stack: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Stripe'],
    color: '#F59E0B',
    img: null,
  },
];

// ─── CENTERS ──────────────────────────────────────────
export const centersData = [
  { id: 'lahore',    city: 'Lahore',    country: 'Pakistan',   role: 'HQ & AI Research',     team: 48, established: '2019', address: 'DHA Phase 6, Lahore' },
  { id: 'karachi',   city: 'Karachi',   country: 'Pakistan',   role: 'Web & Mobile Hub',      team: 32, established: '2020', address: 'Clifton Block 5, Karachi' },
  { id: 'islamabad', city: 'Islamabad', country: 'Pakistan',   role: 'Cloud & DevOps Center', team: 24, established: '2021', address: 'Blue Area, Islamabad' },
  { id: 'dubai',     city: 'Dubai',     country: 'UAE',        role: 'Middle East Office',    team: 12, established: '2022', address: 'DIFC, Dubai' },
  { id: 'london',    city: 'London',    country: 'UK',         role: 'Europe Sales Office',   team: 8,  established: '2023', address: 'Canary Wharf, London' },
  { id: 'toronto',   city: 'Toronto',   country: 'Canada',     role: 'North America Office',  team: 10, established: '2024', address: 'Financial District, Toronto' },
];

// ─── TESTIMONIALS ─────────────────────────────────────
export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'CTO, HealthBridge Inc.',
    review: 'Lazy Developer transformed our legacy healthcare platform into a modern, AI-powered system in under 4 months. The quality of code and architecture thinking is genuinely enterprise-level.',
    rating: 5,
    avatar: null,
    company: 'HealthBridge',
  },
  {
    id: 2,
    name: 'Ahmed Al-Rashidi',
    role: 'Founder, FinStack Dubai',
    review: 'We needed a fintech platform that could handle regulatory compliance across 3 countries. Their team delivered a flawless solution — on time, within budget, and with exceptional support.',
    rating: 5,
    avatar: null,
    company: 'FinStack',
  },
  {
    id: 3,
    name: 'Emma Thornton',
    role: 'Head of Product, EduLearn UK',
    review: 'The LMS they built for us serves 200,000 students. Their AI-driven recommendation engine improved course completion rates by 40%. Absolutely outstanding team.',
    rating: 5,
    avatar: null,
    company: 'EduLearn',
  },
  {
    id: 4,
    name: 'James Okafor',
    role: 'CEO, LogiTrack Africa',
    review: 'From fleet tracking to warehouse AI — they built our entire logistics platform from scratch. Their DevOps setup means we have 99.98% uptime. Incredible work.',
    rating: 5,
    avatar: null,
    company: 'LogiTrack',
  },
];

// ─── CAREERS ──────────────────────────────────────────
export const careersData = [
  { id: 1, title: 'Senior React Developer',     dept: 'Engineering',  type: 'Full-time', location: 'Lahore / Remote',    experience: '3-5 years' },
  { id: 2, title: 'AI/ML Engineer',             dept: 'AI Research',  type: 'Full-time', location: 'Lahore / Remote',    experience: '2-4 years' },
  { id: 3, title: 'DevOps Engineer',            dept: 'Infrastructure', type: 'Full-time', location: 'Islamabad / Remote', experience: '3+ years' },
  { id: 4, title: 'Product Designer (UI/UX)',   dept: 'Design',       type: 'Full-time', location: 'Remote Worldwide',   experience: '2-5 years' },
  { id: 5, title: 'React Native Developer',     dept: 'Mobile',       type: 'Full-time', location: 'Karachi / Remote',   experience: '2-4 years' },
  { id: 6, title: 'Full-Stack Intern',          dept: 'Engineering',  type: 'Internship', location: 'Lahore',             experience: 'Fresh' },
];

// ─── EVENTS ───────────────────────────────────────────
export const eventsData = [
  { id: 1, title: 'AI & LLM Summit 2026',           date: '2026-07-15', location: 'Lahore, Pakistan', type: 'Conference',  seats: 200, desc: 'A full-day summit on large language models, AI agents, and enterprise AI adoption.', color: '#2563EB' },
  { id: 2, title: 'DevConnect Hackathon',            date: '2026-08-05', location: 'Virtual',          type: 'Hackathon',   seats: 500, desc: '48-hour build sprint — prizes worth $10,000. Open to all developers globally.', color: '#10B981' },
  { id: 3, title: 'Startup Tech Bootcamp',           date: '2026-09-01', location: 'Dubai, UAE',       type: 'Bootcamp',    seats: 80,  desc: '3-day intensive bootcamp for startup CTOs and technical co-founders.', color: '#8B5CF6' },
];

// ─── FAQ ──────────────────────────────────────────────
export const faqData = [
  { q: 'How long does it take to build a web application?', a: 'A typical MVP takes 6–12 weeks depending on complexity. We provide a detailed timeline after the discovery phase. Enterprise projects usually span 3–6 months.' },
  { q: 'Do you offer dedicated development teams?', a: 'Yes. We provide fully dedicated teams — including senior engineers, designers, QA, and a project manager — assigned exclusively to your product.' },
  { q: 'What is your pricing model?', a: 'We offer fixed-price projects for well-defined scopes and time & material billing for ongoing or evolving requirements. Retainer packages are also available.' },
  { q: 'Can you maintain and support the product after launch?', a: 'Absolutely. We offer 24/7 maintenance contracts, SLA-backed support plans, and dedicated on-call engineers for production issues.' },
  { q: 'Do you sign NDAs and IP agreements?', a: 'Yes. All client engagements are covered by mutual NDAs. All intellectual property developed for you is fully owned by you upon project completion.' },
  { q: 'Which industries do you specialize in?', a: 'We have deep domain expertise in HealthTech, FinTech, EdTech, Logistics, Real Estate, and E-Commerce — with teams who understand the specific regulatory and compliance needs of each.' },
  { q: 'Do you offer AI integration for existing products?', a: 'Yes. We can integrate AI capabilities — including RAG systems, LLM APIs, AI agents, and ML pipelines — into your existing platforms without a full rewrite.' },
];
