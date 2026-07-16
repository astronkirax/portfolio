// Single source of truth for all portfolio content.
// Superset merge of the previous Astro site, portfolio.html, and resume.html.

export const profile = {
  name: 'Sai Karthik Karra',
  title: 'AI & Agentic Workflow Specialist',
  tagline: 'I build AI products — from idea to deployment.',
  badge: 'AI Developer & Agentic Workflow Engineer',
  email: 'athreyasa007@gmail.com',
  phone: '+91 7569859456',
  phoneHref: 'tel:+917569859456',
  linkedin: 'https://www.linkedin.com/in/saikarthik-karra/',
  github: 'https://github.com/astronkirax',
  location: 'Chennai, India',
  resume: 'resume.html',
};

// Roles cycled by the hero typewriter animation.
export const roles = [
  'AI & Agentic Workflow Specialist',
  'LLM & RAG Engineer',
  'Multi-Agent Systems Builder',
  'Cloud & DevOps Engineer',
];

export const stats = [
  { value: '5+', label: 'Projects Delivered' },
  { value: '3', label: 'Live Products' },
  { value: '99.9%', label: 'Uptime Achieved' },
];

export const currentRole = {
  role: 'AI Developer',
  company: 'Satori XR',
  companyUrl: 'https://satorixr.ai/',
  period: 'Dec 2025 – Present',
  summary:
    'Architecting the Agentic AI platform powering interactive 3D product experiences — designing multi-agent systems and LLM-powered applications that serve thousands of users.',
};

export const about = {
  lead: 'I build AI products — from idea to deployment.',
  paragraphs: [
    "Currently leading the AI platform at Satori XR, where I design multi-agent systems and LLM-powered applications that serve thousands of users. I've built and shipped AI solutions across legal tech, edtech, 3D product platforms, and resume automation — handling everything from architecture and LLM integration to cloud deployment and monitoring.",
    'My stack: Python, FastAPI, LangChain, OpenAI/Claude/Gemini APIs, RAG pipelines, Docker, Kubernetes, AWS & Azure. I specialize in agentic AI workflows, multi-agent orchestration, and turning complex AI ideas into reliable, production-ready software.',
    'I own the full AI project lifecycle from prototyping and prompt engineering to cloud deployment and monitoring. If you need an AI developer who can build it, deploy it, and make it work — let’s talk.',
  ],
  languages: [
    { name: 'English', level: 'Proficient' },
    { name: 'Telugu', level: 'Native' },
    { name: 'Hindi', level: 'Basic' },
  ],
  interests: ['Tech & Finance', 'Podcasts & Music', 'Cricket', 'Editing & Design'],
};

export const services = [
  {
    title: 'Agentic AI Workflows',
    desc: 'Multi-agent orchestration, autonomous task execution, ReAct agents, tool-calling agents, planning & reasoning systems.',
    deliverables: 'Agent architecture, orchestration layer, tool integrations, production deployment',
  },
  {
    title: 'LLM Integration',
    desc: 'OpenAI, Claude, Gemini API integration. Prompt engineering, function calling, streaming responses, token optimization.',
    deliverables: 'API integration, prompt library, cost optimization report, monitoring dashboard',
  },
  {
    title: 'RAG Pipelines',
    desc: 'Retrieval-Augmented Generation systems, vector databases, document processing, semantic search, knowledge bases.',
    deliverables: 'Ingestion pipeline, vector store setup, search API, evaluation metrics',
  },
  {
    title: 'AI Chatbots & Assistants',
    desc: 'Custom conversational agents, domain-specific AI assistants, customer support bots, internal productivity tools.',
    deliverables: 'Custom bot, knowledge base, conversation flows, analytics integration',
  },
  {
    title: 'Backend & API Development',
    desc: 'FastAPI backends, MongoDB/MySQL databases, RESTful APIs, webhook integrations, scalable microservices.',
    deliverables: 'API design, database schema, auth system, deployment-ready backend',
  },
  {
    title: 'Cloud Deployment & DevOps',
    desc: 'AWS & Azure deployment, Docker/Kubernetes, CI/CD pipelines, monitoring, auto-scaling, production-grade infrastructure.',
    deliverables: 'Infrastructure setup, CI/CD pipeline, monitoring, auto-scaling config',
  },
];

