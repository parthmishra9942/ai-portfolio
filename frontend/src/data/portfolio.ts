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
    'A final-year Computer Science Engineering student specializing in AI & Machine Learning at VIT Bhopal University (CGPA 8.70). I build agentic AI workflows, vector search and reliable full-stack backends with Python, FastAPI, PostgreSQL, React and Docker, and I use Claude Code daily.',
  location: 'Bhopal, India • Open to remote, hybrid and on-site',
  email: 'parthmishra9942@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/parth-mishra-cse',
    github: 'https://github.com/parthmishra9942',
  },
  resumePdf: '/assets/Parth_Mishra_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Parth Mishra',
  },
  interests: ['Agentic AI workflows', 'Vector search (HNSW)', 'Reliable backend systems'],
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
    score: 'Senior Secondary, CBSE',
  },
];

export const experience = [
  {
    company: 'Craftedge Academy',
    role: 'Front-End Developer Intern',
    place: 'Bhopal, India / Remote',
    period: 'Oct 2025 – Apr 2026',
    points: [
      'Delivered responsive, cross-browser-compatible UI components for live client-facing pages by translating design mockups into production-ready HTML, CSS, and JavaScript, with QA sign-off across all target browsers.',
      'Shipped code changes into a live production codebase with no regressions by following Git-based version control and team code-review workflows.',
      'Resolved cross-browser layout and styling issues to keep the UI consistent across modern browsers.',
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
    logline: 'A Python vector database ported from a C++ tutorial, with HNSW, KD-Tree and brute-force indexes behind a small Flask API.',
    stack: ['Python', 'HNSW', 'KD-Tree', 'Flask', 'Ollama'],
    build: [
      'Ported a C++ vector database tutorial to Python and built three index types (HNSW, KD-Tree and brute force) that can be compared on the same data.',
      'Tuned HNSW search until recall on 20,000 clustered 16-dimensional synthetic vectors rose from 0.57 to 1.0, and wrote 27 tests. Embeddings come from local models through Ollama.',
    ],
    features: [
      'HNSW, KD-Tree and brute-force indexes side by side',
      'Recall measured against brute force on synthetic data',
      'Local embeddings through Ollama',
      'Flask API and 27 tests',
    ],
    metrics: [
      { value: '0.57 → 1.0', label: 'HNSW recall after tuning (synthetic data)' },
      { value: '20,000', label: 'clustered 16-dim test vectors' },
      { value: '3', label: 'index types compared' },
      { value: '27', label: 'tests' },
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
    genre: 'LLMs • Structured Output • HealthTech',
    logline: 'Describe a meal in plain English or Hinglish and get calories, protein, carbs and fat back as structured JSON from the Claude API.',
    stack: ['Claude API', 'React', 'Vite', 'Structured JSON'],
    build: [
      'Built a React and Vite app that sends a free-text meal description, such as "2 roti, dal, sabzi", to the Claude API and parses the structured JSON reply into items and macros.',
      'Added a daily totals view for calories, protein, carbohydrates and fat, with history kept in the browser.',
    ],
    features: [
      'Plain-English and Hinglish meal input',
      'Claude API structured JSON extraction',
      'Daily totals for calories, protein, carbs and fat',
      'Meal history stored locally in the browser',
    ],
    metrics: [
      { value: '4', label: 'macros tracked: calories, protein, carbs, fat' },
      { value: 'JSON', label: 'structured output from the Claude API' },
      { value: 'React', label: 'Vite front end' },
      { value: 'Local', label: 'history stays in the browser' },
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
    genre: 'Agentic AI • Automation • Human-in-the-loop',
    logline: 'A Python pipeline built with Claude Code that finds jobs, reads placement mail, tailors resumes and drafts applications. I approve every submission.',
    stack: ['Python', 'Claude Code', 'IMAP', 'LaTeX'],
    build: [
      'Built a pipeline that searches job boards, reads placement mail over IMAP, tailors resumes and drafts applications and outreach, using Claude Code throughout development.',
      'Designed it with a human in the loop: forms are filled but never submitted, and every email or message needs my approval of the exact text first.',
    ],
    features: [
      'Job search and de-duplication',
      'Placement-mail reader with a to-do list',
      'Resume tailoring from two master resumes',
      'Approval step before anything is sent or submitted',
    ],
    metrics: [
      { value: 'Human', label: 'approves every submission' },
      { value: 'IMAP', label: 'read-only mail access' },
      { value: '2', label: 'master resumes (AI and Full-Stack)' },
      { value: 'Claude Code', label: 'used to build it' },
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
    title: '227 Solved on LeetCode',
    org: 'LeetCode • 124-day streak',
    detail: '227 problems solved with a 124-day streak, working pattern by pattern: Two Pointers, Sliding Window, Prefix Sum, Binary Search, Trees and Graphs.',
    laurel: 'Algorithmic Grit',
    link: 'https://leetcode.com/u/parth213g',
  },
  {
    id: 'academic-standing',
    title: '8.70 CGPA',
    org: 'VIT Bhopal University',
    detail: 'CGPA 8.70 in B.Tech Computer Science & Engineering (AI/ML specialization), batch of 2027.',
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
  { issuer: 'LeetCode', name: 'LeetCode profile: 227 solved, 124-day streak', link: 'https://leetcode.com/u/parth213g' },
  { issuer: 'HackerRank', name: 'Problem Solving & Python Gold Badges', link: 'https://www.hackerrank.com/profile/parthmishra9942' },
  { issuer: 'VIT Bhopal', name: 'B.Tech CSE (AI/ML) – 8.70 CGPA & Resume', link: '/assets/Parth_Mishra_Resume.pdf' },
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
      { name: 'VectorDB (HNSW)', mono: 'Vc', note: 'Ported to Python' },
      { name: 'RAG Pipelines', mono: 'Rg' },
      { name: 'Claude API', mono: 'Ll' },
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
      { name: 'DSA (227 on LeetCode)', mono: 'Ds', note: 'LeetCode' },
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
  'VectorDB (HNSW)': ['VectorDB in Python: HNSW recall 0.57 to 1.0 on synthetic data, 27 tests'],
  Python: ['VectorDB', 'Autonomous Job-Hunt Pipeline', 'CS50 AI with Python'],
  FastAPI: ['Eve diagnostic booking backend', 'AI Portfolio and Recruiter Assistant'],
  React: ['VoiceCart PWA', 'AIMealTracker', 'This portfolio'],
  TypeScript: ['VoiceCart on-device assistant', 'Live Portfolio'],
  'DSA (227 on LeetCode)': ['LeetCode: 227 problems solved, 124-day streak', 'Algorithms & Data Structures'],
  'Claude API': ['AIMealTracker structured meal parsing'],
  PostgreSQL: ['Eve diagnostic booking backend'],
  'Tailwind CSS': ['Portfolio Series UI'],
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
    synopsis: 'B.Tech CSE in Artificial Intelligence & Machine Learning at VIT Bhopal University, with a daily LeetCode habit.',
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
        title: 'The LeetCode Streak',
        description: '227 problems solved and a 124-day streak, working through Two Pointers, Sliding Window, Binary Search, Trees and Graphs.',
        tags: ['227 LeetCode', 'DSA', 'Problem Solving'],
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
    synopsis: 'Building flagship projects — HNSW vector search, client-side NLU, and agentic workflows.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Learning Vector Search by Porting It',
        description: 'Ported a C++ vector database tutorial to Python with HNSW, KD-Tree and brute-force indexes, then tuned HNSW recall from 0.57 to 1.0 on synthetic data.',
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
        tags: ['Oracle Certified', 'Agentic AI', 'Foundations'],
        runtime: 'Sept 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'The Job-Hunt Pipeline',
    period: '2026 – Present',
    synopsis: 'Building agentic workflows and applying for 2027 roles.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Autonomous Job-Hunt Pipeline',
        description: 'Built, with Claude Code, a pipeline that finds jobs, reads placement mail and drafts applications while I approve every submission.',
        tags: ['Agentic AI', 'Python', 'Automation'],
        runtime: 'Active Live',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'Placement Season & Beyond',
        description: 'Applying to software and AI engineering internships and roles for 2027.',
        tags: ['Placements', 'SDE', 'AI Engineering'],
        runtime: 'Now Streaming',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'The Flagship Original', title: 'VectorDB (HNSW)', detail: 'HNSW, KD-Tree and brute force • recall 0.57 to 1.0 on synthetic data', palette: crimson },
  { label: 'Industry Credential', title: 'Oracle Agentic AI', detail: 'Certified Foundations Associate (Sept 2026)', palette: ocean },
  { label: 'On-Device AI', title: 'VoiceCart', detail: '100% on-device deterministic NLU • Zero telemetry PWA', palette: amber },
  { label: 'Academic Standing', title: '8.70 CGPA', detail: 'B.Tech CSE (AI/ML) @ VIT Bhopal University', palette: violet },
  { label: 'Algorithmic Grit', title: '227 Solved', detail: 'LeetCode • 124-day streak', palette: jade },
  { label: 'LLM Application', title: 'AIMealTracker', detail: 'Claude API turns Indian home-meal descriptions into macros', palette: crimson },
  { label: 'Ivy League Rigor', title: 'Harvard CS50 AI', detail: 'CS50 Introduction to Artificial Intelligence with Python', palette: ocean },
  { label: 'Agentic Automation', title: 'Job-Hunt Pipeline', detail: 'Built with Claude Code • human approves every submission', palette: amber },
  { label: 'Primary Language', title: 'Python & TypeScript', detail: 'FastAPI backends and React front ends', palette: violet },
  { label: 'Ready to Deploy', title: 'Placement Ready', detail: 'Looking for Software & AI Engineering roles', palette: jade },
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
    lines: ['VectorDB: HNSW, KD-Tree and brute-force search in Python', 'VoiceCart: on-device voice shopping assistant', 'AIMealTracker: Claude API meal analysis for Indian home food'],
    chips: ['HNSW Search', 'Voice NLU', 'Claude API', 'FastAPI'],
  },
  {
    kicker: 'Credentials',
    title: 'Industry & Global Certifications',
    lines: ['Oracle Certified Foundations Associate in Agentic AI (Sept 2026)', 'CS50 AI with Python — Harvard University', 'Applied Machine Learning in Python — University of Michigan'],
    chips: ['Oracle Agentic AI', 'Harvard CS50', 'UMichigan'],
  },
  {
    kicker: 'Algorithmic Rigor',
    title: '227 Solved',
    lines: ['LeetCode: 227 problems solved, 124-day streak', 'Focus on Two Pointers, Sliding Window, Binary Search, Trees and Graphs'],
    chips: ['LeetCode 227', 'Two Pointers', 'Graphs', 'Binary Search'],
  },
  {
    kicker: 'Agentic Automation',
    title: 'Job-Hunt Pipeline',
    lines: ['Built with Claude Code: finds jobs, reads placement mail, drafts applications', 'Human in the loop: nothing is submitted without my approval'],
    chips: ['Agentic AI', 'Claude Code', 'Human-in-the-loop'],
  },
  {
    kicker: 'Current Mission',
    title: 'Ready to Deploy',
    lines: ['Looking for Software Engineering & AI/ML internships and roles', 'Final-year student, graduating in 2027'],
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
