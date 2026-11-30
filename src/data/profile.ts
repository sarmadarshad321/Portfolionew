/**
 * Single source of truth for portfolio content.
 * Every figure here comes from the résumé in /public/resume.pdf.
 * Update this file (not the components) when facts change.
 */

export const profile = {
  name: "Syed Sarmad Arshad Hussaini",
  shortName: "Sarmad",
  initials: "SAH",
  role: "Full Stack Developer",
  specialty: "MERN Stack Developer",
  location: "Karachi, Pakistan",
  timezone: "PKT · UTC+5",
  email: "syedsarmad4903@gmail.com",
  phone: "+92 330 2040680",
  phoneHref: "tel:+923302040680",
  resume: "/resume.pdf",
  avatar: "/avatar.jpg",
  site: "https://mahadhussaini.netlify.app",
  github: "https://github.com/sarmadarshad321",
  githubUser: "sarmadarshad321",
  linkedin: "https://www.linkedin.com/in/syedsarmadarshad",
  availability: "Open to junior & mid-level full-stack opportunities",
  languages: ["English (fluent)", "Urdu (native)"],
} as const;

export const headlineStats = [
  { value: 1, suffix: "+", label: "Years of learning & coding" },
  { value: 5, suffix: "+", label: "Projects completed" },
  { value: 10, suffix: "K+", label: "Lines of code written" },
  { value: 95, suffix: "%", label: "Code quality & best practices" },
] as const;

export const coreStack = [
  { name: "React.js", note: "18+, hooks, performance tuning" },
  { name: "Next.js", note: "App Router, SSR/SSG, auth" },
  { name: "Node.js", note: "Express APIs at 10K msgs/min" },
  { name: "TypeScript", note: "Default for new work" },
  { name: "Docker", note: "Containerised deploys" },
] as const;

export type SkillGroup = {
  id: string;
  title: string;
  icon: "layers" | "server" | "cloud" | "test" | "palette" | "network";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "layers",
    skills: [
      "HTML5 – Semantic Structure & Accessibility",
      "CSS3 – Responsive Layouts & Flexbox/Grid",
      "JavaScript (ES6+) – DOM, Async/Await & Logic",
      "TypeScript – Static Typing & Interfaces",
      "React.js – Hooks, Component Architecture",
      "Next.js – SSR, SSG & Server Components",
      "Tailwind CSS – Utility-first Modern Styling",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: [
      "Node.js – Event-driven Async Runtime",
      "Express.js – RESTful API Architecture & Middleware",
    ],
  },
  {
    id: "data",
    title: "Database & Storage",
    icon: "network",
    skills: [
      "PostgreSQL – Relational Database & SQL Queries",
      "MongoDB – NoSQL Document Store & Aggregations",
      "Firebase – Realtime Auth, Firestore & Cloud Services",
    ],
  },
  {
    id: "tools",
    title: "DevOps & Tools",
    icon: "server",
    skills: [
      "Docker – Basic Containerization & Setup",
      "Git – Version Control & Commits",
      "GitHub – Repository Management & Collaboration",
      "Postman – API Testing & Requests",
      "VS Code – Code Editor & Debugging",
    ],
  },
  {
    id: "ai",
    title: "Automation & AI",
    icon: "cloud",
    skills: [
      "Google Gemini AI API – AI Integrations & Prompting",
    ],
  },
];

export const architectureSkills = [
  "RESTful APIs",
  "Database design",
  "Code organization",
  "Performance optimization",
];

export type Role = {
  title: string;
  company: string;
  domain: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: "Front-End Developer Intern",
    company: "Devxript",
    domain: "Web Development",
    period: "Sep 2025 — Oct 2025",
    location: "Karachi, Pakistan",
    current: false,
    highlights: [
      "Engineered responsive, production-grade React.js applications with Tailwind CSS, delivering smooth cross-device experiences.",
      "Architected a library of reusable, modular UI components — reducing future development time and ensuring design consistency.",
      "Optimized asset pipelines and state management flows, significantly improving page load performance and UX fluidity.",
    ],
    stack: ["React.js", "Tailwind CSS", "JavaScript", "Component Design", "Git"],
  },
  {
    title: "Advanced Full-Stack & AI Engineering Training",
    company: "SMIT",
    domain: "Professional Development",
    period: "2024 — 2025",
    location: "Karachi, Pakistan",
    current: true,
    highlights: [
      "Industry-grade MERN stack training covering modern web development practices and architectural patterns.",
      "Hands-on projects with MongoDB, Express.js, React, and Node.js building scalable applications.",
      "AI integration fundamentals including LLM concepts, prompt engineering, and AI automation workflows.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "PostgreSQL", "AI/ML"],
  },
];

export type Impact = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  context: string;
  /** optional before → after visual */
  from?: number;
  to?: number;
  unit?: string;
};

export const impact: Impact[] = [
  { value: 95, suffix: "%", label: "Appraisal completion rate", context: "HR SaaS module · ASC First Solutions" },
  { value: 100, suffix: "K+", label: "Citizens impacted", context: "Government portal · Paysys Labs" },
  { value: 98, label: "Lighthouse performance score", context: "Performance optimization · Paysys Labs" },
  { value: 30, suffix: "%", label: "Faster page loads", context: "Database optimization · Paysys Labs" },
];

export const services = [
  {
    icon: "layers",
    title: "Frontend Development",
    body: "React & Next.js applications with responsive design, modern UI patterns, and clean component architecture.",
    points: ["React.js & Next.js", "Responsive layouts", "Component-driven development"],
  },
  {
    icon: "server",
    title: "Backend Development",
    body: "Node.js & Express APIs with RESTful design, proper error handling, and database integration.",
    points: ["Node.js / Express APIs", "MongoDB & PostgreSQL", "Authentication & validation"],
  },
  {
    icon: "palette",
    title: "UI/UX & Styling",
    body: "Beautiful, accessible interfaces using Tailwind CSS and modern design practices.",
    points: ["Tailwind CSS", "Responsive design", "Accessibility"],
  },
  {
    icon: "cloud",
    title: "Performance & Optimization",
    body: "Optimizing applications for speed, scalability, and user experience.",
    points: ["Core Web Vitals", "Code optimization", "Best practices"],
  },
] as const;

export const education = {
  degree: "Bachelor of Computer Science",
  school: "Sir Syed University of Engineering and Technology",
  period: "2023 — 2027",
  location: "Karachi",
};

export const certifications = [
  { name: "JavaScript Essentials 1", issuer: "Cisco Networking Academy" },
  { name: "CSS (Basic)", issuer: "HackerRank" },
  { name: "Full-Stack & AI Engineering", issuer: "SMIT" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

/** Legacy routes from the previous site, mapped to sections so old links keep working. */
export const legacyRoutes: Record<string, string> = {
  home: "top",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  education: "about",
  contact: "contact",
};
