import type { NavItem, SocialLink } from "../types";

export const profile = {
  name: "Gus Jabung Al Fiansyah",
  greeting: "Hola, I'm Gus Jabung!",
  role: "Software Engineer, AI",
  /** Short tagline shown under the greeting on the home hero. */
  tagline: "Software engineer, building with AI.",
  intro: [
    "I'm a software engineer with 3 years of shipping end-to-end production systems, now focused on AI: RAG pipelines, local LLMs and the apps built around them, in TypeScript and Bun.",
    "I start from the problem: what actually needs solving, whether AI is the right tool for it, and what it takes to make the result reliable enough to trust in production.",
    "Here I document what I build, the experiments behind it, and what I learn along the way. Thanks for dropping by.",
  ],
  /** Default meta description (keep it around 150–160 characters). */
  defaultDescription:
    "Gus Jabung Al Fiansyah is a software engineer building production apps and AI systems (RAG, local LLMs, agents) with TypeScript and Bun.",
  /** Topics for the schema.org Person node. */
  knowsAbout: [
    "Software engineering",
    "Full-stack web development",
    "Artificial intelligence",
    "Large language models",
    "Retrieval-augmented generation",
    "Local LLMs",
    "TypeScript",
    "Bun",
  ],
} as const;

/** Main tools, listed under the calls to action in the home hero. */
export const heroStack = ["TypeScript", "Bun"] as const;

/** Metrics in the strip at the bottom of the home hero — what a recruiter
 *  scans for: seniority, proof of delivery, breadth, and where to dig in.
 *  `value` is shown large; `unit` sits next to it in small type. The
 *  case-study count is filled in from the projects collection. */
export const heroFacts = [
  { value: "3", unit: "yrs", label: "Experience", detail: "Shipping production systems" },
  { value: "10", unit: "", label: "Platforms shipped", detail: "E-commerce, EdTech, SaaS" },
  { value: "4", unit: "", label: "Companies", detail: "2 full-time, 2 internships" },
  { value: "", unit: "", label: "Case studies", detail: "Documented on this site" },
] as const;

/** "How I work" steps on the home page, in order. */
export const workPrinciples = [
  {
    title: "Start from the problem",
    body: "Before writing code I find out who will use it, what slows them down today and whether AI is the right tool at all. Sometimes plain code is the better answer.",
  },
  {
    title: "Own it end to end",
    body: "From the UI and its reusable components to the API, the database and the retrieval pipeline behind it, I build the whole slice so nothing gets lost between layers.",
  },
  {
    title: "Measure, don't guess",
    body: "Model output is non-deterministic, so I treat prompts like code: versioned, tested against real examples and evaluated before a change ships.",
  },
  {
    title: "Ship and keep it healthy",
    body: "TypeScript end to end on Bun, with tests and CI/CD, keeps releases boring. After launch I watch cost, latency and output quality, and iterate on feedback from the people using it.",
  },
] as const;

/** "Journey" timeline on the home page: from software developer into AI,
 *  oldest first. The last step is shown as the current one. */
export const journey = [
  {
    period: "2024",
    stage: "Frontend Developer Intern",
    title: "Writing my first production code",
    body: "At Core Initiative Studio I built a Vue.js e-commerce frontend and picked up habits that stuck: unit tests with Jest, and Docker and CI/CD from day one.",
    tags: ["Vue.js", "Jest", "Docker"],
  },
  {
    period: "2024",
    stage: "Fullstack Developer Intern",
    title: "Going full stack",
    body: "At Vocasia I moved past the UI into backends and databases, building learning and certification platforms on MySQL and MariaDB.",
    tags: ["PHP", "MySQL", "Docker"],
  },
  {
    period: "2024 – 2025",
    stage: "Fullstack Developer",
    title: "Shipping production systems",
    body: "At Ladeva Software and Codeva Technologies I shipped around ten platforms end to end, from car rental and parking to e-learning, e-commerce and an internal CRM, across modern Next.js and legacy CodeIgniter.",
    tags: ["Next.js", "TypeScript", "Laravel", "CodeIgniter"],
  },
  {
    period: "2026",
    stage: "Now",
    title: "Moving into AI",
    body: "Today I'm building a chatbot that answers from a private knowledge base, with RAG and a local LLM at its core so the data never leaves the machine. Same production habits, a new kind of system.",
    tags: ["TypeScript", "Bun", "RAG", "Local LLMs"],
  },
] as const;

export const navItems: NavItem[] = [
  { label: "blog", href: "/blog" },
  { label: "work", href: "/work" },
  { label: "projects", href: "/projects" },
  { label: "contact", href: "/#lets-connect" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/alfianvx" },
  { label: "LinkedIn", href: "https://linkedin.com/in/gusjabungaf" },
  {
    label: "gusjabungaf@gmail.com",
    href: "mailto:gusjabungaf@gmail.com",
  },
];

export const connectMessage =
  "If you want to get in touch about a project or an opportunity, or just to say hi, reach out through any of the links below.";
