export type Experience = {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights?: string[];
};

export const experience: Experience[] = [
  {
    id: 1,
    company: "MPBOU",
    role: "Frontend Developer",
    duration: "2025 - Present",
    description:
      "Worked on SIS portal and dynamic dashboard systems focused on fast UX and maintainable UI architecture.",
    highlights: [
      "Improved UI responsiveness and layout consistency",
      "Built reusable components and page-level abstractions",
    ],
  },
  {
    id: 2,
    company: "Freelance",
    role: "Full Stack Developer",
    duration: "2024 - 2025",
    description:
      "Built modern responsive web applications with an emphasis on clean UI, dynamic data flows, and production-ready structure.",
    highlights: [
      "Delivered scalable UI patterns and component libraries",
      "Integrated APIs and refined accessibility + motion",
    ],
  },
];

