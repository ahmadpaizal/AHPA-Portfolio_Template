export interface PersonalData {
  fullName: string;
  brandName: string;
  tagline: string;
  supportingStatement: string;
  heroSummary: string;
  disciplines: string[];
  aboutHeadline: string;
  aboutParagraphs: string[];
  education: {
    program: string;
    institution: string;
    country: string;
    note?: string;
  };
  /**
   * Replace with your own portrait image path (e.g. "/src/assets/images/portrait.jpg")
   * and set isPortraitCustom to true when ready.
   */
  portraitImage: string;
  portraitAlt: string;
  isPortraitCustom: boolean;
  copyrightYear: number;
}

export const personalData: PersonalData = {
  fullName: "Your Name",
  brandName: "Your Brand",
  tagline: "Technology & Business.",
  supportingStatement: "Building Digital Possibilities.",
  heroSummary:
    "A multidisciplinary professional working across web development, software engineering, IT project management, and business development.",
  disciplines: [
    "Web Development",
    "Software Development",
    "IT Project Management",
    "Business Development",
  ],
  aboutHeadline: "Connecting technical execution with practical business direction.",
  aboutParagraphs: [
    "Introduce yourself here — share your background, discipline, and what drives your work across technology, creativity, and business.",
    "Update this section in src/data/personal.ts with your real biography, focus areas, and the kind of digital products or initiatives you enjoy building.",
  ],
  education: {
    program: "Your Major / Degree",
    institution: "Your University",
    country: "Your Country",
  },
  portraitImage: "/src/assets/images/profile_monolith.jpg",
  portraitAlt:
    "Abstract dark basalt geometric sculpture with a brushed copper ring used as a visual placeholder.",
  isPortraitCustom: false,
  copyrightYear: 2026,
};
