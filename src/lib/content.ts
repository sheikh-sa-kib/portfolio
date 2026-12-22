export const links = {
  email: "shahriarsakib1205@gmail.com",
  github: "https://github.com/sakibisactive",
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
    name: "SoulSync",
    kind: "Partner matching platform",
    year: "2025",
    image: "/images/soulsync.webp",
    alt: "SoulSync home page with the headline Find Your Perfect Match",
    summary:
      "Scores compatibility across five weighted dimensions: personality, interests, lifestyle, age and location. Matches can chat in real time, and admins get moderation queues and user analytics.",
    tech: "React, TypeScript, Redux Toolkit, Node.js, Socket.IO",
    live: "https://soulsyncbd.vercel.app",
    code: "https://github.com/sakibisactive/SoulSync",
  },
  {
    name: "ConnectHub",
    kind: "Real-time messaging",
    year: "2026",
    image: "/images/connecthub.webp",
    alt: "ConnectHub sign-in screen",
    summary: "Direct and group chat over WebSockets, with typing indicators, live presence and Redis caching.",
    tech: "React, Node.js, MongoDB, Socket.IO, Redis",
    live: "https://connecthubinbd.vercel.app",
    code: "https://github.com/sakibisactive/ConnectHub",
  },
  {
    name: "Apex Store",
    kind: "E-commerce platform",
    year: "2025",
    image: "/images/ecommerce.webp",
    alt: "Apex Store home page showing a featured sneaker and popular products",
    summary: "A full shop with product catalogues, accounts, a saved cart and order history.",
    tech: "React, Express, MongoDB, Tailwind CSS",
    live: "https://e-commerceinbd.vercel.app",
    code: "https://github.com/sakibisactive/E-commerce",
  },
];

export const otherProjects = [
  {
    name: "News headline classification",
    year: "2025",
    summary: "Compared 24 text classification pipelines. A bidirectional GRU came out best, with a macro F1 of 0.9276.",
    tech: "Python, TensorFlow, Scikit-learn",
    code: "https://github.com/sakibisactive/News-Headline-Text-Classification-NLP-Project",
  },
  {
    name: "Doctor handwriting recognition",
    year: "2026",
    summary: "Benchmarked five deep learning models on handwritten prescriptions, from preprocessing to evaluation.",
    tech: "Python, TensorFlow, ResNet50, ViT-B16",
    code: "https://github.com/sakibisactive/Doctor-Handwriting-Recognition-ML-project",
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
  ["Backend", "Node.js, Express, REST APIs, Socket.IO, Prisma, BullMQ"],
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
