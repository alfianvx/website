import type { NavItem, SocialLink } from "../types";

export const profile = {
  name: "Gus Jabung Al Fiansyah",
  greeting: "Hola, I'm Gus Jabung!",
  role: "Software Developer",
  /** Short tagline shown under the greeting on the home hero. */
  tagline: "Software developer.",
  intro: [
    "I'm a software developer with 3 years of experience building end-to-end production systems, from user interfaces down to the APIs behind them.",
    "I start from the problem, figuring out what actually needs solving, weighing the trade-offs, and shipping something that holds up in production.",
    "Here I document my work, experiments, and things I learn along the way. Thanks for dropping by.",
  ],
  defaultDescription:
    "Portfolio of Gus Jabung Al Fiansyah — a software developer building end-to-end scalable systems with React, Python, and Java Spring.",
} as const;

/** Main tools, listed under the calls to action in the home hero. */
export const heroStack = ["TypeScript", "React", "Next.js", "Python", "Java Spring"] as const;

/** Metrics in the strip at the bottom of the home hero — what a recruiter
 *  scans for: seniority, proof of delivery, breadth, and where to dig in.
 *  `value` is shown large; `unit` sits next to it in small type. The
 *  case-study count is filled in from the projects collection. */
export const heroFacts = [
  { value: "3", unit: "yrs", label: "Experience", detail: "TypeScript, React, Next.js" },
  { value: "10", unit: "", label: "Platforms shipped", detail: "E-commerce, EdTech, SaaS" },
  { value: "4", unit: "", label: "Companies", detail: "2 full-time, 2 internships" },
  { value: "", unit: "", label: "Case studies", detail: "Documented on this site" },
] as const;

/** "How I work" steps on the home page, in order. */
export const workPrinciples = [
  {
    title: "Understand the problem",
    body: "Before writing code I find out who will use it, what slows them down today and what a good outcome looks like — like turning spreadsheet-based workflows into structured, auditable app flows.",
  },
  {
    title: "Weigh the trade-offs",
    body: "I pick the simplest approach that fits the team and the timeline, whether that means a fresh Next.js stack or carefully extending a legacy CodeIgniter codebase.",
  },
  {
    title: "Own it end to end",
    body: "From the UI and its reusable components to the API and the database schema behind it, I build the whole slice so nothing gets lost between layers.",
  },
  {
    title: "Ship and keep it healthy",
    body: "Tests with Vitest and Jest, Docker and CI/CD pipelines keep releases boring. After launch I iterate on feedback from the people using it every day.",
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
