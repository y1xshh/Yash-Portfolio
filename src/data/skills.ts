export type Skill = {
  name: string;
  description?: string;
  level?: string;
};

export const skills: Skill[] = [
  { name: "JavaScript", description: "Modern ES features and full stack patterns" },
  { name: "Node.js", description: "REST APIs, middleware, and backend services" },
  { name: "Express.js", description: "Server-side routing and API design" },
  { name: "SQL", description: "Relational database design and queries" },
  { name: "HTML", description: "Semantic markup and accessible structure" },
  { name: "CSS", description: "Responsive layouts and polished interfaces" },
  { name: "React", description: "Frontend component architecture" },
  { name: "Next.js", description: "SSG/SSR and modern web performance" },
  { name: "Git", description: "Version control and collaboration workflows" },
  { name: "Algorithms", description: "Problem solving with data structures and algorithmic thinking" },
];

