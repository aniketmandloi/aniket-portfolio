export type Link = { label: string; href: string };

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Experience = {
  company: string;
  project?: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  links?: Link[];
};

export type Project = {
  name: string;
  tagline: string;
  period: string;
  summary: string;
  stack: string[];
  image?: string;
  link?: Link;
  source?: Link;
  featured?: boolean;
};

export type SmallProject = {
  name: string;
  summary: string;
  image: string;
  link: Link;
};

export const profile = {
  name: "Aniket Mandloi",
  role: "Software Engineer",
  location: "Indore, India",
  headline:
    "I build web and mobile products end to end: the app people hold, the API behind it, and the payments, sync and queues in between.",
  availability: "Open to full-time roles and contracts.",
  contacts: {
    email: "aniketmandloi900@gmail.com",
    phone: "+91 78984 46115",
    phoneDigits: "+917898446115",
    linkedin: "https://www.linkedin.com/in/aniketmandloi",
    github: "https://github.com/aniketmandloi",
  },
};

export const projects: Project[] = [
  {
    name: "HallGuard AI",
    tagline: "Checks AI-written claims in legal and financial documents.",
    period: "2026",
    summary:
      "A verdict only counts when it cites evidence retrieved from CourtListener or SEC EDGAR. Otherwise the claim comes back as uncertain, with a reason. Each customer's data is isolated with Postgres row-level security, and results stream in live while a separate worker does the checking.",
    stack: ["Next.js", "Hono", "tRPC", "PostgreSQL", "pg-boss", "Cloudflare R2"],
    image: "/projects/hallguard.webp",
    link: {
      label: "Visit HallGuard AI",
      href: "https://hallguard-ai-web.vercel.app",
    },
    featured: true,
  },
  {
    name: "Field Intel",
    tagline: "Turns a sales rep's voice note into a CRM update.",
    period: "2025 – 2026",
    summary:
      "Reps record a conversation on their phone. Field Intel transcribes it, pulls out the deal details, and syncs what the rep approves to HubSpot or Pipedrive. Recordings queue on the device when there's no signal, and transcription falls back to a second provider if the first one fails.",
    stack: ["Expo", "Next.js", "Fastify", "tRPC", "BullMQ", "Whisper"],
    image: "/projects/field-intel.webp",
    link: { label: "Visit Field Intel", href: "https://field-intel.vercel.app" },
    featured: true,
  },
  {
    name: "Cipher Atlas",
    tagline: "Finds the encryption a company needs to replace before quantum.",
    period: "2026",
    summary:
      "Read-only scans list keys, certificates and TLS settings, rank each by risk, map them to NIST guidance, and export the findings as PDF or CSV.",
    stack: ["Next.js", "Fastify", "tRPC", "Drizzle", "AWS"],
    image: "/projects/cipher-atlas.webp",
    link: {
      label: "Visit Cipher Atlas",
      href: "https://cipher-atlas-web.vercel.app",
    },
    source: {
      label: "Source",
      href: "https://github.com/aniketmandloi/cipher-atlas",
    },
  },
  {
    name: "LapseGuard",
    tagline: "Warns builders before a subcontractor's insurance expires.",
    period: "2026",
    summary:
      "Tracks insurance certificates on one board, emails reminders at 30, 14 and 7 days, and keeps an append-only record of every change.",
    stack: ["Next.js", "Convex", "Better Auth", "Polar", "Resend"],
    image: "/projects/lapseguard.webp",
    link: {
      label: "Visit LapseGuard",
      href: "https://lapseguard-web.vercel.app",
    },
  },
  {
    name: "Seenmark",
    tagline: "Private hairline check-ins you can compare over time.",
    period: "2026",
    summary:
      "People photograph their own hairline, compare check-ins, and choose for themselves which stage they're at. The app never scores a photo.",
    stack: ["Next.js", "Expo", "Hono", "tRPC", "Drizzle"],
    image: "/projects/seenmark.webp",
    link: { label: "Visit Seenmark", href: "https://seenmark.vercel.app" },
    source: {
      label: "Source",
      href: "https://github.com/aniketmandloi/seenmark",
    },
  },
  {
    name: "VendorSwap",
    tagline: "Shows dentists which software subscriptions to cancel.",
    period: "2026",
    summary:
      "A landing page that tests demand for a flat-fee software audit, with a print-ready sample report that works out the savings vendor by vendor.",
    stack: ["Next.js", "Neon", "PostgreSQL"],
    image: "/projects/vendorswap.webp",
    link: { label: "Visit VendorSwap", href: "https://vendor-swap.vercel.app" },
    source: {
      label: "Source",
      href: "https://github.com/aniketmandloi/vendor-swap",
    },
  },
  {
    name: "Vindi",
    tagline: "Perimenopause tracking a doctor can read at a glance.",
    period: "2026",
    summary:
      "Daily logs of sleep, mood, cycle and clarity become charts and a PDF to take to an appointment.",
    stack: ["Next.js", "Convex", "Polar", "Resend"],
    image: "/projects/vindi.webp",
    link: { label: "Visit Vindi", href: "https://vindi-web.vercel.app" },
  },
  {
    name: "AStack",
    tagline: "The workflow I use to build software with coding agents.",
    period: "2026",
    summary:
      "A plugin for Claude Code and Codex. Plans, tasks and reviews live in GitHub issues and pull requests, a fresh agent reviews every change, and a guard blocks destructive commands.",
    stack: ["Claude Code", "Codex", "Python", "GitHub"],
    source: {
      label: "Source",
      href: "https://github.com/aniketmandloi/astack",
    },
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: "Anything Tonight",
    summary:
      "Picks a film, anime or series from your watch history, your mood and the services you pay for.",
    image: "/projects/anything-tonight.webp",
    link: {
      label: "Visit Anything Tonight",
      href: "https://anything-tonight.vercel.app",
    },
  },
  {
    name: "Wick & Hour",
    summary: "A storefront concept for candles sold by how long they burn.",
    image: "/projects/wick-and-hour.webp",
    link: {
      label: "Visit Wick & Hour",
      href: "https://candle-site-eg.vercel.app",
    },
  },
  {
    name: "Car Health Genius",
    summary:
      "Explains check-engine codes in plain English and tracks maintenance, on web and mobile.",
    image: "/projects/car-health-genius.webp",
    link: {
      label: "Visit Car Health Genius",
      href: "https://car-health-genius-web.vercel.app",
    },
  },
];

