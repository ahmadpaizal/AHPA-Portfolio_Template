export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: {
    name: string;
    context?: string;
  }[];
}

/**
 * Editable capabilities and tools.
 * No invented proficiency percentages or mastery claims are included.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    summary: "Modern web foundations, server-side scripting, and interactive frontend frameworks.",
    skills: [
      { name: "HTML", context: "Semantic structure" },
      { name: "CSS", context: "Layout & styling" },
      { name: "JavaScript", context: "Client interactivity" },
      { name: "PHP", context: "Backend web logic" },
      { name: "Laravel", context: "Web framework" },
      { name: "Vue.js", context: "Component UI" },
      { name: "React", context: "Interactive interfaces" },
    ],
  },
  {
    id: "software-development",
    index: "02",
    title: "Software",
    summary: "Structured programming, relational databases, and API-driven application architecture.",
    skills: [
      { name: "Java", context: "Object-oriented code" },
      { name: "PHP", context: "Application backend" },
      { name: "MySQL", context: "Relational database" },
      { name: "MariaDB", context: "Database engine" },
      { name: "REST API", context: "Service integration" },
      { name: "Frontend Development", context: "User-facing systems" },
    ],
  },
  {
    id: "design-digital",
    index: "03",
    title: "Design & Digital",
    summary: "Interface clarity, responsive systems, and structured visual presentation.",
    skills: [
      { name: "UI/UX Design", context: "Interface thinking" },
      { name: "Figma", context: "Design & prototyping" },
      { name: "Bootstrap", context: "Responsive components" },
      { name: "Responsive Web Design", context: "Multi-device layouts" },
    ],
  },
  {
    id: "business-management",
    index: "04",
    title: "Business & Management",
    summary: "Bridging technology initiatives with planning, visibility, and commercial goals.",
    skills: [
      { name: "Business Development", context: "Growth & opportunities" },
      { name: "Digital Marketing", context: "Audience strategy" },
      { name: "SEO", context: "Search visibility" },
      { name: "IT Project Management", context: "Delivery coordination" },
      { name: "Project Planning", context: "Scope & structure" },
    ],
  },
];
