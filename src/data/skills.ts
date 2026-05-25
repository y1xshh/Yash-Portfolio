export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", ".NET", "REST API"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL", "SQL Server"],
  },
];

