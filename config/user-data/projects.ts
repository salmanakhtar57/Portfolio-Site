export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "notes-app",
    title: "Noteway",
    liveUrl: "https://noteway-frontend-etfb1.sevalla.page/",
    githubUrl: "https://github.com/salmanakhtar57/Life-Knowledge-OS",
    description:
      "Noteway is a personal writing dashboard that brings my Medium and Substack publications together in one place. It syncs articles, tracks publishing activity, generates AI-powered writing suggestions, and provides an AI assistant to explore and answer questions from my writing and knowledge sources.",
  },
  {
    id: "namespace",
    title: "Name, Space, Thing",
    liveUrl: "https://name-thing.netlify.app/",
    githubUrl: "https://github.com/salmanakhtar57/Name-Thing-Place",
    description:
      "Name, Place, Animal, Thing & Tech is a simple two-player word game where players race against time to fill in answers starting with the same random letter. Play on one device or compete across two devices using a room code. Choose classic or custom categories, compare answers, find matching words, keep score together, or optionally use AI as a judge.",
  },
];