export const experience: Experience[] = [
  {
    company: "Cofiato",
    project: "Clean Fanatics",
    role: "Software Engineer",
    period: "Jun – Sep 2026",
    location: "Remote, India",
    highlights: [
      "Built live partner tracking for a home-cleaning marketplace's customer and partner apps in React Native, with a routed ETA. It has handled 32,000+ location updates.",
      "Rebuilt payment webhook verification and the refund pipeline around a durable ledger of refund attempts, covering 2,100+ transactions.",
      "Built partner shift and break scheduling with conflict checks, supporting 2,687 bookings across 13 service hubs.",
      "Built the in-app SOS alert, with real-time dispatch and escalation to admins.",
    ],
    links: [
      { label: "Website", href: "https://cleanfanatics.com" },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/clean-fanatics/id6761458747",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.cleanfanatics",
      },
    ],
  },
  {
    company: "Manabu Method",
    project: "Lumturo and kanji.life",
    role: "Software Engineer, contract",
    period: "Apr 2024 – Jun 2026",
    location: "Remote, for a US company",
    highlights: [
      "Led development of Lumturo, an offline-first reporting app for NGO field workers, with on-device storage, background sync and draft auto-save for three user roles.",
      "Designed its conflict-free sync engine across six data models, cutting field data-entry time by 70%.",
      "Moved the backend to AWS Lambda with the Serverless Framework and Terraform, cutting costs by 40%.",
      "Worked across kanji.life, a Japanese-learning product: upgraded its Django backend, added token revocation, and built its Expo and Next.js front ends.",
    ],
  },
  {
    company: "Cofiato",
    project: "2care.ai",
    role: "Software Engineer",
    period: "Apr – Jun 2025",
    location: "Remote, India",
    highlights: [
      "Built appointment booking for a healthcare app, covering two separate booking flows.",
      "Connected Google Calendar and built patient profile completion.",
    ],
  },
  {
    company: "Black Wallet",
    project: "Avalon",
    role: "Software Engineer",
    period: "Nov 2023 – Apr 2024",
    location: "Remote, for a US company",
    highlights: [
      "Built a trading app for Solana and Ethereum, with swap quotes that expire after 30 seconds and refresh on their own.",
      "Added database indexes that cut portfolio query times by 50% across 1,000+ token balances and transactions.",
    ],
  },
  {
    company: "BitCot Technologies",
    role: "Software Engineer Intern",
    period: "Jul – Aug 2023",
    location: "Indore, India",
    highlights: [
      "Built an AI chatbot with OpenAI, LangChain and FastAPI that saves conversations to S3.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"],
  },
  {
    label: "Web and mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Redux Toolkit",
      "TanStack Query",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Hono",
      "Fastify",
      "Express",
      "tRPC",
      "Django",
      "Convex",
      "Drizzle",
      "Prisma",
      "BullMQ",
      "pg-boss",
    ],
  },
  {
    label: "Data and infrastructure",
    items: [
      "PostgreSQL",
      "Redis",
      "AWS Lambda",
      "API Gateway",
      "RDS",
      "Terraform",
      "Serverless Framework",
      "Vercel",
      "Cloudflare R2",
    ],
  },
  {
    label: "Payments and auth",
    items: ["Stripe", "Polar", "Clerk", "Better Auth"],
  },
  {
    label: "AI",
    items: [
      "OpenAI",
      "Anthropic SDK",
      "Whisper",
      "Google Speech-to-Text",
      "Structured output",
      "Evaluation harnesses",
    ],
  },
];

export const education = {
  school: "Prestige Institute of Engineering Management and Research",
  degree: "B.Tech in Mechanical Engineering",
  period: "2019 – 2023",
  location: "Indore, India",
};
