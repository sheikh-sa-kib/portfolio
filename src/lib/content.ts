export const links = {
  email: "shahriarsakib1205@gmail.com",
  github: "https://github.com/sheikh-sa-kib",
  linkedin: "https://www.linkedin.com/in/shahriar-sakib-6364903b9",
  resume: "/resume.pdf",
};

export const roles = [
  {
    title: "Software Engineer",
    period: "Nov 2026 to present",
    work: [
      ["Google Ads", "Campaign creation, payments, refunds, reporting and staff review, across the customer app, API and admin panel."],
      ["Publishing", "YouTube and Google Business Profile integrations, plus TikTok publishing from the post composer."],
      ["Shared inbox", "AI replies with usage quotas, contacts, lead scoring and team roles."],
      ["AI usage", "Token and cost tracking for each customer."],
      ["Websites", "The Salezy storefront in Next.js, and the bilingual Swarnobhumi website from Figma."],
    ],
  },
  {
    title: "Junior Software Engineer",
    period: "Aug 2026 to Oct 2026",
    work: [
      ["Analytics", "The Google Analytics 4 integration: OAuth connection, backend API and dashboard."],
      ["WhatsApp", "Messaging and message templates."],
      ["Onboarding", "First-run setup, X posting and the first Google Ads connection."],
    ],
  },
] as const;

export const featuredProjects = [
  {
    name: "Quarters",
    kind: "Multi-tenant workspaces",
    year: "2026",
    image: "/images/quarters.webp",
    alt: "Quarters home page with the headline Separate premises, isolated data",
    summary:
      "Teams get separate workspaces, with PostgreSQL row-level security keeping their data apart and attack tests that try to break it. Four roles, invitations, an audit log and subscription billing.",
    tech: "Next.js, TypeScript, Supabase, PostgreSQL, Stripe",
    live: "https://multi-tenant-workspace-pied.vercel.app",
    code: [
      { label: "Code", url: "https://github.com/sheikh-sa-kib/multi-tenant-workspace" },
    ],
  },
  {
    name: "SeatLock",
    kind: "Seat booking",
    year: "2026",
    image: "/images/seatlock.webp",
    alt: "SeatLock event page showing Midnight Jazz with seats left",
    summary:
      "Live seat maps with timed holds. Four locking strategies can be compared side by side: with 500 requests for one seat, the three safe ones never sold it twice.",
    tech: "Next.js, Express, PostgreSQL, Redis",
    live: "https://event-booking-frontend-ruddy.vercel.app",
    code: [
      { label: "Frontend code", url: "https://github.com/sheikh-sa-kib/event-booking-frontend" },
      { label: "Backend code", url: "https://github.com/sheikh-sa-kib/event-booking-backend" },
    ],
  },
  {
    name: "Marginalia",
    kind: "Collaborative notes",
    year: "2026",
    image: "/images/marginalia.webp",
    alt: "Marginalia sign-in page beside a note being edited by two people",
    summary:
      "Two people can write in the same note at once, even offline. Changes merge through CRDTs, so nothing gets overwritten.",
    tech: "Next.js, Yjs, Tiptap, WebSockets, PostgreSQL",
    live: "https://collab-notes-frontend-seven.vercel.app",
    code: [
      { label: "Frontend code", url: "https://github.com/sheikh-sa-kib/collab-notes-frontend" },
      { label: "Backend code", url: "https://github.com/sheikh-sa-kib/collab-notes-backend" },
    ],
  },
  {
    name: "Switchboard",
    kind: "Feature flags",
    year: "2026",
    image: "/images/switchboard.webp",
    alt: "Switchboard sign-in page beside three feature flags",
    summary:
      "Turn features on for some users without deploying again: percentage rollouts, targeting rules, scheduled changes, an audit log and an SDK that updates live.",
    tech: "Next.js, Fastify, PostgreSQL, Redis",
    live: "https://feature-flags-frontend.vercel.app",
    code: [
      { label: "Frontend code", url: "https://github.com/sheikh-sa-kib/feature-flags-frontend" },
      { label: "Backend code", url: "https://github.com/sheikh-sa-kib/feature-flags-backend" },
    ],
  },
  {
    name: "Fingerprint",
    kind: "Error tracking",
    year: "2026",
    image: "/images/fingerprint.webp",
    alt: "Fingerprint sign-in page beside a list of grouped errors",
    summary:
      "Browser and Node SDKs report crashes, and repeats are grouped into one issue. Queued workers handle grouping, source maps and webhook alerts.",
    tech: "Next.js, Fastify, BullMQ, Redis, PostgreSQL",
    live: "https://error-tracking-frontend-five.vercel.app",
    code: [
      { label: "Frontend code", url: "https://github.com/sheikh-sa-kib/error-tracking-frontend" },
      { label: "Backend code", url: "https://github.com/sheikh-sa-kib/error-tracking-backend" },
    ],
  },
  {
    name: "FraudGuard",
    kind: "Fact-checking",
    year: "2026",
    image: "/images/fraudguard.webp",
    alt: "FraudGuard home page with the headline Check before you share",
    summary:
      "Paste a link, type a claim or upload a file, follow the check live, then read a verdict with its sources. The frontend runs on demo data, behind an API layer that is ready for a real backend.",
    tech: "React, TypeScript, Vite, Tailwind CSS, TanStack Query",
    live: "https://fraudguard-frontend-beige.vercel.app",
    code: [
      { label: "Code", url: "https://github.com/sheikh-sa-kib/fraudguard-frontend" },
    ],
  },
];

