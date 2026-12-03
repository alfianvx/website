import type { NavItem, SocialLink } from "../types";

export const profile = {
  name: "Gus Jabung Al Fiansyah",
  greeting: "Hola, I'm Gus Jabung!",
  role: "Software Developer",
  /** Short tagline shown under the greeting on the home hero. */
  tagline: "Software developer, shipping products end to end.",
  intro: [
    "I'm a software developer with 3 years of shipping end-to-end production systems, from e-commerce and e-learning to SaaS and internal tools, mostly in TypeScript, Next.js and Bun. Lately I've also been building with AI: RAG pipelines and local LLMs.",
    "I start from the problem: what actually needs solving, the simplest solution that works, and what it takes to keep it reliable in production.",
    "Here I document what I build, the experiments behind it, and what I learn along the way. Thanks for dropping by.",
  ],
  /** Default meta description (keep it around 150–160 characters). */
  defaultDescription:
    "Gus Jabung Al Fiansyah is a software developer who designs, builds and ships full-stack web apps end to end with TypeScript, Next.js and Bun.",
  /** Topics for the schema.org Person node. */
  knowsAbout: [
    "Software development",
    "Full-stack web development",
    "TypeScript",
    "Java",
    "Next.js",
    "Bun",
    "Laravel",
    "Retrieval-augmented generation",
    "Large language models",
  ],
} as const;

/** Availability status under the calls to action in the home hero.
 *  Set `open` to false to hide it. */
export const availability = {
  open: true,
  label: "Open to new opportunities",
} as const;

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
    body: "Before writing code I find out who will use it, what slows them down today and what the simplest fix is. Often less code is the better answer.",
  },
  {
    title: "Own it end to end",
    body: "From the UI and its reusable components to the API, the database and the deployment behind it, I build the whole slice so nothing gets lost between layers.",
  },
  {
    title: "Measure, don't guess",
    body: "I back decisions with evidence: tests against real cases, profiling before optimising and production metrics instead of hunches.",
  },
  {
    title: "Ship and keep it healthy",
    body: "TypeScript end to end on Bun, with tests and CI/CD, keeps releases boring. After launch I watch errors, performance and usage, and iterate on feedback from the people using it.",
  },
] as const;

/** "Journey" timeline on the home page: from first internship to today,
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
    title: "Building with AI",
    body: "Today I'm building a chatbot that answers from a private knowledge base, with RAG and a local LLM at its core so the data never leaves the machine. Same production habits, applied to a new kind of system.",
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
