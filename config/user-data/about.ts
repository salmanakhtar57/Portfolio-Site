// ========================================
// PORTFOLIO CONFIGURATION FILE
// ========================================
// Edit this file to personalize your portfolio
// All sections are typed for safety and autocomplete

export interface SocialLink {
  platform: string;
  url?: string;
  icon: string;
}

export interface ExperienceItem {
  role: string;
  company?: string; // Optional: can be omitted if freelancing
  description?: string; // Optional: brief description of responsibilities
  period?: string; // Optional: e.g., "2022 - Present"
}

export interface AboutData {
  // Personal Info
  name: string;
  showCurtain: boolean; // Show decorative curtains in Hero section
  // Hero Section
  hero: {
    primaryCtaLink: string;
    heroPara: string;
  };

  // About Me Section
  aboutMe: {
    heading: { normalText: string; highlightedText?: string }; // wrap words in {braces} to highlight them
    paragraphs: string[];
  };

  // Experience Section (Career)
  experience: ExperienceItem[];

  // Social Links
  socialLinks: SocialLink[];

  // Contact Info
  contact: {
    email: string;
  };
}

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/salman-akhtar-09a210198/",
  instagram: "https://www.instagram.com/salman.code",
  github: "https://github.com/salmanakhtar57",
  medium: "https://salman1234.medium.com/",
  x: "https://x.com/salman_codes"
};

export const newsletterUrl = "https://salman1.substack.com/";

// PORTFOLIO DATA
// ========================================
// 👇 Edit everything below this line 👇

const aboutData: AboutData = {
  // ---------- Basic Info ----------
  name: "Salman Akhtar",
  showCurtain: true, // Set to false to hide decorative curtains in Hero section

  // ---------- Hero Section ----------
  hero: {
    primaryCtaLink: "https://salman-akhtar.vercel.app/salmanakhtarresume.pdf",
    heroPara:
      "Python Developer | AI Enthusiast | Lifelong Learner",
  },

  // ---------- About Me Section ----------
  aboutMe: {
    heading: {
      normalText: "Hey there! I'm Salman, a Software Engineer and AI Engineer and Computer Science graduate from COMSATS University."
    },
    paragraphs: [
      "I'm passionate about building backend applications, AI powered solutions, and intelligent automation systems. I enjoy solving real world problems by combining backend development with AI. My work involves building AI agents, LLM based applications, chatbots, RAG systems, and integrating AI capabilities into existing applications and business workflows.",
      "I have experience working with backend systems, REST APIs, database driven applications, agentic workflows, and AI automations. I've worked on integrating LLMs, designing RAG pipelines, building intelligent retrieval systems, automating business processes, and connecting different services through APIs. My primary technologies include Python, Django, FastAPI, PostgreSQL, MongoDB, LangChain, OpenAI, Claude, Multi Agent Workflows, Docker, and AWS.",
      "Outside of work, I enjoy exploring new technologies, experimenting with AI tools, and building side projects to learn new concepts. I also like attending tech meetups and community events, connecting with other developers, exchanging ideas, and learning about what others are building. I also read books, join book clubs and write on substack."
    ],
  },

  // ---------- Work Experience ----------
  experience: [
    {
      role: "Python Developer",
      company: "WanderCode",
      description:
        "Building scalable backend systems using Python and Django, developing RESTful APIs, AI-driven features, third-party integrations, and optimized database architectures for modern web applications.",
      period: "Dec 2025 - Present",
    },
    {
      role: "Python Developer",
      company: "DevPandas",
      description:
        "Worked on Python development projects, building robust backend solutions and implementing efficient APIs for various client applications.",
      period: "Dec 2024 - Nov 2025",
    },
    {
      role: "Back End Developer",
      company: "Get AI Chatbots",
      description:
        "Developed AI-powered chatbot solutions, implemented RESTful APIs, and integrated LangChain for advanced conversational AI capabilities.",
      period: "Dec 2023 - Nov 2024",
    },
  ],

  // ---------- Social Media Links ----------
  // these are remix icons classes
  socialLinks: [
    {
      platform: "LinkedIn",
      url: socialLinks["linkedin"],
      icon: "ri-linkedin-fill",
    },
    {
      platform: "GitHub",
      url: socialLinks["github"],
      icon: "ri-github-fill",
    },
    {
      platform: "Medium",
      url: socialLinks["medium"],
      icon: "ri-medium-line",
    },
    {
      platform: "Twitter",
      url: socialLinks["x"],
      icon: "ri-twitter-x-fill",
    },
    {
      platform: "Instagram",
      url: socialLinks["instagram"],
      icon: "ri-instagram-fill",
    },
  ],

  // ---------- Contact Information ----------
  contact: {
    email: "salmanmaken10@gmail.com",
  },
};

export default aboutData;
