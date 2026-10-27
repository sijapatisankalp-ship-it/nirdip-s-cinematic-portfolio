// Edit this file to update the portfolio. Only add verified facts.
import hackathon from "@/assets/hackathon.png.asset.json";
import surveyCamp from "@/assets/survey-camp.png.asset.json";

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/nirdip-sijapati-043a15391/",
  github: "https://github.com/sijapatisankalp-ship-it",
  email: "", // add your email, e.g. "hello@nirdipsijapati.com.np"
};

export type TimelineItem = { title: string; detail: string; date?: string };
export const timeline: TimelineItem[] = [
  { title: "Undergraduate studies begin", detail: "Bachelor's in Civil Engineering at IOE, Purwanchal Campus, Dharan." },
  { title: "Semester IV", detail: "Current academic stage — result pending." },
  { title: "Survey camp & field documentation", detail: "Field data collection, topographic mapping and team-based survey work at ERC, Dharan." },
  { title: "Coursework & technical problem-solving", detail: "Core civil engineering subjects, hydraulics, calculations and technical reporting." },
  { title: "Programming & AI-related learning", detail: "Python, C, Git/GitHub and AI-assisted workflows." },
  { title: "Hackathon & concept development", detail: "National Design Hackathon — Sajilo Shelter, a transitional shelter concept." },
  { title: "Expected graduation", detail: "Bachelor of Civil Engineering.", date: "2028" },
];

export type Project = {
  no: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  image?: string;
  details: string[];
};
export const projects: Project[] = [
  {
    no: "01",
    title: "Shardukhola Bridge Survey",
    category: "Surveying / Fieldwork",
    status: "Completed — documentation being added",
    summary: "A detailed bridge survey at Shardukhola, Dharan, carried out by Group E using a total station.",
    details: ["Location: Shardukhola, Dharan", "Survey date: 2083/01/28", "Team: Group E", "Equipment: Total station", "Purpose: Detailed bridge survey"],
  },
  {
    no: "02",
    title: "ERC Survey Camp",
    category: "Fieldwork / Survey Documentation",
    status: "Completed",
    summary: "Survey camp at Eastern Regional Campus, Dharan — field data collection, team collaboration and a topographic map of the campus.",
    image: surveyCamp.url,
    details: ["Field data collection", "Team collaboration", "Topographic map of ERC Dharan"],
  },
  {
    no: "03",
    title: "Sajilo Shelter",
    category: "National Design Hackathon / Concept Design",
    status: "Concept design — in progress",
    summary: "A transitional shelter concept exploring adaptability to flood and earthquake hazards.",
    image: hackathon.url,
    details: ["Modular, dismountable configuration", "Replaceable enclosure panels", "Site-adaptable foundation & floor elevation", "Material selection and constructability"],
  },
  {
    no: "04",
    title: "Engineering Computation",
    category: "Programming / Digital Tools",
    status: "Documentation in progress",
    summary: "Engineering-related programs in Python and C. Verified examples will be added here.",
    details: ["Problem statement", "Method & code", "Inputs, outputs & verification"],
  },
  {
    no: "05",
    title: "Visual Design & Digital Creativity",
    category: "Visual Communication",
    status: "Curating",
    summary: "Selected original work in Canva, engineering educational content and technical diagrams.",
    details: ["Canva", "Technical diagrams", "Educational content"],
  },
  {
    no: "06",
    title: "Nirmal Project",
    category: "Details to be supplied",
    status: "Project documentation in progress",
    summary: "Project documentation in progress.",
    details: [],
  },
];

export type Credential = {
  title: string;
  issuer: string;
  date?: string;
  category: "Artificial Intelligence" | "Programming and Development" | "Design and Creativity" | "Workshops and Training";
  url?: string;
  image?: string;
  description?: string;
};
// Add certificates exactly as they appear on LinkedIn / the certificate itself.
export const credentials: Credential[] = [];

export const skills = [
  { group: "Civil Engineering", items: [["Surveying & field documentation", "Project experience"], ["Topographic mapping", "Project experience"], ["Hydraulics & water coursework", "Learning"], ["Engineering calculations & reporting", "Practicing"]] },
  { group: "Digital Tools", items: [["Python and C", "Practicing"], ["Git and GitHub", "Learning"], ["Canva & visual design", "Practicing"], ["AI-assisted workflows", "Practicing"]] },
  { group: "Design & Collaboration", items: [["Technical communication", "Practicing"], ["Concept development", "Project experience"], ["Engineering documentation", "Project experience"], ["Collaborative project work", "Project experience"]] },
] as const;

export type Note = { title: string; date: string; category: string; intro: string };
export const notes: Note[] = [];
