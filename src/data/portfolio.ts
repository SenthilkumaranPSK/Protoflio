// Single source of truth for portfolio content (mirrors public/resume.pdf).
// Edit here; the section components only handle layout.

export const profile = {
  name: 'Senthilkumaran P',
  title: 'AI & Software Engineer',
  location: 'Salem, Tamil Nadu',
  email: 'senthil2005kumaran@gmail.com',
  phone: '+91 94437 26090',
  phoneHref: 'tel:+919443726090',
  github: 'https://github.com/SenthilkumaranPSK',
  linkedin: 'https://linkedin.com/in/senthilkumaran75',
  photo: '/senthil.jpg',
  resume: '/resume.pdf',
};

export type ProjectArt = 'finance' | 'billing' | 'rag' | 'mcp' | 'vision' | 'forecast' | 'travel';

/** One stage of a project's "how it works" pipeline. */
export interface FlowStep {
  label: string;
  sub: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  art: ProjectArt;
  tags: string[];
  github: string;
  live?: string;
  badge?: string;
  /** Input → core → output stages, rendered as an animated flow diagram. */
  flow: FlowStep[];
  highlights: string[];
  /** Short proof points shown as chips. Only facts from the resume / repo. */
  facts: string[];
}

export const projects: Project[] = [
  {
    id: 'aurexis',
    title: 'AUREXIS AI',
    subtitle: 'Multi-Agent Finance System',
    description: 'Specialised agents for portfolio analysis, monitoring & recommendations — fully local on Ollama.',
    art: 'finance',
    tags: ['FastAPI', 'Ollama', 'scikit-learn', 'Docker'],
    github: 'https://github.com/SenthilkumaranPSK/AUREXIS_AI',
    live: 'https://aurexis-ai.vercel.app',
    badge: 'IJIRT Paper',
    flow: [
      { label: 'Transactions', sub: 'portfolio + spend' },
      { label: 'Agent crew', sub: 'FastAPI orchestrator' },
      { label: 'Risk & forecast', sub: 'weighted scoring' },
      { label: 'Advice', sub: 'scenario-tested' },
    ],
    highlights: [
      'Designed specialised agents for portfolio analysis, transaction monitoring and personalised recommendations, coordinated over a FastAPI backend.',
      'Weighted risk scoring and time-series forecasting to evaluate financial stability, plus a scenario simulator for hypothetical decisions.',
      'Runs entirely on local inference via Ollama (deepseek-v2) — zero per-token API cost.',
      'Published as first author: “AUREXIS AI: A Cognitive AI-based System for Real-Time Financial Analysis and Decision Support”, IJIRT Vol. 12 Issue 12, May 2026.',
    ],
    facts: ['First-author paper', 'Local LLM · Ollama', 'Docker + GitHub Actions'],
  },
  {
    id: 'maestro',
    title: 'Maestro Billing',
    subtitle: 'GST Billing · In Production',
    description: 'Daily-production billing for a paying client: PDF invoices, 80mm receipts, WhatsApp delivery.',
    art: 'billing',
    tags: ['React', 'Fastify', 'Prisma', 'SQLite'],
    github: 'https://github.com/SenthilkumaranPSK/Maestro-billing',
    badge: 'Live Client',
    flow: [
      { label: 'Bill entry', sub: 'React 18 + Vite' },
      { label: 'GST engine', sub: 'integer paise' },
      { label: 'Audit log', sub: 'append-only' },
      { label: 'Delivery', sub: 'PDF · 80mm · WhatsApp' },
    ],
    highlights: [
      'GST-compliant billing system in daily production for a paying client — React 18, Vite, Tailwind, Fastify, Prisma and SQLite.',
      'Integer-based currency in paise with CGST/SGST whole-rupee reconciliation, eliminating floating-point errors.',
      'Append-only audit log that excludes cancelled bills from revenue; schema evolved across 18 Prisma migrations with zero data loss and automated daily backups.',
      'PDF invoices, 80mm thermal receipts and automatic WhatsApp delivery.',
    ],
    facts: ['Paying client', '18 migrations · 0 data loss', 'Daily backups'],
  },
  {
    id: 'rag',
    title: 'RAG Assistant',
    subtitle: 'Hybrid Retrieval + Reranking',
    description: 'Dense + BM25 search with cross-encoder reranking and query rewriting; every answer cited.',
    art: 'rag',
    tags: ['Chroma', 'BM25', 'Cross-encoder'],
    github: 'https://github.com/SenthilkumaranPSK/RAG-Chatbot',
    flow: [
      { label: 'Question', sub: 'query rewriting' },
      { label: 'Hybrid search', sub: 'Chroma + BM25' },
      { label: 'Rerank', sub: 'cross-encoder' },
      { label: 'Cited answer', sub: 'grounded' },
    ],
    highlights: [
      'Hybrid retrieval pipeline blending dense vector search (sentence-transformers + Chroma) with BM25 keyword matching, followed by cross-encoder reranking.',
      'Query rewriting and sentence-aware overlapping chunking (pdfplumber) to improve recall across long documents.',
      'Every answer is grounded in cited sources; runs fully locally except the generation call.',
    ],
    facts: ['Dense + sparse', 'Cross-encoder rerank', 'Cited sources'],
  },
  {
    id: 'fi-mcp',
    title: 'Fi MCP Agent',
    subtitle: 'Google ADK · Model Context Protocol',
    description: 'ADK agent on Fi Money’s MCP server exposing net worth, EPF, credit & mutual-fund tools.',
    art: 'mcp',
    tags: ['Google ADK', 'MCP', 'Gemini 2.0'],
    github: 'https://github.com/SenthilkumaranPSK/Finance-Chatbot-with-MCP',
    badge: 'National Shortlist',
    flow: [
      { label: 'User ask', sub: '“Am I on track?”' },
      { label: 'ADK agent', sub: 'Gemini 2.0 Flash' },
      { label: 'MCP tools', sub: 'streamable HTTP' },
      { label: 'Answer', sub: 'from live data' },
    ],
    highlights: [
      'Built a Google ADK agent connecting to Fi Money’s MCP server over streamable HTTP.',
      'Exposes net worth, credit report, EPF, mutual fund and bank transaction tools to Gemini 2.0 Flash.',
      'Shortlisted at national level — Google Agentic AI Day 2025.',
    ],
    facts: ['Google Agentic AI Day', 'MCP · streamable HTTP', 'Tool-calling agent'],
  },
  {
    id: 'nuclei',
    title: 'Nuclei Segmentation',
    subtitle: 'Classical CV vs U-Net',
    description: 'Benchmarked OpenCV watershed against U-Net on BBBC039 with Dice, IoU & instance F1.',
    art: 'vision',
    tags: ['PyTorch', 'OpenCV', 'FastAPI'],
    github: 'https://github.com/SenthilkumaranPSK/Biomedical-Image-Analysis',
    flow: [
      { label: 'Microscopy', sub: '16-bit · BBBC039' },
      { label: 'Normalise', sub: 'percentile' },
      { label: 'U-Net vs CV', sub: 'watershed seeds' },
      { label: 'Instances', sub: 'Dice · IoU · F1' },
    ],
    highlights: [
      'Benchmarked a classical OpenCV pipeline against a U-Net on BBBC039 (Broad Institute, 200 fluorescence images, official 100/50/50 split).',
      'Separated touching nuclei with distance-transform seeded watershed and a learned boundary channel; evaluated on Dice, IoU and instance-level F1 rather than misleading pixel accuracy.',
      'Percentile normalisation preserves dim nuclei across the 16-bit range; parameters grid-searched on train, reported on validation.',
      'Inference served through a FastAPI endpoint backing a live demo.',
    ],
    facts: ['Strict train/val split', 'Instance-level F1', 'FastAPI inference'],
  },
  {
    id: 'forecast',
    title: 'Demand Forecasting',
    subtitle: 'Model Registry & Forecast API',
    description: 'Versioned model registry on S3 + PostgreSQL behind an authenticated, rate-limited FastAPI.',
    art: 'forecast',
    tags: ['Prophet', 'PostgreSQL', 'AWS S3'],
    github: 'https://github.com/SenthilkumaranPSK/Sales-Demand-Predictor',
    flow: [
      { label: 'Sales history', sub: 'time series' },
      { label: 'Prophet', sub: 'confidence bands' },
      { label: 'Registry', sub: 'S3 + PostgreSQL' },
      { label: 'Forecast API', sub: 'auth · rate-limit' },
    ],
    highlights: [
      'Model registry storing artifacts in Amazon S3 with versioned metadata in PostgreSQL via SQLAlchemy 2.0.',
      'FastAPI service with API-key authentication, per-client rate limiting and structured JSON logs.',
      'Tested with pytest, Hypothesis property-based tests and mocked AWS.',
    ],
    facts: ['API-key auth', 'Rate limiting', 'Property-based tests'],
  },
  {
    id: 'travel',
    title: 'TravelGenie',
    subtitle: 'GenAI Trip Planner',
    description: 'Gemini-powered day-wise itineraries with live weather, geocoding and interactive maps.',
    art: 'travel',
    tags: ['Gemini', 'React', 'Leaflet'],
    github: 'https://github.com/SenthilkumaranPSK/AI-Smart-Travel-Agent',
    flow: [
      { label: 'Trip brief', sub: 'budget · style' },
      { label: 'Gemini', sub: 'context-aware' },
      { label: 'Live data', sub: 'weather · geocode' },
      { label: 'Map plan', sub: 'Leaflet → Maps' },
    ],
    highlights: [
      'Generates day-wise itineraries tailored to destination, budget and travel style with a context-aware Gemini assistant.',
      'Real-time weather, Nominatim geocoding and venue discovery through the Overpass API.',
      'Interactive Leaflet maps with a hand-off to Google Maps for turn-by-turn navigation.',
    ],
    facts: ['Live geodata', 'Interactive maps', 'Gemini planner'],
  },
];

