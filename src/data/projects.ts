export type Project = {
  id: number;
  title: string;
  description: string;
  tech: string[];
  images?: {
    cover?: string;
  };
  github: string;
  live: string;
  featuredTag?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Visit Tracking System",
    description:
      "Backend-led tracking system with role-based authentication, query optimization, and REST API services.",
    tech: ["Node.js", "Express.js", "SQL"],
    images: { cover: "/projects/sis.png" },
    github: "https://github.com/yashsen",
    live: "",
    featuredTag: "Backend Lead",
  },
  {
    id: 2,
    title: "Production Management System",
    description:
      "Workflow and inventory management backend that improves efficiency through structured data flows.",
    tech: ["Node.js", "Express.js", "SQL"],
    images: { cover: "/projects/ai.png" },
    github: "https://github.com/yashsen",
    live: "",
    featuredTag: "Backend Contributor",
  },
  {
    id: 3,
    title: "CRM System",
    description:
      "Learning project focused on CRUD operations, database design, and scalable backend architecture.",
    tech: ["JavaScript", "Node.js", "SQL"],
    images: { cover: "/projects/ecommerce.png" },
    github: "https://github.com/yashsen",
    live: "",
    featuredTag: "Learning Project",
  },
  {
    id: 4,
    title: "PPT Maker Web App",
    description:
      "Full stack presentation builder with frontend UI and backend slide creation logic.",
    tech: ["JavaScript", "HTML", "CSS"],
    images: { cover: "/projects/ai.png" },
    github: "#",
    live: "#",
    featuredTag: "Frontend + Backend",
  },
];

