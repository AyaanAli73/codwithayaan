export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Simulators & 3D" | "Full Stack & Systems" | "Business & SaaS";
  year: string;
  summary: string;
  architecture: string;
  highlight: string;
  metrics: ProjectMetric[];
  stack: string[];
  accent: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  title: string;
  accent: string;
  items: { name: string; level: string; detail: string }[];
}

export type StackColumn = "interface" | "runtime" | "infra";
export type BuildMode = "all" | "3d" | "realtime" | "cloud";

export interface StackModule {
  id: string;
  code: string;
  name: string;
  column: StackColumn;
  accent: string;
  experience: string;
  mastery: number;
  tier: string;
  detail: string;
  connectsTo: string[];
  usedIn: string[];
  modes: BuildMode[];
}

export interface JourneyItem {
  title: string;
  organization: string;
  period: string;
  type: "Experience" | "Education";
  description: string;
  points: string[];
}

export const PROFILE = {
  name: "Mohammad Ayaan Ali",
  shortName: "Ayaan Ali",
  monogram: "AA",
  role: "Full Stack Developer",
  headlineTop: "Full-stack systems",
  headlineAccent: "& interactive 3D",
  headlineBottom: "built with precision.",
  tagline:
    "I'm Mohammad Ayaan Ali, a developer from Jodhpur crafting fast Next.js applications, multi-app platforms, and 60 FPS Three.js web simulators.",
  location: "Jodhpur, Rajasthan, India",
  coordinates: "26.2389° N, 73.0243° E",
  availability: "Open for freelance & full-stack roles",
  email: "ayaanali861922@gmail.com",
  phone: "+91 8619223289",
  whatsappUrl: "https://wa.me/918619223289",
  githubUrl: "https://github.com/AyaanAli73",
  githubHandle: "@AyaanAli73",
  linkedinUrl: "https://www.linkedin.com/in/ayaan-ali-ab5628352/",
  portfolioUrl: "https://codewithayaan.vercel.app",
  stats: [
    { label: "Focus", value: "Next.js · TypeScript · Three.js" },
    { label: "Experience", value: "Freelance Engineer (2023—Now)" },
    { label: "Output", value: "345+ Commits · 9 Core Builds" },
  ],
  bio: [
    "I am a Full Stack Developer and B.Tech Computer Science undergraduate (2023—2027) at Maulana Azad University, Jodhpur (MAUJ). I turn complex system requirements into clean, fast, responsive web software.",
    "As an independent freelance engineer, I have architected multi-branch SaaS systems like Salora, interactive 3D architectural tours, hotel management platforms, and browser-based atomic and orbital simulators.",
  ],
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "house-tour",
    title: "House Tour — Aeralines",
    subtitle: "Interactive 3D Architectural Residence & Path Tracer",
    category: "Simulators & 3D",
    year: "2026",
    summary:
      "Photorealistic real-time 3D G+1 modern Indian luxury residence tour featuring a 6-DoF drone walkthrough, auto-opening doors, procedural sky reflections, N8AO occlusion, and real GPU Monte Carlo path tracing.",
    architecture:
      "Built with React 19, TypeScript, and Three.js using BVH scene acceleration (three-mesh-bvh), WebGLPathTracer multi-bounce GI, PMREMGenerator sky IBL, optical bokeh depth-of-field, and 1024px Sobel PBR maps.",
    highlight: "6-DoF Drone · GPU Path Tracer",
    metrics: [
      { label: "Rendering", value: "GPU Path Trace" },
      { label: "Camera", value: "6-DoF Drone" },
      { label: "Spatial Twin", value: "G+1 Residence" },
    ],
    stack: ["React 19", "TypeScript", "Three.js", "Path Tracer", "Tailwind CSS"],
    accent: "#1D9A6C",
    githubUrl: "https://github.com/AyaanAli73/house-tour-",
    liveUrl: "https://house-tour-ayaan.vercel.app/",
  },
  {
    id: "nucleovision",
    title: "NucleoVision",
    subtitle: "3D Atomic Element & Orbital Simulator",
    category: "Simulators & 3D",
    year: "2026",
    summary:
      "Interactive 3D periodic table & quantum orbital visualizer covering all 118 elements, customizable electron shells, isotope states, and nuclear binding metrics at 60 FPS.",
    architecture:
      "Procedural sphere shaders via Three.js InstancedMesh with quaternion orbital physics for smooth 60 FPS atomic shell rendering.",
    highlight: "118 Elements · 60 FPS WebGL",
    metrics: [
      { label: "Elements", value: "All 118" },
      { label: "Frame Rate", value: "60 FPS 3D" },
      { label: "Subshells", value: "s, p, d, f" },
    ],
    stack: ["HTML5", "Three.js", "WebGL", "ES6+", "Tailwind CSS"],
    accent: "#2B59FF",
    githubUrl: "https://github.com/AyaanAli73/NucleoVision---madebyayaan",
    liveUrl: "https://nucleo-vision-madebyayaan.vercel.app/",
  },
  {
    id: "salora",
    title: "Salora",
    subtitle: "Multi-Branch Salon & Spa Management System",
    category: "Business & SaaS",
    year: "2025",
    summary:
      "Complete salon and spa management platform with multi-branch reception POS, fast appointment booking, customer portal, staff commissions & payroll, loyalty memberships, offline PWA sync, and revenue insights.",
    architecture:
      "React + TypeScript application powered by Firebase Auth, Firestore, Storage, and Cloud Functions, using Zustand stores, Zod + React Hook Form validation, Recharts insights, and idempotent offline queues.",
    highlight: "Multi-Branch POS · Offline PWA",
    metrics: [
      { label: "Tenancy", value: "Multi-Branch" },
      { label: "Core Suite", value: "POS + Booking" },
      { label: "Sync Mode", value: "Offline PWA" },
    ],
    stack: ["React", "TypeScript", "Firebase", "Zustand", "Zod", "Recharts"],
    accent: "#9B8AFB",
    githubUrl: "https://github.com/AyaanAli73/salora",
  },
  {
    id: "hotel-management",
    title: "Royal Stay HMS",
    subtitle: "3D Hotel Floorplan & Property Management",
    category: "Business & SaaS",
    year: "2025",
    summary:
      "Full property management system uniting an interactive 3D hotel map, guest check-in/out workflows, room service & QR guest menus, housekeeping boards, inventory, and PDF folio billing.",
    architecture:
      "React + React Three Fiber 3D hotel map synced with Firebase real-time state, Recharts analytics dashboards, QR room menus, and automated jsPDF folio invoices.",
    highlight: "3D Hotel Map · Live Admin",
    metrics: [
      { label: "Floorplan", value: "3D Room Map" },
      { label: "Billing", value: "jsPDF + QR" },
      { label: "Backend", value: "Firebase Sync" },
    ],
    stack: ["React", "Three.js", "Firebase", "Recharts", "jsPDF"],
    accent: "#F05D3B",
    githubUrl: "https://github.com/AyaanAli73/hotel",
    liveUrl: "https://royal-stay-admin.vercel.app/",
  },
  {
    id: "hacker-os",
    title: "Hacker Simulator",
    subtitle: "Interactive Browser OS & Security Toolkit",
    category: "Full Stack & Systems",
    year: "2025",
    summary:
      "Cyberpunk desktop security playground featuring a windowed OS with 25+ simulated tools—including Terminal, Threat Map, Network Map, IP Tracker, Firewall, Exploit Scanner, and Satellite Uplink. Default passkey: admin.",
    architecture:
      "React + TypeScript WindowManager OS with React Three Fiber 3D visualizers, Anime.js scrambled text effects, and retinal biometric login gate (default password: admin).",
    highlight: "25+ Tools · Default Pass: admin",
    metrics: [
      { label: "Password", value: "admin" },
      { label: "Built-in Apps", value: "25+ Tools" },
      { label: "Visuals", value: "Three.js R3F" },
    ],
    stack: ["React", "TypeScript", "Three.js", "Anime.js", "Lucide React"],
    accent: "#2B59FF",
    githubUrl: "https://github.com/AyaanAli73/hacker-simulator",
    liveUrl: "https://hacker-simulator-one.vercel.app/",
  },
  {
    id: "solar-system-3d",
    title: "Solar System 3D",
    subtitle: "Keplerian Orbital Celestial Simulator",
    category: "Simulators & 3D",
    year: "2025",
    summary:
      "Zero-bloat browser space simulator implementing Keplerian orbits, planetary bodies, procedural ring geometry, particle asteroid belts, and 3D camera tracking.",
    architecture:
      "Three.js orbital mechanics and GLB celestial models in lightweight ES6+ WebGL for fast load times and smooth camera navigation.",
    highlight: "Kepler Orbits · 60 FPS WebGL",
    metrics: [
      { label: "Celestial", value: "Full System" },
      { label: "Load Time", value: "< 0.4s" },
      { label: "Models", value: "GLB + WebGL" },
    ],
    stack: ["HTML5", "CSS3", "ES6+", "Three.js", "WebGL"],
    accent: "#F6B93B",
    githubUrl: "https://github.com/AyaanAli73/Solar-system",
    liveUrl: "https://solar-system-ayaan.vercel.app/",
  },
  {
    id: "food-ordering-ecosystem",
    title: "FeastMatrix",
    subtitle: "4-Way Multi-App Food Delivery Ecosystem",
    category: "Full Stack & Systems",
    year: "2026",
    summary:
      "Synchronized four-platform delivery architecture linking Customer Ordering, Driver GPS App, Restaurant Kitchen KDS, and Super Admin Control via Redis Pub/Sub and WebSockets.",
    architecture:
      "Redis Pub/Sub event bus broadcasts order lifecycle updates across Next.js APIs, React Native courier beacons, and kitchen WebSocket listeners.",
    highlight: "4 Linked Apps · <35ms Sync",
    metrics: [
      { label: "Modules", value: "4 Linked Apps" },
      { label: "Sync Latency", value: "< 35ms" },
      { label: "Throughput", value: "10,000+ Orders" },
    ],
    stack: ["Next.js 15", "React Native", "Node.js", "WebSockets", "PostgreSQL", "Redis"],
    accent: "#F05D3B",
  },
  {
    id: "clinic-management",
    title: "MedClinic",
    subtitle: "Outpatient Scheduling & Digital Rx",
    category: "Business & SaaS",
    year: "2025",
    summary:
      "Clinic portal with optimistic-locked appointment calendars, live waiting room token queue displays, standardized PDF prescriptions, and Twilio SMS reminders.",
    architecture:
      "Optimistic locking on time slots prevents double bookings, combined with Twilio reminder webhooks and crisp React Print PDF prescription templates.",
    highlight: "4,500+ Monthly Appts · -45% No-Shows",
    metrics: [
      { label: "No-Shows", value: "-45% Drop" },
      { label: "Bookings", value: "4,500+ / mo" },
      { label: "Adoption", value: "24 Clinics" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Twilio API", "Zustand"],
    accent: "#1D9A6C",
  },
];

export const STACK_MODULES: StackModule[] = [
  {
    id: "nextjs",
    code: "FE-01",
    name: "Next.js 14 / 15",
    column: "interface",
    accent: "#2B59FF",
    experience: "3+ yrs",
    mastery: 92,
    tier: "Mastered",
    detail: "App Router, Server Actions, SSR/SSG/ISR, streaming architecture, and edge middleware.",
    connectsTo: ["react", "typescript", "node", "postgres", "vercel"],
    usedIn: ["NucleoVision", "FeastMatrix", "Salora", "MedClinic"],
    modes: ["all", "3d", "realtime"],
  },
  {
    id: "react",
    code: "FE-02",
    name: "React 19",
    column: "interface",
    accent: "#2B59FF",
    experience: "4+ yrs",
    mastery: 94,
    tier: "Mastered",
    detail: "Concurrent rendering, custom hooks, component lifecycle, context, and state machines.",
    connectsTo: ["nextjs", "typescript", "tailwind", "python"],
    usedIn: ["House Tour — Aeralines", "Salora", "Hacker Simulator", "Royal Stay HMS"],
    modes: ["all", "3d", "realtime"],
  },
  {
    id: "typescript",
    code: "FE-03",
    name: "TypeScript",
    column: "interface",
    accent: "#2B59FF",
    experience: "3+ yrs",
    mastery: 90,
    tier: "Mastered",
    detail: "Strict typing, generics, template literals, AST utilities, and end-to-end API contracts.",
    connectsTo: ["nextjs", "react", "node", "postgres", "threejs"],
    usedIn: ["House Tour — Aeralines", "Salora", "Hacker Simulator"],
    modes: ["all", "3d", "realtime"],
  },
  {
    id: "tailwind",
    code: "FE-04",
    name: "Tailwind CSS",
    column: "interface",
    accent: "#F05D3B",
    experience: "4+ yrs",
    mastery: 95,
    tier: "Mastered",
    detail: "Design systems, responsive utilities, fluid typography, and tactile UI craft.",
    connectsTo: ["nextjs", "react", "perf"],
    usedIn: ["House Tour — Aeralines", "NucleoVision", "Royal Stay HMS"],
    modes: ["all", "3d"],
  },
  {
    id: "threejs",
    code: "FE-05",
    name: "Three.js & WebGL",
    column: "interface",
    accent: "#F6B93B",
    experience: "3D WebGL",
    mastery: 90,
    tier: "Mastered",
    detail: "GPU Path Tracing, BVH raycasting, R3F scenes, InstancedMesh shaders, and 60 FPS WebGL.",
    connectsTo: ["typescript", "nextjs", "perf"],
    usedIn: ["House Tour — Aeralines", "NucleoVision", "Solar System 3D", "Royal Stay HMS"],
    modes: ["all", "3d"],
  },
  {
    id: "node",
    code: "BE-01",
    name: "Node.js / Express",
    column: "runtime",
    accent: "#F05D3B",
    experience: "3+ yrs",
    mastery: 88,
    tier: "Advanced",
    detail: "REST endpoints, WebSockets servers, clustering, middleware chains, and JWT/OAuth2 auth.",
    connectsTo: ["nextjs", "typescript", "postgres", "redis"],
    usedIn: ["FeastMatrix"],
    modes: ["all", "realtime"],
  },
  {
    id: "python",
    code: "BE-02",
    name: "Python / FastAPI",
    column: "runtime",
    accent: "#F05D3B",
    experience: "3+ yrs",
    mastery: 86,
    tier: "Advanced",
    detail: "Async ASGI services, Pydantic schemas, OpenAPI specs, and backend APIs.",
    connectsTo: ["react", "postgres", "redis", "docker"],
    usedIn: ["APIs & Automation"],
    modes: ["all", "realtime", "cloud"],
  },
  {
    id: "postgres",
    code: "BE-03",
    name: "PostgreSQL & Firebase",
    column: "runtime",
    accent: "#1D9A6C",
    experience: "3+ yrs",
    mastery: 85,
    tier: "Advanced",
    detail: "Relational SQL schemas, Prisma migrations, Firestore security rules, and real-time sync.",
    connectsTo: ["nextjs", "node", "python", "docker"],
    usedIn: ["Salora", "Royal Stay HMS", "FeastMatrix", "MedClinic"],
    modes: ["all", "realtime", "cloud"],
  },
  {
    id: "redis",
    code: "BE-04",
    name: "Redis & MongoDB",
    column: "runtime",
    accent: "#9B8AFB",
    experience: "2–3 yrs",
    mastery: 84,
    tier: "Proficient",
    detail: "Pub/Sub event buses, Redis Streams, rate limiting, and MongoDB aggregation pipelines.",
    connectsTo: ["node", "python", "docker", "vercel"],
    usedIn: ["FeastMatrix", "Salora"],
    modes: ["all", "realtime", "cloud"],
  },
  {
    id: "git",
    code: "OP-01",
    name: "Git & CI/CD",
    column: "infra",
    accent: "#1D9A6C",
    experience: "4+ yrs",
    mastery: 92,
    tier: "Mastered",
    detail: "Trunk-based workflows, GitHub Actions automated lint/tests, and semantic releases.",
    connectsTo: ["typescript", "docker", "vercel"],
    usedIn: ["345+ Commits Across Builds"],
    modes: ["all", "cloud"],
  },
  {
    id: "docker",
    code: "OP-02",
    name: "Docker & Linux",
    column: "infra",
    accent: "#1D9A6C",
    experience: "2–4 yrs",
    mastery: 85,
    tier: "Advanced",
    detail: "Multi-stage container builds, Compose networks, Bash scripting, SSH & systemd.",
    connectsTo: ["python", "postgres", "redis", "git"],
    usedIn: ["FeastMatrix"],
    modes: ["all", "cloud"],
  },
  {
    id: "vercel",
    code: "OP-03",
    name: "Vercel & AWS",
    column: "infra",
    accent: "#2B59FF",
    experience: "3+ yrs",
    mastery: 86,
    tier: "Advanced",
    detail: "Serverless edge functions, S3 buckets, CloudFront CDN caching, and DNS routing.",
    connectsTo: ["nextjs", "redis", "git", "perf"],
    usedIn: ["NucleoVision", "Ayaan Portfolio"],
    modes: ["all", "cloud", "3d"],
  },
  {
    id: "perf",
    code: "OP-04",
    name: "Web Performance",
    column: "infra",
    accent: "#F6B93B",
    experience: "Core Craft",
    mastery: 94,
    tier: "Mastered",
    detail: "Zero CLS, sub-1s LCP, Web Audio synthesis, bundle analysis, and WCAG AA accessibility.",
    connectsTo: ["tailwind", "threejs", "vercel"],
    usedIn: ["NucleoVision (60 FPS)", "Solar System 3D (<0.4s)"],
    modes: ["all", "3d"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & 3D Web",
    accent: "#2B59FF",
    items: [
      { name: "Next.js 14 / 15", level: "3+ yrs", detail: "App Router, Server Actions, SSR/ISR, Edge Middleware" },
      { name: "React 19", level: "4+ yrs", detail: "Concurrent rendering, custom hooks, state machines" },
      { name: "TypeScript", level: "3+ yrs", detail: "Strict typing, generics, type-safe APIs" },
      { name: "Tailwind CSS", level: "4+ yrs", detail: "Design systems, responsive grids, fluid typography" },
      { name: "Three.js & Canvas", level: "3D WebGL", detail: "InstancedMesh shaders, Web Workers, 60 FPS scenes" },
    ],
  },
  {
    title: "Backend & Data",
    accent: "#F05D3B",
    items: [
      { name: "Node.js / Express", level: "3+ yrs", detail: "REST APIs, WebSockets, JWT/OAuth2 auth" },
      { name: "Python / FastAPI", level: "3+ yrs", detail: "Async ASGI services, Pydantic schemas, telemetry pipelines" },
      { name: "PostgreSQL / Prisma", level: "3+ yrs", detail: "Schema design, indexing, row-level security, ACID flows" },
      { name: "Redis & MongoDB", level: "2–3 yrs", detail: "Pub/Sub queues, caching, streams, aggregation pipelines" },
    ],
  },
  {
    title: "DevOps & Craft",
    accent: "#1D9A6C",
    items: [
      { name: "Git & GitHub Actions", level: "4+ yrs", detail: "CI/CD workflows, automated linting, trunk-based releases" },
      { name: "Docker & Linux", level: "2–4 yrs", detail: "Multi-stage containers, Compose, Bash scripting" },
      { name: "Vercel & AWS", level: "3+ yrs", detail: "Serverless functions, S3, CloudFront CDN, DNS" },
      { name: "Web Performance", level: "Core Craft", detail: "Sub-1s LCP, zero CLS, WCAG AA accessibility" },
    ],
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    title: "Freelance Full Stack Developer",
    organization: "Independent Client Work",
    period: "2023 — Present",
    type: "Experience",
    description:
      "Designing, architecting, and shipping bespoke full-stack products, multi-app platforms, and interactive 3D simulations.",
    points: [
      "Built House Tour — Aeralines 3D architectural digital twin with GPU path tracing and 6-DoF drone flight.",
      "Delivered Salora multi-branch salon SaaS and Royal Stay 3D Hotel Management System.",
      "Created NucleoVision (118 elements), Solar System 3D, and Hacker Simulator interactive browser apps.",
    ],
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    organization: "Maulana Azad University, Jodhpur (MAUJ)",
    period: "2023 — 2027",
    type: "Education",
    description:
      "Undergraduate computer science studies balancing systems theory with real-world production engineering.",
    points: [
      "Core coursework in Data Structures & Algorithms, Operating Systems, DBMS, and Computer Networks.",
      "Building open-source educational physics and computer science simulators.",
    ],
  },
];
