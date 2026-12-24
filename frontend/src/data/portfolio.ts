/**
 * Central portfolio data — PARTH — THE SERIES
 * A cinematic, streaming-inspired portfolio for Parth Mishra:
 * AI / ML Engineer & Full-Stack Systems Specialist (VIT Bhopal Batch 2027 | 8.70 CGPA).
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Parth Mishra',
  displayName: 'Parth Mishra',
  firstName: 'PARTH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A MISHRA ORIGINAL',
  role: 'AI & Machine Learning Engineer | Full-Stack Systems',
  tagline: ['Agentic AI', 'Vector Search & LLMs', 'Full-Stack Systems', 'VIT Bhopal (8.70 CGPA)'],
  intro:
    'A Computer Science Engineering student specializing in AI & Machine Learning at VIT Bhopal University (CGPA 8.70). Building low-latency AI architectures, in-memory HNSW vector search engines, and resilient full-stack systems with Python, FastAPI, React, TypeScript, and Docker.',
  location: 'Kanpur, UP • Bhopal, MP, India',
  email: 'parthmishra9942@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/parth-mishra-4b7578242',
    github: 'https://github.com/parthmishra9942',
  },
  resumePdf: '/assets/Parth_Mishra_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Parth Mishra',
  },
  interests: ['Agentic AI', 'Vector search and RAG', 'Backend reliability'],
};

export const education = [
  {
    school: 'VIT Bhopal University',
    place: 'Bhopal, MP',
    degree: 'Bachelor of Technology — Computer Science & Engineering (AI/ML)',
    period: '2023 – 2027',
    score: 'CGPA 8.70',
  },
  {
    school: 'Senior Secondary Schooling',
    place: 'Kanpur, Uttar Pradesh',
    degree: 'CBSE — Computer Science, Mathematics & Physics',
    period: '2021 – 2023',
    score: 'First Division with Distinction',
  },
];

export const experience = [
  {
    company: 'Craftedge Academy',
    role: 'Front-End Developer Intern',
    place: 'Remote',
    period: 'Oct 2025 – Apr 2026',
    points: [
      'Built responsive, cross-browser UI components for live client pages, turning design mockups into production HTML, CSS and JavaScript, with QA sign-off across all target browsers.',
      'Shipped approved features into a live production codebase with zero regressions through Git and team code review.',
      'Fixed cross-browser layout and styling issues to keep the UI consistent on modern browsers.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  posterImage?: string;
  previewGif?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'vectordb',
    title: 'VectorDB (HNSW)',
    year: '2026',
    genre: 'Systems • AI Search • Algorithms',
    logline: 'An open-source vector database I ported, benchmarked and studied: HNSW and KD-Tree search plus a RAG loop with Ollama.',
    stack: ['Python', 'Flask', 'NumPy', 'HNSW', 'KD-Tree', 'Ollama'],
    build: [
      'Ported and studied an open-source vector database in Python (Flask, NumPy, Ollama) and wrote my own benchmark on 2,000 clustered 768-dim embeddings: HNSW 6 ms vs 43 ms brute force (about 7x), recall@10 of 1.00.',
      'This is not my own from-scratch build: I ran it, benchmarked it and learned how HNSW, KD-Tree and the RAG loop work.',
    ],
    features: [
      'HNSW and KD-Tree indexes compared with brute force',
      'RAG loop with nomic-embed-text embeddings and Ollama',
      'Flask endpoints: /insert, /search, /benchmark',
      'PCA dashboard of the vector space',
    ],
    metrics: [
      { value: '~7x', label: 'faster than brute force (6 ms vs 43 ms)' },
      { value: '1.00', label: 'recall@10 in my benchmark' },
      { value: '2,000', label: 'clustered 768-dim embeddings tested' },
      { value: 'Ported', label: 'open-source project I ran and studied' },
    ],
    github: 'https://github.com/parthmishra9942/vectordb-python',
    posterImage: '/assets/projects/vectordb-poster.jpg',
    previewGif: '/assets/projects/vectordb-demo.gif',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'voicecart',
    title: 'VoiceCart',
    year: '2026',
    genre: 'Client-Side AI • Speech NLU • PWA',
    logline: 'A voice shopping-list PWA: say what you need, in English or Hinglish, and it works offline.',
    stack: ['Web Speech API', 'JavaScript', 'Service Workers', 'PWA'],
    build: [
      'Built a voice shopping-list PWA in JavaScript using the Web Speech API and service workers, so it keeps working offline.',
      'Wrote a rule-based parser for English and Hinglish commands and three recommendation engines. There is no backend, so nothing syncs between devices.',
    ],
    features: [
      'Speech turned into items and quantities by a rule-based parser (no AI model)',
      'English and Hinglish commands',
      'Offline-first PWA with service workers',
      'Three recommendation engines',
    ],
    metrics: [
      { value: 'Offline', label: 'works without internet' },
      { value: 'EN + Hinglish', label: 'rule-based parser' },
      { value: '3', label: 'recommendation engines' },
      { value: 'No backend', label: 'runs in the browser' },
    ],
    github: 'https://github.com/parthmishra9942/voicecart',
    posterImage: '/assets/projects/voicecart-poster.jpg',
    previewGif: '/assets/projects/voicecart-demo.gif',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'aimealtracker',
    title: 'AIMealTracker',
    year: '2026',
    genre: 'LLMs • Nutrition • Web',
    logline: 'Type what you ate in plain language and get structured macros, tuned for Indian vegetarian home cooking.',
    stack: ['Claude API', 'React', 'Vite', 'JavaScript'],
    build: [
      'Built a React and Vite app that turns free-text Indian vegetarian meals into structured JSON macros using the Claude API (claude-sonnet-4-5).',
      'Wrote prompts that use home-cooking portion sizes instead of generic USDA values. Macros are model estimates, not lab values.',
    ],
    features: [
      'Free-text meals such as 2 roti, dal tadka, paneer bhurji',
      'Structured JSON macros per item and total',
      'Prompts encode Indian home-cooking portions, not generic USDA',
      'No backend: the browser calls the API directly',
    ],
    metrics: [
      { value: 'JSON', label: 'structured macros per item' },
      { value: 'No backend', label: 'runs in the browser' },
      { value: 'Indian', label: 'home-cooking portion sizes' },
      { value: 'Claude', label: 'claude-sonnet-4-5 via API' },
    ],
    github: 'https://github.com/parthmishra9942/Ai-Meal-Tracker',
    posterImage: '/assets/projects/aimealtracker-poster.jpg',
    previewGif: '/assets/projects/aimealtracker-demo.gif',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'antigravity-fleet',
    title: 'Autonomous Job-Hunt Pipeline',
    year: '2026',
    genre: 'Multi-Agent • Systems Automation • DevOps',
    logline: 'A Python pipeline that finds jobs, filters them, screens them with an LLM, tailors a resume and emails the application, with my approval before anything is sent.',
    stack: ['Python 3.12', 'IMAP/SMTP', 'XeTeX', 'SQLite'],
    build: [
      'Built a Python pipeline that finds roles, filters them with rules, screens the survivors with an LLM, builds a tailored resume with XeTeX and emails the application, tracked in SQLite.',
      'Added guard rails: duplicate checks, an approval step before sending, and no stored passwords.',
    ],
    features: [
      'Cheap rule-based filters run before any LLM call',
      'Tailored resume built per role',
      'Applications and outcomes tracked in SQLite',
      'Nothing is sent without my approval',
    ],
    metrics: [
      { value: 'Python 3.12', label: 'IMAP/SMTP, XeTeX, SQLite' },
      { value: 'Rules first', label: 'filters run before LLM screening' },
      { value: 'Approval', label: 'nothing goes out without my sign-off' },
      { value: '1', label: 'tailored resume built per role' },
    ],
    github: 'https://github.com/parthmishra9942/my-job-search',
    posterImage: '/assets/projects/forge-demo.gif',
    previewGif: '/assets/projects/forge-demo.gif',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'oracle-agentic-ai',
    title: 'Oracle Certified Agentic AI',
    org: 'Oracle University (ID: 103546830AAI26OFA)',
    detail: 'Certified Foundations Associate in Agentic AI (September 2026) — Autonomous agent workflows, multi-agent reasoning, and orchestration.',
    laurel: 'Industry Certified',
    link: '/assets/certificates/Oracle_Agentic_AI_Parth_Mishra.pdf',
  },
  {
    id: 'competitive-coding',
    title: '300+ Problems Solved',
    org: 'LeetCode • GeeksforGeeks • HackerRank',
    detail: 'Solved 300+ algorithmic problems across Data Structures & Algorithms (Two Pointers, Graphs, Dynamic Programming, Trees).',
    laurel: 'Algorithmic Grit',
    link: 'https://leetcode.com/u/parth213g',
  },
  {
    id: 'academic-standing',
    title: '8.70 CGPA',
    org: 'VIT Bhopal University',
    detail: 'Top percentile academic standing in B.Tech Computer Science & Engineering (AI/ML specialization).',
    laurel: 'Academic Excellence',
    link: '/assets/Parth_Mishra_Resume.pdf',
  },
  {
    id: 'harvard-cs50-ai',
    title: 'CS50 AI with Python',
    org: 'Harvard University (CS50)',
    detail: 'Completed rigorous curriculum covering Graph Search, Reinforcement Learning, Neural Networks, and NLP. Verified credential.',
    laurel: 'Harvard Credential',
    link: 'https://cs50.harvard.edu/certificates/3e7e245a-5d02-4e80-ac1f-375fd52c3581',
  },
  {
    id: 'umichigan-ml',
    title: 'Applied Machine Learning',
    org: 'University of Michigan (Coursera)',
    detail: 'Advanced evaluation metrics, scikit-learn pipelines, model regularization, and supervised/unsupervised architectures. Verified credential.',
    laurel: 'University of Michigan',
    link: 'https://www.coursera.org/verify/G1Q6ZYPKPWP4',
  },
];

export type Certification = { issuer: string; name: string; link: string; credentialId?: string };

export const certifications: Certification[] = [
  { issuer: 'Oracle', name: 'Oracle Certified Foundations Associate – Agentic AI', link: '/assets/certificates/Oracle_Agentic_AI_Parth_Mishra.pdf', credentialId: '103546830AAI26OFA' },
  { issuer: 'Harvard', name: "CS50's Introduction to Artificial Intelligence with Python", link: 'https://cs50.harvard.edu/certificates/3e7e245a-5d02-4e80-ac1f-375fd52c3581', credentialId: '3e7e245a-5d02-4e80-ac1f-375fd52c3581' },
  { issuer: 'UMichigan', name: 'Applied Machine Learning in Python (Coursera)', link: 'https://www.coursera.org/verify/G1Q6ZYPKPWP4', credentialId: 'G1Q6ZYPKPWP4' },
  { issuer: 'LeetCode', name: '300+ Solved Algorithmic Badge & Profile', link: 'https://leetcode.com/u/parth213g' },
  { issuer: 'HackerRank', name: 'Problem Solving & Python Gold Badges', link: 'https://www.hackerrank.com/profile/parthmishra9942' },
  { issuer: 'VIT Bhopal', name: 'B.Tech CSE (AI/ML) – 8.70 CGPA Honor Roll & Resume', link: '/assets/Parth_Mishra_Resume.pdf' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Agentic AI • Vector Search • LLMs',
    skills: [
      { name: 'Agentic AI', mono: 'Ag', note: 'Oracle Certified' },
      { name: 'LangGraph', mono: 'Lg' },
      { name: 'VectorDB (HNSW)', mono: 'Vc', note: 'Ported and studied' },
      { name: 'RAG Pipelines', mono: 'Rg' },
      { name: 'Claude & Gemini APIs', mono: 'Ll' },
      { name: 'Ollama & Local LLMs', mono: 'Ol' },
      { name: 'PyTorch', mono: 'Pt' },
      { name: 'Prompt Engineering', mono: 'Pe' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'C++', mono: 'C+' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Systems',
    subtitle: 'High-throughput APIs & microservices',
    skills: [
      { name: 'FastAPI', mono: 'Fa', note: 'Primary' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Microservices', mono: 'Ms' },
      { name: 'WebSockets', mono: 'Ws' },
      { name: 'Asyncio & Concurrency', mono: 'As' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    subtitle: 'Reactive, fluid & accessible interfaces',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Framer Motion', mono: 'Fm' },
      { name: 'Web Speech API', mono: 'Sp' },
      { name: 'PWA', mono: 'Pw' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Relational, Document & Vector',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'SQLite', mono: 'Sl' },
      { name: 'Vector Databases', mono: 'Vb' },
      { name: 'Redis', mono: 'Rd' },
      { name: 'IndexedDB', mono: 'Id' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'Core engineering bedrock',
    skills: [
      { name: 'DSA (300+ Solved)', mono: 'Ds', note: 'LeetCode' },
      { name: 'System Design', mono: 'Sd' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'Computer Networks', mono: 'Cn' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'Agentic AI': ['Oracle Certified Foundations Associate – Agentic AI', 'Autonomous Job-Hunt Pipeline'],
  'VectorDB (HNSW)': ['VectorDB ported and benchmarked (HNSW about 7x faster than brute force)'],
  Python: ['VectorDB benchmark', 'Job-Hunt Pipeline', 'CS50 AI with Python'],
  FastAPI: ['AI Portfolio and Recruiter Assistant', 'Eve Diagnostic Booking Service'],
  React: ['AI Meal Tracker', 'AI Portfolio frontend'],
  TypeScript: ['VoiceCart on-device assistant', 'Live Portfolio'],
  'DSA (300+ Solved)': ['LeetCode 300+ problems solved', 'Algorithms & Data Structures'],
  'Claude & Gemini APIs': ['AIMealTracker multi-modal food parsing'],
  PostgreSQL: ['Eve Diagnostic Booking Service', 'Insta Insights'],
  'Tailwind CSS': ['Portfolio UI'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2023',
    synopsis: 'Rigorous preparatory years in Kanpur, UP — building mastery across Mathematics, Physics, and foundational algorithms.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Roots & Problem Solving',
        description: 'Deep-dive into mathematics, logic, and analytical reasoning in Kanpur, culminating in admission to VIT Bhopal Computer Science (AI/ML).',
        tags: ['Mathematics', 'Core Logic', 'Kanpur'],
        runtime: '2021 – 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: AI & The Algorithmic Grind',
    period: '2023 – 2025',
    synopsis: 'B.Tech CSE in Artificial Intelligence & Machine Learning at VIT Bhopal University, conquering 300+ LeetCode problems.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The AI Engineer Takes Shape',
        description: 'B.Tech in Artificial Intelligence & Machine Learning at VIT Bhopal University, achieving a standout 8.70 CGPA.',
        tags: ['VIT Bhopal', 'AI/ML', 'CGPA 8.70'],
        runtime: '2023 – Present',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The 300+ LeetCode Odyssey',
        description: 'Daily grinding through Two Pointers, Dynamic Programming, Graphs, and Tree algorithms on LeetCode and HackerRank.',
        tags: ['300+ LeetCode', 'DSA', 'Problem Solving'],
        runtime: 'Continuous',
        palette: jade,
      },
      {
        code: 'S02 E03',
        title: 'The Harvard & Michigan Credentials',
        description: 'Completed Harvard University CS50 AI with Python and University of Michigan Applied Machine Learning.',
        tags: ['Harvard CS50', 'UMichigan', 'Deep Learning'],
        runtime: 'Certifications',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Building the Originals',
    period: '2025 – 2026',
    synopsis: 'Building full-stack and AI projects: a recruiter assistant, a booking service, vector search with RAG, and an automated job-hunt pipeline.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Vector Search from First Principles',
        description: 'Ported and benchmarked an open-source vector database: HNSW about 7x faster than brute force (6 ms vs 43 ms) at recall@10 of 1.00.',
        tags: ['HNSW', 'Vector Search', 'Python'],
        runtime: 'Core Project',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'VoiceCart: Zero-Latency Client NLU',
        description: 'Built a 100% on-device voice shopping assistant running fully client-side with deterministic rule-based NLU and zero telemetry.',
        tags: ['Web Speech', 'React', 'Offline PWA'],
        runtime: 'Production PWA',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'Oracle Certified Agentic AI',
        description: 'Earned Oracle Certified Foundations Associate in Agentic AI (Sept 2026), covering agentic AI fundamentals.',
        tags: ['Oracle Certified', 'Agentic AI'],
        runtime: 'Sept 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'The Autonomous Fleet',
    period: '2026 – Present',
    synopsis: 'Deploying real-time multi-agent systems and competing in campus placement drives.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Autonomous Job-Hunt Pipeline',
        description: 'Built a Python pipeline that filters jobs with rules, screens them with an LLM, tailors a resume and emails applications with my approval.',
        tags: ['Multi-Agent', 'FastAPI', 'Automation'],
        runtime: 'Active Live',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'Placement Season & Beyond',
        description: 'Tackling Tier-1 engineering opportunities at Deloitte (7.6 LPA), top AI startups, and high-scale tech firms.',
        tags: ['Placements', 'Tier-1 SDE', 'Engineering Impact'],
        runtime: 'Now Streaming',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Search and RAG', title: 'VectorDB (HNSW)', detail: 'Ported and benchmarked: about 7x faster than brute force, recall@10 of 1.00', palette: crimson },
  { label: 'Industry Credential', title: 'Oracle Agentic AI', detail: 'Certified Foundations Associate (Sept 2026)', palette: ocean },
  { label: 'On-Device AI', title: 'VoiceCart', detail: '100% on-device deterministic NLU • Zero telemetry PWA', palette: amber },
  { label: 'Academic Standing', title: '8.70 CGPA', detail: 'B.Tech CSE (AI/ML) @ VIT Bhopal University', palette: violet },
  { label: 'Algorithmic Grit', title: '300+ Solved', detail: 'LeetCode, GFG & HackerRank algorithmic problem solving', palette: jade },
  { label: 'Vision AI System', title: 'AIMealTracker', detail: 'Claude 3.5 Sonnet colloquial Indian meal macro parsing', palette: crimson },
  { label: 'Ivy League Rigor', title: 'Harvard CS50 AI', detail: 'CS50 Introduction to Artificial Intelligence with Python', palette: ocean },
  { label: 'Systems Automation', title: 'Job-Hunt Pipeline', detail: 'Rule filters, LLM screening and tailored resumes, with my approval', palette: amber },
  { label: 'Primary Language', title: 'Python & TypeScript', detail: 'High-throughput async backends & reactive modern web', palette: violet },
  { label: 'Ready to Deploy', title: 'Placement Ready', detail: 'Targeting high-impact Software & AI Engineering roles', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education & Honors',
    title: 'B.Tech · AI & ML',
    lines: ['VIT Bhopal University (Batch 2023–2027)', 'Academic Standing: CGPA 8.70 / 10.0'],
    chips: ['CGPA 8.70', 'VIT Bhopal', 'Batch 2027'],
  },
  {
    kicker: 'Flagship Systems',
    title: 'Built from First Principles',
    lines: ['VectorDB: ported and benchmarked HNSW vector search (about 7x faster than brute force)', 'VoiceCart: offline voice shopping-list PWA', 'AIMealTracker: Indian meals to structured macros with the Claude API'],
    chips: ['HNSW Search', 'Voice NLU', 'Claude 3.5', 'FastAPI'],
  },
  {
    kicker: 'Credentials',
    title: 'Industry & Global Certifications',
    lines: ['Oracle Certified Foundations Associate in Agentic AI (Sept 2026)', 'CS50 AI with Python — Harvard University', 'Applied Machine Learning in Python — University of Michigan'],
    chips: ['Oracle Agentic AI', 'Harvard CS50', 'UMichigan'],
  },
  {
    kicker: 'Algorithmic Rigor',
    title: '300+ Solved',
    lines: ['Active competitive programmer on LeetCode, GFG, and HackerRank', 'Focus on Graphs, Dynamic Programming, Two Pointers, and Trees'],
    chips: ['LeetCode 300+', 'Two Pointers', 'Graphs', 'DP'],
  },
  {
    kicker: 'Autonomous Automation',
    title: 'Job-Hunt Pipeline',
    lines: ['Python pipeline with rule filters before LLM screening', 'Tailored resume per role, emailed with my approval'],
    chips: ['Multi-Agent', 'Zero-Auth', 'Real-Time Telemetry'],
  },
  {
    kicker: 'Current Mission',
    title: 'Ready to Deploy',
    lines: ['Looking for high-impact Software Engineering & AI/ML opportunities', 'Available for immediate internship & FTE placement'],
    chips: ['SDE', 'AI/ML Engineer', 'Full-Stack'],
  },
];

export type ProfileId = 'parth' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'parth',
    name: 'Parth',
    blurb: 'The full cinematic series in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, 8.70 CGPA, metrics & core stack first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'VectorDB HNSW, architecture & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Founder / Creative',
    blurb: 'Vision, story arc & problem solving first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • VIT Bhopal (8.70 CGPA)', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Flagship Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 Highlights & Achievements', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download PDF', palette: violet },
};
