export const NAV_LINKS = ["About", "Projects", "Skills", "Contact"];

export type Project = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: string;
  year: string;
  url?: string;
  urlLabel?: string;
  githubUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "BomKalkulator",
    subtitle: "iOS · Mobile",
    description:
      "iOS app published on the App Store for toll calculation in Norway. The core challenge was designing how to present toll stations visually on a map — making complex road data intuitive and readable for the user. Fetches live data from the NVDB API and visualizes it with MapKit.",
    tags: ["Swift", "MapKit", "NVDB API", "App Store"],
    accent: "#00d4ff",
    year: "2026",
    url: "https://apps.apple.com/no/app/bomkalkulator/id6763222702",
    urlLabel: "View on App Store · iOS only",
    githubUrl: "https://github.com/monicarito15/BomKalkulator",
  },
  {
    id: 2,
    title: "Sensor Dashboard",
    subtitle: "Frontend · React",
    description:
      "Real-time sensor monitoring dashboard built for Elivate Group as a bachelor project. Focused on performance optimization and REST API integration.",
    tags: ["React", "TypeScript", "REST API", "Charts"],
    accent: "#8b5cf6",
    year: "2026",
  },
  {
    id: 3,
    title: "Video Portal",
    subtitle: "Full-Stack · Azure",
    description:
      "B2C video streaming portal with Google OAuth, Stripe payments and Azure Blob Storage. Automated deployment via GitHub Actions CI/CD.",
    tags: ["React", "TypeScript", "Azure", "Supabase", "Stripe"],
    accent: "#f43f5e",
    year: "2026",
    url: "https://lemon-grass-0fa3f7310.7.azurestaticapps.net/",
    urlLabel: "View live demo",
    githubUrl: "https://github.com/monicarito15/artist-portal",
  },
  {
    id: 4,
    title: "AI Chatbot",
    subtitle: "AI · Full-Stack",
    description:
      "Conversational AI chatbot built with the Claude API, secured via Azure Functions to protect API keys. Designed as a demo for internal organizational use cases.",
    tags: ["React", "Claude API", "Azure Functions", "TypeScript"],
    accent: "#10b981",
    year: "2026",
    url: "https://www.carolinamera.com",
    urlLabel: "Try it — robot button bottom right ↗",
    githubUrl: "https://github.com/monicarito15/portfolio",
  },
  {
    id: 5,
    title: "AI Job Search Agent",
    subtitle: "AI · Autonomous Agent",
    description:
      "Autonomous agent built in TypeScript that searches job listings on finn.no, nav.no and LinkedIn, fetches company data, and generates structured overviews of requirements and matches. Uses the Claude API in an agentic loop.",
    tags: ["TypeScript", "Claude API", "Node.js", "Agents"],
    accent: "#f59e0b",
    year: "2026",
    githubUrl: "https://github.com/monicarito15/ai-job-search-agent",
  },
];

export const SKILLS = [
  { name: "React / TypeScript", level: 88, color: "#00d4ff" },
  { name: "JavaScript / HTML / CSS", level: 90, color: "#8b5cf6" },
  { name: "Swift / iOS", level: 78, color: "#f43f5e" },
  { name: "Kotlin / Android", level: 72, color: "#10b981" },
  { name: "Azure / CI/CD", level: 75, color: "#8b5cf6" },
  { name: "Microsoft Power Platform", level: 76, color: "#00d4ff" },
  { name: "UX / Figma", level: 80, color: "#f43f5e" },
  { name: "SQL (MySQL / Postgres)", level: 74, color: "#10b981" },
];

export const STACK = [
  "React", "TypeScript", "Swift", "Kotlin", "JavaScript",
  "HTML", "CSS", "Azure", "GitHub Actions", "Supabase",
  "Figma", "Java", "C#", "MySQL", "Postgres",
  "Power Automate", "Power Apps", "Power Platform",
];

export const EXPERIENCE = [
  { role: "Full-Stack & Mobile Developer", company: "Freelance / Projects", period: "2024—present", color: "#8b5cf6" },
  { role: "Bachelor Project — Elivate Group", company: "Høyskolen Kristiania", period: "2026", color: "#00d4ff" },
  { role: "Medical Secretary", company: "Fokus Legesenter", period: "2020—2023", color: "#f43f5e" },
];

export const STATS = [
  { value: "3+", label: "Projects published", color: "#8b5cf6" },
  { value: "13+", label: "Years of professional experience", color: "#00d4ff" },
  { value: "3", label: "Languages spoken", color: "#f43f5e" },
  { value: "2026", label: "Bachelor degree", color: "#10b981" },
];
