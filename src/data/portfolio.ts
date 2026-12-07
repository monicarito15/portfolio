export const NAV_LINKS = ["About", "Projects", "Skills", "Experience", "Contact"];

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
    subtitle: "iOS . Mobile",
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
    subtitle: "Frontend . React",
    description:
      "Real-time sensor monitoring dashboard built for Elivate Group as a bachelor project. Focused on performance optimization and REST API integration.",
    tags: ["React", "TypeScript", "REST API", "Charts"],
    accent: "#8b5cf6",
    year: "2026",
  },
  {
    id: 3,
    title: "Video Portal",
    subtitle: "Fullstack . Azure",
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
    subtitle: "AI . Fullstack",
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
    subtitle: "AI . Autonomous Agent",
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
  { name: "C# / .NET", level: 76, color: "#f43f5e" },
  { name: "Swift / iOS", level: 78, color: "#10b981" },
  { name: "Kotlin / Android", level: 72, color: "#00d4ff" },
  { name: "Azure / CI/CD", level: 75, color: "#8b5cf6" },
  { name: "Microsoft Power Platform", level: 76, color: "#f43f5e" },
  { name: "UX / Figma", level: 80, color: "#10b981" },
  { name: "SQL (MySQL / Postgres)", level: 74, color: "#00d4ff" },
];

export const STACK = [
  "React", "TypeScript", "JavaScript", "HTML", "CSS",
  "C#", ".NET", "Java", "Python", "Node.js",
  "Swift", "Kotlin", "React Native", "Flutter", "Angular",
  "Azure", "GitHub Actions", "Supabase", "Firebase",
  "Power Platform", "Power Automate", "Power Apps", "Copilot Studio",
  "Claude API", "Figma", "MySQL", "Postgres", "Git",
];

export const EXPERIENCE = [
  {
    role: "Full-Stack & Mobile Developer",
    company: "Freelance / Own projects",
    period: "2023 . 2026",
    color: "#8b5cf6",
    description: "iOS, web and AI projects. From an App Store release to Azure-hosted platforms with CI/CD, TypeScript and the Claude API.",
  },
  {
    role: "Bachelor Project . Elivate Group",
    company: "Høyskolen Kristiania",
    period: "2026",
    color: "#00d4ff",
    description: "Built a real-time sensor monitoring dashboard in React and TypeScript, with a focus on performance and REST API integration.",
  },
  {
    role: "Waiter · Childcare Assistant · Beauty Therapist",
    company: "Various roles",
    period: "2009 . 2018",
    color: "#8b5cf6",
    description: "Varied roles in service, care and beauty. Broad experience working with people, communication and hands-on problem solving.",
  },
  {
    role: "Medical Secretary",
    company: "Fokus Legesenter",
    period: "2020 . 2023",
    color: "#f43f5e",
    description: "Daily work with the systems healthcare runs on. Where my interest in building better ones started.",
  },
  {
    role: "Bachelor in Graphic Design",
    company: "ESPOL, Ecuador",
    period: "2003 . 2006",
    color: "#10b981",
    description: "Foundation in visual communication, layout and design thinking that still shapes how I approach every interface.",
  },
];

export const CERTIFICATIONS = [
  { name: "Microsoft 365 Copilot & Agents", issuer: "Glasspaper / Microsoft", code: "AB-620T00", year: "Nov 2026", color: "#00d4ff" },
];

export const STATS = [
  { value: "3+", label: "Projects published", color: "#8b5cf6" },
  { value: "13+", label: "Years of professional experience", color: "#00d4ff" },
  { value: "3", label: "Languages spoken", color: "#f43f5e" },
  { value: "2026", label: "Bachelor degree", color: "#10b981" },
];
