export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Language" | "Database" | "Tools";
  level: number; // percentage
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export const skillsData: Skill[] = [
  {
    name: "JavaScript / TypeScript",
    category: "Language",
    level: 95,
    icon: "📘",
  },
  { name: "C / C++", category: "Language", level: 85, icon: "📘" },
  { name: "Python", category: "Language", level: 75, icon: "📘" },
  { name: "Next.js 16 / React", category: "Frontend", level: 95, icon: "⚡" },
  { name: "Tailwind CSS", category: "Frontend", level: 90, icon: "🎨" },
  { name: "Node.js / Express.js", category: "Backend", level: 90, icon: "🟢" },
  { name: "FastAPI", category: "Backend", level: 70, icon: "🩵" },
  { name: "REST APIs", category: "Backend", level: 95, icon: "📡" },
  { name: "MongoDB", category: "Database", level: 90, icon: "📊" },
  { name: "Redis", category: "Database", level: 80, icon: "📊" },
  { name: "Prisma", category: "Database", level: 90, icon: "📊" },
  { name: "MySQL / PostgreSQL", category: "Database", level: 85, icon: "📊" },
];

export const projectsData: Project[] = [
  {
    id: "p1",
    title: "Cloud Storage Service",
    description:
      "A scalable direct-to-S3 upload pipeline using presigned URLs, while enforcing storage quotas, upload verification, and hierarchical directory size tracking.",
    tags: ["React.js", "Express.js", "MongoDb", "Redis", "OAuth", "AWS S3"],
    image:
      "https://static.vecteezy.com/system/resources/previews/069/294/097/non_2x/3d-cloud-storage-icon-cloud-with-multiple-files-inside-isolated-on-a-transparent-background-free-png.png",
    liveUrl: "https://example.com/cosmic",
    githubUrl: "https://github.com/controlcoder/cloud-storage-service",
  },
  {
    id: "p2",
    title: "Sketch Velvet",
    description:
      "A collaborative infinite canvas whiteboard featuring autosave and role-based board sharing designed with a scalable architecture for future real-time collaboration.",
    tags: ["React.js", "Rough.js", "TypeScript", "Express.js", "Prisma"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3vcJt-uOxf4PfCSrEf9PyJMtUBQmI_K8vJ6sJbtxosg&s=10",
    liveUrl: "https://example.com/nebula",
    githubUrl: "https://github.com/controlcoder/sketch-velvet",
  },
  {
    id: "p3",
    title: "SnapTalk",
    description:
      "A real-time messaging application designed to provide seamless, secure, and interactive communication across devices.",
    tags: ["React.js", "Express.js", "Tailwind CSS", "MongoDB"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUY-cenIEq43bYJY1vEzXMAZ3B0PZSZXNsWo9MLQtp2w&s=10",
    liveUrl: "https://example.com/quantum",
    githubUrl: "https://github.com/controlcoder/chat-app",
  },
];

export const experienceData: Experience[] = [
  {
    id: "e1",
    role: "Senior Creative Developer",
    company: "Dimension Interactive",
    period: "2024 - Present",
    description: [
      "Lead the production of highly responsive React Three Fiber web experiences.",
      "Architected Next.js micro-frontends with integrated real-time dynamic shaders.",
      "Optimized web applications resulting in a 40% increase in rendering frame-rates.",
    ],
  },
  {
    id: "e2",
    role: "Frontend & 3D Engineer",
    company: "Aether Systems",
    period: "2022 - 2024",
    description: [
      "Implemented elaborate scroll-sequenced animations using GSAP and ScrollTrigger.",
      "Engineered clean state-management flows using Zustand, syncing DOM scroll triggers with Canvas nodes.",
      "Pioneered procedural generation components to replace heavy asset load budgets, lowering bundle sizes by 80%.",
    ],
  },
  {
    id: "e3",
    role: "Full Stack Web Developer",
    company: "Launchpad Labs",
    period: "2020 - 2022",
    description: [
      "Built dynamic, interactive React components combined with robust Node.js backend services.",
      "Engineered flexible custom database schemas and high-throughput GraphQL APIs.",
      "Implemented rigid accessibility policies ensuring WCAG AA standard compliance across multiple web platforms.",
    ],
  },
];
