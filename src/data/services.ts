export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: "globe" | "code" | "kanban" | "briefcase";
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    description: "Developing responsive and functional web experiences.",
    icon: "globe",
  },
  {
    id: "software-development",
    index: "02",
    title: "Software Development",
    description: "Building software solutions with structured development practices.",
    icon: "code",
  },
  {
    id: "it-project-management",
    index: "03",
    title: "IT Project Management",
    description:
      "Supporting project planning, coordination, and technology implementation.",
    icon: "kanban",
  },
  {
    id: "business-development",
    index: "04",
    title: "Business Development",
    description:
      "Exploring business opportunities and connecting technology with business value.",
    icon: "briefcase",
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    index: "01",
    title: "Discover",
    description: "Understand the problem, goals, and requirements.",
  },
  {
    index: "02",
    title: "Plan",
    description: "Define the structure, approach, and project direction.",
  },
  {
    index: "03",
    title: "Design",
    description: "Create the user experience and visual direction.",
  },
  {
    index: "04",
    title: "Develop",
    description: "Implement the solution using appropriate technologies.",
  },
  {
    index: "05",
    title: "Refine",
    description: "Test, improve, and optimize the final result.",
  },
];