// Skill meters — `dots` is proficiency out of 10, `level` drives the badge color.
// NOTE: these levels/years are sensible defaults — edit them to match your
// real proficiency any time (levels: Expert | Advanced | Intermediate | Learning).
export const skills = [
  {
    group: 'AI & LLM',
    items: [
      { name: 'Agentic AI', level: 'Advanced', years: '1 yr', dots: 8 },
      { name: 'Prompt Engineering', level: 'Advanced', years: '1 yr', dots: 8 },
      { name: 'LangChain', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'OpenAI API', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'Claude API', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'RAG', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'Embeddings', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'Vector DBs', level: 'Advanced', years: '1 yr', dots: 7 },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Python', level: 'Advanced', years: '3 yr', dots: 8 },
      { name: 'FastAPI', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'REST APIs', level: 'Advanced', years: '2 yr', dots: 7 },
      { name: 'MongoDB', level: 'Intermediate', years: '1 yr', dots: 6 },
      { name: 'MySQL', level: 'Intermediate', years: '2 yr', dots: 6 },
      { name: 'Node.js', level: 'Intermediate', years: '1 yr', dots: 6 },
      { name: 'WebSockets', level: 'Intermediate', years: '1 yr', dots: 5 },
      { name: 'Next.js', level: 'Learning', years: '< 1 yr', dots: 4 },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'Docker', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'AWS', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'GitHub Actions', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'CI/CD', level: 'Advanced', years: '1 yr', dots: 7 },
      { name: 'Kubernetes', level: 'Intermediate', years: '1 yr', dots: 6 },
      { name: 'Azure', level: 'Intermediate', years: '1 yr', dots: 6 },
      { name: 'Jenkins', level: 'Intermediate', years: '1 yr', dots: 6 },
      { name: 'Ansible', level: 'Learning', years: '< 1 yr', dots: 5 },
    ],
  },
  {
    group: 'Data & ML',
    items: [
      { name: 'Pandas', level: 'Advanced', years: '2 yr', dots: 7 },
      { name: 'NumPy', level: 'Advanced', years: '2 yr', dots: 7 },
      { name: 'Machine Learning', level: 'Intermediate', years: '2 yr', dots: 6 },
      { name: 'Scikit-learn', level: 'Intermediate', years: '2 yr', dots: 6 },
      { name: 'Data Analytics', level: 'Intermediate', years: '2 yr', dots: 6 },
      { name: 'Tableau', level: 'Learning', years: '1 yr', dots: 5 },
    ],
  },
];

export const experience = [
  {
    role: 'AI Developer',
    company: 'Satori XR',
    companyUrl: 'https://www.satorixr.ai/',
    period: 'Dec 2025 – Present',
    location: 'Chennai',
    points: [
      'Architected the Agentic AI platform powering interactive 3D product experiences, cutting manual content effort by 60%',
      'Built multi-agent pipelines with tool-calling, ReAct reasoning, and orchestrated workflows serving 10K+ interactions',
      'Integrated OpenAI, Claude, and Gemini APIs with optimized prompt engineering, reducing token costs by 35%',
      'Shipped end-to-end AI features from prototype to production — testing, monitoring, and iterative improvement',
    ],
  },
  {
    role: 'Associate DevOps Engineer',
    company: 'Vunathi Technologies',
    companyUrl: 'https://www.vunathitech.in/',
    period: 'Jul 2025 – Nov 2025',
    location: 'Visakhapatnam',
    points: [
      'Deployed and managed Vunathi Capital and Novya applications on AWS with 99.9% uptime',
      'Built CI/CD pipelines using GitHub Actions and Jenkins, cutting deployment time from hours to under 10 minutes',
      'Configured AWS infrastructure (EC2, VPC, IAM, S3) with security best practices for production workloads',
      'Automated operational workflows, reducing manual intervention by 70% across environments',
    ],
  },
];