export interface TimelineItem {
  period: string;
  role: string;
  org: string;
  kind: 'work' | 'education';
  tag: string;
  points: string[];
  stack: string[];
}

// Chronological (oldest → newest). The Experience section renders it newest-first as a git log.
export const timeline: TimelineItem[] = [
  {
    period: 'Aug 2024 – Sep 2024',
    role: 'Data Analyst Intern',
    org: 'Stack Queue',
    kind: 'work',
    tag: 'Internship',
    points: [
      'Profiled a 376-resort European ski dataset across 18 infrastructure and pricing features.',
      'Quantified distribution skew to flag outlier-driven variables ahead of modelling.',
      'Automated column typing and distribution analysis for all 13 numeric fields — histograms, KDE plots and boxplots.',
    ],
    stack: ['pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
  },
  {
    period: 'Jul 2025 – Aug 2025',
    role: 'AI & ML Intern',
    org: 'Apex Seekers Edtech',
    kind: 'work',
    tag: 'Internship',
    points: [
      'Built end-to-end ML pipelines in Python, pandas and scikit-learn: preprocessing, feature engineering, training and hyperparameter search.',
      'Ran comparative evaluation across multiple algorithm families to pick production candidates against task-appropriate metrics.',
    ],
    stack: ['Python', 'scikit-learn', 'pandas'],
  },
  {
    period: 'Jan 2026 – Jun 2026',
    role: 'AI Developer Intern',
    org: 'Python and Ladder (Uraikathai)',
    kind: 'work',
    tag: 'Internship',
    points: [
      'Built AI-assisted image and video generation pipelines with SDXL, img2img and ControlNet in ComfyUI on RunPod cloud GPUs.',
      'Researched character consistency and scene coherence through prompt orchestration under a human-in-the-loop evaluation framework.',
      'Contributed frontend development to the interactive fiction platform.',
    ],
    stack: ['SDXL', 'ControlNet', 'ComfyUI', 'RunPod'],
  },
  {
    period: 'Graduated May 2026',
    role: 'B.Tech, AI & Data Science',
    org: 'Dhirajlal Gandhi College of Technology',
    kind: 'education',
    tag: 'Degree',
    points: ['CGPA 7.85 / 10.', 'First-author IJIRT paper on AUREXIS AI published in the final year.', 'Salem, Tamil Nadu.'],
    stack: ['AI', 'Data Science', 'Research'],
  },
  {
    period: 'Jun 2026 – Present',
    role: 'Web & Software Developer',
    org: 'Freelance',
    kind: 'work',
    tag: 'Freelance',
    points: [
      'Shipped a GST-compliant billing system now in daily production for a paying client.',
      'Integer paise currency with CGST/SGST reconciliation; append-only audit log; 18 Prisma migrations with zero data loss.',
      'Built and deployed a company website for an IT services client.',
    ],
    stack: ['React 18', 'Fastify', 'Prisma', 'SQLite'],
  },
];

export interface Achievement {
  title: string;
  detail: string;
  tag: string;
  icon: 'google' | 'trophy' | 'aws' | 'paper';
  /** Shown on the back of the flip card. */
  story: string;
}

export const achievements: Achievement[] = [
  { title: 'Google Agentic AI Day 2025', detail: 'Hackathon', tag: 'National Shortlist', icon: 'google', story: 'Built the Fi MCP Financial Agent — a Google ADK agent calling Fi Money tools over MCP — and was shortlisted nationally.' },
  { title: 'Forest Fire Prevention Hackathon', detail: 'TN State Planning Commission', tag: '2nd Place', icon: 'trophy', story: 'Salem district-level hackathon run by the Tamil Nadu State Planning Commission — placed 2nd.' },
  { title: 'AI for Bharat', detail: 'AWS × Hack2Skill · Bedrock', tag: 'Recognition', icon: 'aws', story: 'Certificate of Recognition for a GenAI content summariser built on Amazon Bedrock.' },
];

export const certifications = [
  'IJIRT · First-author paper (Vol. 12, 2026)',
  'NPTEL Design Thinking — IIT Madras (Elite)',
  'Google Cloud Skill Badge — Multimodal RAG',
  'Machine Learning — LIVEWIRE',
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
const SIMPLE = 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons';

export type TechGroup = 'llm' | 'ml' | 'lang' | 'backend' | 'data' | 'infra';

export interface Tech {
  name: string;
  group: TechGroup;
  /** Full-colour logo URL. */
  icon?: string;
  /** Single-colour Simple Icons logo, tinted with `color` via CSS mask. */
  mono?: { src: string; color: string };
  /** Letter mark used when no logo exists on the icon CDNs. */
  mark?: string;
  darkInvert?: boolean;
}

const d = (path: string) => `${DEVICON}/${path}.svg`;
const si = (slug: string, color: string) => ({ src: `${SIMPLE}/${slug}.svg`, color });

export const techStack: Tech[] = [
  { name: 'Python', group: 'lang', icon: d('python/python-original') },
  { name: 'TypeScript', group: 'lang', icon: d('typescript/typescript-original') },
  { name: 'JavaScript', group: 'lang', icon: d('javascript/javascript-original') },
  { name: 'Gemini', group: 'llm', mono: si('googlegemini', '#8E75B2') },
  { name: 'Google ADK', group: 'llm', icon: d('googlecloud/googlecloud-original') },
  { name: 'MCP', group: 'llm', mark: 'MCP' },
  { name: 'Ollama', group: 'llm', mono: si('ollama', 'currentColor') },
  { name: 'Hugging Face', group: 'llm', mono: si('huggingface', '#FFB000') },
  { name: 'Chroma', group: 'llm', mark: 'CH' },
  { name: 'Streamlit', group: 'llm', icon: d('streamlit/streamlit-original') },
  { name: 'PyTorch', group: 'ml', icon: d('pytorch/pytorch-original') },
  { name: 'scikit-learn', group: 'ml', icon: d('scikitlearn/scikitlearn-original') },
  { name: 'OpenCV', group: 'ml', icon: d('opencv/opencv-original') },
  { name: 'pandas', group: 'ml', icon: d('pandas/pandas-original'), darkInvert: true },
  { name: 'NumPy', group: 'ml', icon: d('numpy/numpy-original') },
  { name: 'Jupyter', group: 'ml', icon: d('jupyter/jupyter-original') },
  { name: 'FastAPI', group: 'backend', icon: d('fastapi/fastapi-original') },
  { name: 'Fastify', group: 'backend', icon: d('fastify/fastify-original'), darkInvert: true },
  { name: 'React', group: 'backend', icon: d('react/react-original') },
  { name: 'Node.js', group: 'backend', icon: d('nodejs/nodejs-original') },
  { name: 'Tailwind', group: 'backend', icon: d('tailwindcss/tailwindcss-original') },
  { name: 'PostgreSQL', group: 'data', icon: d('postgresql/postgresql-original') },
  { name: 'SQLAlchemy', group: 'data', icon: d('sqlalchemy/sqlalchemy-original'), darkInvert: true },
  { name: 'SQLite', group: 'data', icon: d('sqlite/sqlite-original') },
  { name: 'Prisma', group: 'data', icon: d('prisma/prisma-original'), darkInvert: true },
  { name: 'AWS S3', group: 'data', icon: d('amazonwebservices/amazonwebservices-plain-wordmark'), darkInvert: true },
  { name: 'Docker', group: 'infra', icon: d('docker/docker-original') },
  { name: 'GitHub Actions', group: 'infra', icon: d('githubactions/githubactions-original') },
  { name: 'pytest', group: 'infra', icon: d('pytest/pytest-original') },
  { name: 'Vercel', group: 'infra', icon: d('vercel/vercel-original'), darkInvert: true },
];

export const techByName = (name: string) => techStack.find((t) => t.name === name);
