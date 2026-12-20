// Icon keys are resolved to actual components client-side (see
// components/ui/ProjectCard.tsx) so this data file — imported by
// server-only code like sitemap.ts — never has to load an icon library.
export type ProjectIconKey = "notebook" | "squares-four";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  icon?: ProjectIconKey;
  iconColor?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const TECH_STACK = {
  react: "React",
  "redux toolkit": "Redux Toolkit",
  "rtk query": "RTK Query",
  "rtk thunks": "RTK Thunks",
  prisma: "Prisma",
  "next.js": "Next.js",
  nodejs: "Node.js",
  "express js": "Express",
  express: "Express",
  postgresql: "PostgreSQL",
  tailwind: "Tailwind",
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  typescript: "TypeScript",
  axios: "Axios",
  mui: "MUI",
  pusher: "Pusher",
  bootstrap: "Bootstrap",
  shadcn: "Shadcn UI",
  python: "Python",
  django: "Django",
  "rest framework": "Rest Framework",
  fastapi: "FastAPI",
};

export const projects: ProjectItem[] = [
  {
    id: "notes-app",
    title: "Noteway",
    icon: "notebook",
    iconColor: "#6366f1",
    technologies: [
      TECH_STACK.python,
      TECH_STACK.django,
      TECH_STACK.fastapi,
      TECH_STACK.javascript,
    ],
    liveUrl: "https://noteway-frontend-etfb1.sevalla.page/",
    githubUrl: "https://github.com/salmanakhtar57/Life-Knowledge-OS",
    description:
      "Noteway is a personal writing dashboard that brings my Medium and Substack publications together in one place. It syncs articles, tracks publishing activity, generates AI-powered writing suggestions, and provides an AI assistant to explore and answer questions from my writing and knowledge sources.",
  },
  {
    id: "onespace",
    title: "OneSpace",
    icon: "squares-four",
    iconColor: "#14b8a6",
    technologies: [TECH_STACK.python, TECH_STACK.fastapi],
    liveUrl: "https://your-onespace-live-demo.com", // TODO: replace with real live demo URL
    githubUrl: "https://github.com/salmanakhtar57/OneSpace",
    description:
      "A simple full-stack personal productivity application, helping users organize journals, habits, tasks, and daily insights in one place through a clean, scalable, and modular backend architecture.",
  },
];

// Highlight important techs
export const highlightTechs: string[] = [TECH_STACK.django, TECH_STACK.fastapi];