export const projects = [
  {
    title: 'Agentic AI Platform — Satori XR',
    desc: 'Building an agentic AI platform that powers interactive 3D product experiences using autonomous AI agents, LLM orchestration, and intelligent workflow automation.',
    tech: ['Agentic AI', 'LLM APIs', 'Python', 'Multi-Agent Systems', 'Cloud'],
    impact: '60% reduction in manual content creation, 10K+ autonomous interactions served',
    link: { label: 'Live', url: 'https://www.satorixr.ai/agentic-ai' },
  },
  {
    title: 'Liaison — AI-Powered Legal Intelligence',
    desc: 'Built the AI backend for a legal intelligence platform. Designed agentic workflows for document analysis, automated compliance checks, and AI-powered legal research with FastAPI and MongoDB.',
    tech: ['Next.js', 'AI Agents', 'FastAPI', 'MongoDB', 'LLM Integration'],
    impact: 'Automated document analysis pipeline processing 500+ legal documents',
    link: { label: 'Live', url: 'https://liaison.co.in/' },
  },
  {
    title: '5xFuture — AI-Enhanced Web Platform',
    desc: 'Developed an AI-integrated web platform with a custom AI mode enabling intelligent, context-aware user interactions. Designed the agentic workflow layer powering dynamic content generation and real-time AI assistance.',
    tech: ['AI Mode', 'Agentic AI', 'Web Development', 'LLM Integration'],
    impact: 'Real-time AI assistance layer serving dynamic, context-aware responses',
    link: { label: 'Live', url: 'https://5xfuture.in/' },
  },
  {
    title: 'Novya — AI-Powered Learning Platform',
    desc: 'Architected and deployed a personalized AI learning platform on Azure with containerized microservices. Automated CI/CD with GitHub Actions, Dockerized the full stack, and orchestrated with Kubernetes.',
    tech: ['Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'AI/ML'],
    impact: 'Fully containerized deployment with zero-downtime releases on Azure',
    link: { label: 'GitHub', url: 'https://github.com/astronkirax/novya_fullstack' },
  },
  {
    title: 'Rezumate — AI-Powered Resume Builder',
    desc: 'Built a full-stack AI resume platform that analyzes, scores, and optimizes resumes for ATS compatibility. Features smart AI analysis, keyword and impact scoring, 10+ premium recruiter-approved templates, and a 3-step workflow — upload or create from scratch, AI enhances keywords and bullet points, then export as polished PDF.',
    tech: ['AI/LLM', 'ATS Optimization', 'Resume Parsing', 'PDF Export', 'Full Stack', 'Template Engine'],
    impact: '12,000+ resumes built, 95% ATS pass rate, 3x more interview callbacks reported by users',
    link: null,
  },
];

export const education = [
  {
    degree: 'BTech — CSE (AI & ML)',
    school: 'Ideal Institute of Technology',
    period: '2021 – 2025',
    score: 'CGPA: 8.5',
  },
  {
    degree: 'Intermediate — MPC',
    school: 'Aditya Junior College',
    period: '2019 – 2021',
    score: 'Score: 93.1%',
  },
  {
    degree: 'Secondary Education (10th)',
    school: 'Aditya Talent School',
    period: '2018 – 2019',
    score: 'GPA: 10',
  },
];

export const certifications = [
  { name: 'Machine Learning with Python', issuer: 'edX' },
  { name: 'Programming using Python', issuer: 'HackerRank' },
  { name: 'Introduction to AI', issuer: 'Skill Up' },
];

// Factual, verifiable outcomes per engagement — no invented quotes.
export const impact = [
  {
    org: 'Satori XR',
    context: 'AI Platform',
    what: 'Architected the agentic AI platform — multi-agent pipelines with tool-calling and ReAct reasoning, integrating OpenAI/Claude/Gemini APIs.',
    metrics: [
      { value: '60%', label: 'less manual content effort' },
      { value: '10K+', label: 'autonomous interactions' },
      { value: '35%', label: 'lower token costs' },
    ],
  },
  {
    org: 'Vunathi Technologies',
    context: 'DevOps',
    what: 'Built CI/CD pipelines and AWS infrastructure for Vunathi Capital and Novya, with security best practices and automation.',
    metrics: [
      { value: '99.9%', label: 'uptime' },
      { value: '<10 min', label: 'deploy time (from hours)' },
      { value: '70%', label: 'less manual intervention' },
    ],
  },
  {
    org: 'Liaison',
    context: 'Legal Tech',
    what: 'Designed the AI backend and agentic document-analysis workflows with FastAPI and MongoDB for a legal intelligence platform.',
    metrics: [{ value: '500+', label: 'legal documents processed' }],
  },
];

// Tab registry — order + geometric glyph for the balkishan-style nav.
export const tabs = [
  { id: 'home', label: 'Home', glyph: '⌂' },
  { id: 'about', label: 'About', glyph: '◉' },
  { id: 'experience', label: 'Experience', glyph: '◈' },
  { id: 'skills', label: 'Skills', glyph: '◇' },
  { id: 'projects', label: 'Projects', glyph: '◧' },
  { id: 'services', label: 'Services', glyph: '◬' },
  { id: 'education', label: 'Education', glyph: '◲' },
  { id: 'contact', label: 'Contact', glyph: '◎' },
];