export const otherProjects = [
  {
    name: "News headline classification",
    year: "2025",
    summary: "Compared 24 text classification pipelines. A bidirectional GRU came out best, with a macro F1 of 0.9276.",
    tech: "Python, TensorFlow, Scikit-learn",
    code: null,
  },
  {
    name: "Doctor handwriting recognition",
    year: "2026",
    summary: "Benchmarked five deep learning models on handwritten prescriptions, from preprocessing to evaluation.",
    tech: "Python, TensorFlow, ResNet50, ViT-B16",
    code: null,
  },
  {
    name: "A.Q.U.A. aquarium automation",
    year: "2025",
    summary: "Scheduled feeding, water quality monitoring and live readings over WiFi.",
    tech: "Arduino Uno, ESP8266, Embedded C",
    code: null,
  },
];

/** Mean emergency response in seconds across eight evaluation seeds. */
export const thesisResults = [
  { method: "E³ with emergency layer", seconds: 320.0, lead: true },
  { method: "ACO-PSO", seconds: 330.9 },
  { method: "E³ without the layer", seconds: 341.6 },
  { method: "Dijkstra", seconds: 384.5 },
  { method: "No rerouting", seconds: 405.5 },
  { method: "A*", seconds: 413.5 },
  { method: "ACO", seconds: 428.2 },
];

export const skills = [
  ["Languages", "JavaScript, TypeScript, Python, SQL, C"],
  ["Frontend", "React, Next.js, Tailwind CSS, Redux Toolkit, Zustand"],
  ["Backend", "Node.js, Express, Fastify, REST APIs, Socket.IO, Prisma, BullMQ"],
  ["Databases", "PostgreSQL, MySQL, MongoDB, Redis, Supabase, Firebase"],
  ["Integrations", "Google Ads, Google Analytics 4, YouTube, WhatsApp, Stripe, OpenAI, Gemini"],
  ["Machine learning", "TensorFlow, Keras, Scikit-learn, NumPy, Pandas, Matplotlib"],
  ["Testing", "Postman, Playwright, k6, Burp Suite"],
  ["Tools", "Git, Docker, Linux, Vercel, CI/CD, AWS basics"],
] as const;

export const education = [
  { school: "BRAC University", award: "B.Sc. in Computer Science & Engineering", result: "CGPA 3.47 / 4.00", year: "2022 to 2026" },
  { school: "Dhaka City College", award: "Higher Secondary Certificate, Science", result: "GPA 5.00 / 5.00", year: "2020" },
  { school: "Govt. Laboratory High School", award: "Secondary School Certificate, Science", result: "GPA 5.00 / 5.00", year: "2018" },
];
