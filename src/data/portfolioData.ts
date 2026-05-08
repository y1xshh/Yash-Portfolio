export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const portfolioProfile = {
  name: "Your Name",
  role: "Frontend Developer",
  subtitle:
    "I craft premium, high-performance web experiences with modern UI engineering and thoughtful motion.",
};

export const aboutCards = [
  {
    title: "Experience",
    description:
      "Building interfaces that feel fast, polished, and accessible. Strong focus on layout, responsiveness, and design systems.",
  },
  {
    title: "Approach",
    description:
      "Minimal yet futuristic: clean typography, glass-like depth, and gradients with purposeful animation.",
  },
  {
    title: "Quality",
    description:
      "Reusable components, consistent spacing, and performance-first patterns. Production-ready architecture.",
  },
];

export const skills = [
  {
    title: "Core",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "UI Architecture"],
  },
  {
    title: "Motion & UX",
    items: ["Framer Motion", "Micro-interactions", "Scroll Animations"],
  },
  {
    title: "Design",
    items: ["Glassmorphism", "Typography", "Futuristic Layouts"],
  },
];

export const skillTechIcons = [
  { name: "React", key: "react" },
  { name: "Next.js", key: "next" },
  { name: "Tailwind", key: "tailwind" },
  { name: "Vercel", key: "vercel" },
];

export const projects = [
  {
    title: "Nebula Dashboard",
    description:
      "A premium analytics UI with glass cards, responsive grids, and motion-driven interactions.",
    tech: ["Next.js", "React", "Tailwind", "Framer Motion"],
    githubHref: "#",
    liveHref: "#",
  },
  {
    title: "Atlas Portfolio",
    description:
      "A clean, futuristic portfolio template featuring section reveals, timeline, and smooth navigation.",
    tech: ["TypeScript", "UI System", "Motion"],
    githubHref: "#",
    liveHref: "#",
  },
  {
    title: "Pulse Landing",
    description:
      "High-converting hero and marketing sections with subtle gradients and fast loading components.",
    tech: ["Next.js", "Tailwind", "Accessibility"],
    githubHref: "#",
    liveHref: "#",
  },
];

export const experience = [
  {
    company: "Company Name",
    role: "Senior Frontend Developer",
    duration: "2023 — Present",
    description:
      "Led UI architecture, built reusable component libraries, and shipped responsive experiences with production-grade motion.",
  },
  {
    company: "Another Company",
    role: "Frontend Developer",
    duration: "2021 — 2023",
    description:
      "Developed modern web features, improved performance, and collaborated on design systems and interaction patterns.",
  },
  {
    company: "Startup",
    role: "UI Engineer",
    duration: "2019 — 2021",
    description:
      "Built marketing and product UIs with focus on accessibility, layout consistency, and delightful micro-interactions.",
  },
];

export const contact = {
  email: "you@example.com",
  phone: "+1 (555) 123-4567",
  social: [
    { name: "GitHub", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "X", href: "#" },
  ],
};

