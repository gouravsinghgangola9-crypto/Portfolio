export type DiagramKind = 'telemetry' | 'cache' | 'auth' | 'ai' | 'video' | 'qr' | 'synctube';

export type Study = {
  slug: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  stack: string[];
  role: string;
  kind: DiagramKind;
  personal?: boolean;
};

export const profile = {
  name: 'Gourav Singh Gangola',
  role: 'Full-stack Developer',
  positioning: 'Backend-focused. Full-stack thinking.',
  email: 'gouravsinghgangola9@gmail.com',
  location: 'Yamunanagar, Haryana, India',
  linkedin: 'https://www.linkedin.com/in/gouravsinghgangola9',
  github: 'https://github.com/gouravsinghgangola9-crypto',
  resume: '/resume.pdf',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://gourav-singh-gangola-portfolio.belovednova4.chatgpt.site',
  availability: null as string | null, // TODO: Target roles and remote/India preference.
  confidentiality: 'Work projects are described at design level; code is proprietary.',
  hero: {
    eyebrow: 'Node.js / NestJS / React / AWS',
    lineOne: 'Full-stack thinking.',
    lineTwo: 'Backend depth.',
    intro: 'I’m Gourav. I build real-time, multi-tenant backends with Node.js, and interfaces with React.',
    current: 'Currently: Backend Developer at eSoftware Solutions',
  },
  about: {
    title: ['End to end,', 'with intent.'],
    body: 'From data models and APIs to AWS infrastructure, I own backend modules through production delivery. React personal projects bring the interface into the same picture.',
    employer: 'eSoftware Solutions',
    jobTitle: 'Backend Developer',
    period: 'May 2025 — Present',
    description: 'Backend design and delivery for multi-tenant production platforms, including inventory and fire-safety management, industrial testing workflows, and a product/SKU master database.',
  },
  education: [
    { title: 'Bachelor of Computer Applications', detail: 'Computer Science · S.D. Institute of Management and Technology', period: 'Jul 2022 — Jun 2025' },
    { title: 'Senior Secondary', detail: 'Science · Bhagwan Parshuram Public School', period: 'Apr 2020 — Jun 2022' },
  ],
  skills: [
    { group: 'Backend', items: ['Node.js', 'NestJS', 'TypeScript', 'REST APIs', 'RxJS'], evidence: 'auth-security', example: 'Tenant-scoped modules, APIs, guards, and event streams.' },
    { group: 'Real-time / IoT', items: ['MQTT v5', 'Socket.IO', 'Server-Sent Events'], evidence: 'iot-telemetry', example: 'Device simulation, threshold alerts, live health states.' },
    { group: 'Data & queues', items: ['MongoDB / Mongoose', 'PostgreSQL', 'Redis', 'BullMQ'], evidence: 'redis-cache', example: 'MongoDB data models, Redis caching, and queued processing. PostgreSQL is listed on my resume; this case study uses MongoDB.' },
    { group: 'AI', items: ['Google Gemini API', 'Structured-query orchestration', 'Usage quotas'], evidence: 'ai-query-assistant', example: 'Natural language resolved into filters for service calls.' },
    { group: 'Cloud & DevOps', items: ['AWS EC2', 'S3', 'CloudFront', 'GitHub Actions', 'PM2'], evidence: 'video-pipeline', example: 'Uploads, background video processing, and media delivery.' },
    { group: 'Frontend', items: ['React'], evidence: 'synctube', example: 'React in personal projects. SyncTube’s frontend stack still needs confirmation.' },
  ],
  alsoBuilt: [
    { title: 'Search across 30+ modules', detail: 'Parallel fan-out with role-based permissions and isolated per-module failures.' },
    { title: 'A product & SKU hierarchy', detail: 'Pims: Manufacturer → Product Family → Product → SKU, with attribute inheritance and linked documents.' },
    { title: 'Checks before deployment', detail: 'GitHub Actions gates deployment on type checks and automated tests; the project review counts 87 spec files. Stage and production processes run through PM2.' },
  ],
  todos: [
    'Target roles, job-search availability, and remote/India preference.',
    'Photo preference and a photo file if wanted.',
    'SyncTube: complete stack, repo, live demo, screenshots, personal role, difficult decisions, and next improvements.',
    'Additional personal projects, if any: names, descriptions, stacks, repos, demos, and screenshots.',
    'Confirmed workplace frontend contributions and frontend tools beyond React, if any.',
    'Your own next-improvement notes and trade-offs for the secondary work case studies.',
    'Anything else you want emphasized or left out.',
  ],
};

export const studies: Study[] = [
  { slug: 'iot-telemetry', number: '01', category: 'Equipsee / Lead case study', title: 'From device reading to live view.', summary: 'An IoT telemetry pipeline with threshold alerts, tenant-scoped live updates, and historical data.', stack: ['MQTT v5', 'NestJS', 'Socket.IO', 'MongoDB'], role: 'Backend design and implementation', kind: 'telemetry' },
  { slug: 'synctube', number: '02', category: 'SyncTube / Personal project', title: 'Playback, in sync.', summary: 'A Node server and Chromium extension that keep YouTube playback in sync between a laptop and a phone.', stack: ['Node.js', 'Chromium extension'], role: 'Personal project — detailed role to confirm', kind: 'synctube', personal: true },
  { slug: 'redis-cache', number: '03', category: 'Equipsee / Data', title: 'Caching without stale assumptions.', summary: 'Cache-aside reads, request coalescing, and versioned invalidation across 17 modules.', stack: ['Redis', 'MongoDB', 'NestJS'], role: 'Backend cache-layer implementation', kind: 'cache' },
  { slug: 'auth-security', number: '04', category: 'Equipsee / Security', title: 'A session is a lifecycle.', summary: 'Short-lived access tokens, rotated refresh tokens, reuse detection, and layered request controls.', stack: ['JWT', 'Redis', 'NestJS', 'Turnstile'], role: 'Backend authentication and security implementation', kind: 'auth' },
  { slug: 'ai-query-assistant', number: '05', category: 'Equipsee / AI', title: 'Natural language. Explicit filters.', summary: 'Multilingual queries resolved into chained service calls and precise module-level filters.', stack: ['Gemini', 'NestJS', 'Structured filters'], role: 'Backend query orchestration', kind: 'ai' },
  { slug: 'video-pipeline', number: '06', category: 'Equipsee / Media', title: 'Upload now. Process in the background.', summary: 'S3 uploads, queued FFmpeg compression, and CloudFront delivery.', stack: ['S3', 'BullMQ', 'FFmpeg', 'CloudFront'], role: 'Backend upload and processing pipeline', kind: 'video' },
  { slug: 'qr-certificates', number: '07', category: 'CellTex / Workflows', title: 'From scan to certificate.', summary: 'Dual QR-code lifecycles connect test cylinders and reusable resources to the lab approval workflow.', stack: ['QR codes', 'Test workflows', 'COA generation'], role: 'QR design and end-to-end backend workflow', kind: 'qr' },
];
