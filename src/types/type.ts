import type { PlaceholderIconName } from "@/lib/placeholder-icons";

// Shapes of the JSON content files in src/data/

/** Bio/contact info shown across the site (src/data/profile.json) */
export type Profile = {
  fname: string;
  lastname: string;
  experience: string;
  webDevInterestYear: string;
  position: string;
  isAvailable: boolean;
  email: string;
  country: string;
  province: string;
  city: string;
  fullLocation: string;
  github: string;
  linkedin: string;
  x: string;
  fb: string;
  passion: string[];
  status: string;
};

/** One entry of src/data/projects.json; array order is display order */
export type Project = {
  title: string;
  description: string;
  /** Monogram shown on the thumbnail when there's no image or placeholder icon */
  initials: string;
  /** Path under /public (e.g. "/projects/toolet.png"); null falls back to a placeholder */
  image: string | null;
  /** Tech stack used in the project */
  tags: SkillName[];
  /** Live URL; when present, the card shows a "Live" link */
  previewLink: string | null;
  /** Key into `placeholderIcons`, shown when there's no screenshot (e.g. client work under NDA) */
  placeholderIcon: PlaceholderIconName | null;
  placeholderLabel: string | null;
};

/** One entry of src/data/skills.json; array order is display order */
export type Skill = {
  name: SkillName;
  /** URL to the skill's icon; when null, render a text-fallback badge */
  icon: string | null;
};

export const skillNames = [
  // Frontend
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Angular",
  "Svelte",
  "Tailwind CSS",
  "Bootstrap",
  "jQuery",
  "HTML",
  "CSS",
  "SCSS",
  "Redux",
  "Zustand",

  // Backend
  "Node.js",
  "Express",
  "C#",
  "ASP.NET",
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "PHP",
  "Laravel",
  "CakePHP",
  "Ruby on Rails",
  "Go",

  // Databases
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "SQLite",
  "Redis",
  "Oracle",
  "Firebase",

  // Dev tools / Others
  "Git",
  "Docker",
  "Kubernetes",
  "GraphQL",
  "REST API",
  "Jest",
  "Cypress",
  "Webpack",
  "Vite",
  "Figma",
  "Photoshop",
  "OpenAI API",
  "OpenAI",
  "Storybook",
  "Rust",
  "CLI",
  "Socket.io",
  "React Flow",
  "Perplexity AI",
  "SEO",
  "Shadcn",
  "Electron",
  "Dify",
] as const;

export type SkillName = (typeof skillNames)[number];
