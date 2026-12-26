export interface ExperienceEntry {
  id: string;
  index: string;
  company: string;
  position: string;
  period: string;
  location?: string;
  description?: string;
  achievements?: string[];
  focusAreas?: string[];
}

/**
 * Editable experience timeline.
 * Replace these template entries with your real roles, dates, responsibilities, and achievements.
 */
export const experienceData: ExperienceEntry[] = [
  {
    id: "role-one",
    index: "01",
    company: "Company Name One",
    position: "Your Position / Role",
    period: "20XX — Present",
    description: "",
    achievements: [],
    focusAreas: ["Technical Leadership", "Software Engineering", "Digital Solutions"],
  },
  {
    id: "role-two",
    index: "02",
    company: "Company Name Two",
    position: "Your Position / Role",
    period: "20XX — 20XX",
    description: "",
    achievements: [],
    focusAreas: ["Business Development", "Strategy", "Collaboration"],
  },
];
