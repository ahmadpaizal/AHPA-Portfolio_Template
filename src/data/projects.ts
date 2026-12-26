export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  technologies: string[];
  roles: string[];
  highlights: string[];
  highlightsLabel: string;
  status: string;
  image: string;
  imageAlt: string;
  isAbstractVisual: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
}

/**
 * Editable project showcase.
 * Replace these template items with your own projects and screenshots.
 * Leave githubUrl and liveDemoUrl undefined to hide unavailable links automatically.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "project-one",
    number: "01",
    title: "Project Title One",
    shortTitle: "Project One",
    category: "Web & Systems",
    description:
      "Replace this summary with a concise overview of the problem your project addresses, the system architecture, and its main purpose.",
    technologies: ["TypeScript", "React", "SQL", "REST API"],
    roles: ["Lead Developer", "System Design"],
    highlightsLabel: "Core Features",
    highlights: [
      "Role-based user flows",
      "Structured data management",
      "Responsive web interface",
      "Modular application architecture",
    ],
    status: "Template Sample",
    image: "/src/assets/images/project_01_optical.jpg",
    imageAlt:
      "Abstract dark 3D optical lens render representing a technical web system project.",
    isAbstractVisual: true,
    featured: true,
  },
  {
    id: "project-two",
    number: "02",
    title: "Project Title Two",
    shortTitle: "Project Two",
    category: "Platform Concept",
    description:
      "Describe a collaborative platform, marketplace, or community product concept you designed or engineered.",
    technologies: ["HTML", "CSS", "JavaScript"],
    roles: ["Web Developer", "UI/UX Designer"],
    highlightsLabel: "Focus Areas",
    highlights: [
      "Clear onboarding and discovery flow",
      "Accessible visual hierarchy",
      "Component-driven layout structure",
      "Growth and positioning considerations",
    ],
    status: "Concept Sample",
    image: "/src/assets/images/project_02_bronze.jpg",
    imageAlt:
      "Abstract dark 3D sculpture of interlocking bronze ribbons and glass spheres.",
    isAbstractVisual: true,
    featured: true,
  },
  {
    id: "project-three",
    number: "03",
    title: "Project Title Three",
    shortTitle: "Project Three",
    category: "Landing Page & SEO",
    description:
      "Showcase a brand landing page, marketing campaign site, or editorial web experience focused on clarity and conversion.",
    technologies: ["HTML", "CSS", "JavaScript"],
    roles: ["Web Developer", "Digital Strategy"],
    highlightsLabel: "Project Focus",
    highlights: [
      "Editorial landing page layout",
      "Promotional storytelling structure",
      "Responsive cross-device design",
      "Search engine optimization foundations",
    ],
    status: "Template Sample",
    image: "/src/assets/images/project_03_ceramic.jpg",
    imageAlt:
      "Abstract dark 3D still life of matte ceramic forms and curved copper arcs.",
    isAbstractVisual: true,
  },
  {
    id: "project-four",
    number: "04",
    title: "Project Title Four",
    shortTitle: "Project Four",
    category: "Web Application",
    description:
      "Highlight a functional browser application, workflow utility, or lightweight productivity tool built for real-world use.",
    technologies: ["JavaScript", "Local Storage", "Cloud API"],
    roles: ["Frontend Developer", "Application Logic"],
    highlightsLabel: "Core Features",
    highlights: [
      "Client-side state persistence",
      "Connectivity and error handling",
      "Structured multi-step workflow",
      "Clean external service integration",
    ],
    status: "Template Sample",
    image: "/src/assets/images/project_04_glass.jpg",
    imageAlt:
      "Abstract dark 3D architectural stack of smoked glass plates with copper beveled edges.",
    isAbstractVisual: true,
  },
];
