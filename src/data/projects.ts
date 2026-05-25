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
    title: "AI Portfolio",
    description:
      "Cinematic AI powered portfolio with voice interaction and animated avatar.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/yourname/ai-portfolio",
    live: "https://yourportfolio.com",
    image: "/projects/portfolio.png",
    featured: true,
    featuredTag: "Featured build",
  },
  {
    id: 2,
    title: "University ERP",
    description:
      "Large scale university management system with SIS workflow.",
    tech: ["React", ".NET", "SQL Server"],
    github: "",
    live: "",
    image: "/projects/erp.png",
    featured: false,
    featuredTag: "ERP System",
  },
];

