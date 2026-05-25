export type Project = {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  image: string;
  featured: boolean;
  featuredTag?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Portfolio System",
    description:
      "A cinematic AI-native portfolio experience featuring conversational interactions, intelligent motion systems, voice-driven UI orchestration, and reactive avatar behavior designed to feel emotionally alive.",
    tech: [
      "Next.js",
      "TypeScript",
      "Framer Motion",
      "Tailwind CSS",
      "AI Runtime",
      "Event Architecture",
    ],
    github: "https://github.com/y1xshh/ai-portfolio",
    live: "https://yourportfolio.com",
    image: "/projects/ai-portfolio.png",
    featured: true,
    featuredTag: "AI Native Experience",
  },

  {
    id: 2,
    title: "Visit Tracking System",
    description:
      "Designed scalable backend APIs and secure authentication workflows for real-time employee visit tracking, role management, and operational monitoring systems.",
    tech: [
      "Node.js",
      "Express.js",
      "JWT",
      "MySQL",
      "REST APIs",
      "Backend Architecture",
    ],
    github: "",
    live: "",
    image: "/projects/visit-tracking.png",
    featured: true,
    featuredTag: "Backend Engineering",
  },

  {
    id: 3,
    title: "Production Management Platform",
    description:
      "Built backend workflow systems and optimized database handling for inventory operations, production tracking, and scalable operational data processing.",
    tech: [
      "Node.js",
      "Express.js",
      "SQL",
      "Database Optimization",
      "REST APIs",
    ],
    github: "",
    live: "",
    image: "/projects/production-management.png",
    featured: false,
  },

  {
    id: 4,
    title: "CRM Management System",
    description:
      "Developed customer relationship management workflows with secure CRUD operations, authentication systems, and scalable database relationship handling.",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Authentication",
      "CRUD Systems",
    ],
    github: "",
    live: "",
    image: "/projects/crm-system.png",
    featured: false,
  },

  {
    id: 5,
    title: "PPT Maker Web App",
    description:
      "Created a full-stack presentation generation platform with dynamic slide management, structured backend processing, and modern responsive interfaces.",
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "Dynamic Rendering",
      "Full Stack",
    ],
    github: "",
    live: "",
    image: "/projects/ppt-maker.png",
    featured: false,
  },

  {
    id: 6,
    title: "University ERP System",
    description:
      "A large-scale university workflow platform focused on student onboarding, administration management, analytics dashboards, and secure role-based architecture.",
    tech: [
      "React",
      ".NET",
      "SQL Server",
      "Dashboard Systems",
      "Enterprise Architecture",
    ],
    github: "",
    live: "",
    image: "/projects/university-erp.png",
    featured: true,
    featuredTag: "Enterprise Platform",
  },
];
