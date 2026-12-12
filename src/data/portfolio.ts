// Edit this file to update the portfolio. Only add verified facts.
import { surveyPresentation, surveySlideImages } from "./survey-presentation";
import guideCover from "@/assets/ioe-guide-1672.webp.asset.json";
import guide320 from "@/assets/ioe-guide-320.webp.asset.json";
import guide640 from "@/assets/ioe-guide-640.webp.asset.json";
import guide960 from "@/assets/ioe-guide-960.webp.asset.json";
// Images live in public/images/ and are referenced with root-relative paths
// so they work on any host (Lovable, GitHub Pages, custom domains).

const img = (name: string) => `/images/${name}`;

export const LINKS = {
  contactForm: "https://forms.gle/vD3GFsfroAcZQvVS7",
  linkedin: "https://www.linkedin.com/in/nirdip-sijapati-043a15391/",
  github: "https://github.com/sijapatisankalp-ship-it",
  email: "nirdipsijapati@gmail.com",
};

// Semester results: keep the real GPA/grade only; unpublished semesters say so.
export type SemesterResult = { sem: string; result: string };
export type TimelineItem = { title: string; detail: string; date?: string; results?: SemesterResult[] };
export const timeline: TimelineItem[] = [
  { title: "Undergraduate studies begin", detail: "Bachelor's in Civil Engineering at IOE, Purwanchal Campus, Dharan." },
  {
    title: "Semester results",
    detail: "Progress through the civil engineering programme, semester by semester.",
    results: [
      { sem: "Semester I", result: "GPA 3.79" },
      { sem: "Semester II", result: "GPA 3.79" },
      { sem: "Semester III", result: "GPA 3.65" },
      { sem: "Semester IV", result: "Results not published yet" },
    ],
  },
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
  images?: string[];
  documents?: { title: string; url: string; format: string; cover?: string }[];
  details: string[];
};
export const projects: Project[] = [
  {
    no: "01",
    title: "Shardukhola Bridge Survey",
    category: "Surveying / Fieldwork",
    status: "Completed — documentation being added",
    summary: "A detailed bridge survey at Shardukhola, Dharan, carried out by Group E using a total station.",
    image: img("shardukhola-bridge-survey.png"),
    details: ["Location: Shardukhola, Dharan", "Survey date: 2083/01/28", "Team: Group E", "Equipment: Total station", "Purpose: Detailed bridge survey"],
  },
  {
    no: "02",
    title: "ERC Survey Camp",
    category: "Fieldwork / Survey Documentation",
    status: "Completed — presentation available",
    summary: "Group E1 survey camp at IOE, Purwanchal Campus, Dharan — campus topographic mapping, Shardu Khola bridge site survey and road alignment studies.",
    image: img("survey-camp.png"),
    images: [img("survey-camp.png"), ...surveySlideImages],
    documents: [surveyPresentation],
    details: ["Group E1 · CD Section", "Camp dates: 2083/01/22–2083/01/31 (BS)", "Traverse computation, levelling and contour mapping", "Campus and bridge topographic maps", "58-slide presentation to the Department of Civil Engineering, ERC"],
  },
  {
    no: "03",
    title: "Sajilo Shelter",
    category: "National Design Hackathon / Concept Design",
    status: "Concept design — in progress",
    summary: "A transitional shelter concept exploring adaptability to flood and earthquake hazards.",
    image: img("hackathon.png"),
    details: ["Modular, dismountable configuration", "Replaceable enclosure panels", "Site-adaptable foundation & floor elevation", "Material selection and constructability"],
  },
  {
    no: "04",
    title: "Engineering Computation",
    category: "Programming / Digital Tools",
    status: "Working examples added",
    summary: "Real programs and data work — a gesture-control computer vision app, concrete strength data analysis and Python programs.",
    image: img("gesture-control-motion.png"),
    images: [img("gesture-control-motion.png"), img("abrams-law-plot.png"), img("python-nationality-program.png")],
    details: ["Gesture control app — head-tracking computer vision (Action: NEUTRAL / UP / DOWN / LEFT / RIGHT)", "Abrams' Law — water-cement ratio vs compressive strength data plot", "Python programs — input validation, greeting logic and conditionals"],
  },
  {
    no: "05",
    title: "Visual Design & Digital Creativity",
    category: "Visual Communication",
    status: "Curating",
    summary: "Selected original work in Canva — reels, memes and educational designs — plus engineering diagrams and content.",
    image: img("canva-creative-workspace-portfolio.png"),
    images: [img("canva-creative-workspace-portfolio.png"), img("canva-dashboard.png")],
    details: ["Canva", "Canva dashboard — reels and designs in progress", "Technical diagrams", "Educational content"],
  },
  {
    no: "06",
    title: "MoodMirror",
    category: "AI Agents / Web App",
    status: "Capstone submitted — Kaggle Agents Intensive",
    summary: "A vibe-coded web app that detects the user's mood from their face and recommends a matching music playlist — a multi-agent mood-based music recommendation system.",
    image: img("moodmirror-kaggle-writeup.png"),
    images: [img("moodmirror-kaggle-writeup.png"), img("moodmirror-codespace.png")],
    details: ["Multi-agent mood detection — tracks the user's emotion and builds a playlist", "Built with Python and Streamlit, developed in GitHub Codespaces", "Spotify integration via spotipy for music recommendations", "Kaggle Agents Intensive capstone — hackathon writeup submitted Nov 24, 2025"],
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
export const credentials: Credential[] = [
  { title: "AI Essentials 2026", issuer: "Canva Design School", date: "October 23, 2026", category: "Design and Creativity", image: img("canva-ai-essentials.png") },
  { title: "Machine Learning & Artificial Intelligence with Python", issuer: "CESS Nepal · AADHAR 2082, Pulchowk Campus", category: "Workshops and Training", description: "15-day intensive workshop tailored for civil engineering applications, held from December 28, 2025.", image: img("civil-engineering-ml.png") },
  { title: "5-Day AI Agents Intensive Course with Google", issuer: "Kaggle · Google", date: "December 18, 2025", category: "Artificial Intelligence", image: img("google-ai-agents.png") },
  { title: "Startup School: Prompt to Prototype", issuer: "Google for Startups", date: "December 15, 2025", category: "Workshops and Training", image: img("prompt-to-prototype.png") },
  { title: "Artificial Intelligence Micro-Certification", issuer: "Product School", category: "Artificial Intelligence", image: img("product-school-ai.png") },
  { title: "Basic AI Course", issuer: "Technology Channel Pvt. Ltd.", date: "December 2, 2025", category: "Artificial Intelligence", image: img("basic-ai.png") },
  { title: "Git and GitHub Course", issuer: "Technology Channel Pvt. Ltd.", date: "November 22, 2025", category: "Programming and Development", image: img("git-github.png") },
];

export const skills = [
  { group: "Civil Engineering", items: [["Surveying & field documentation", "Project experience"], ["Topographic mapping", "Project experience"], ["Hydraulics & water coursework", "Learning"], ["Engineering calculations & reporting", "Practicing"]] },
  { group: "Digital Tools", items: [["Python and C", "Practicing"], ["Git and GitHub", "Learning"], ["Canva & visual design", "Practicing"], ["AI-assisted workflows", "Practicing"]] },
  { group: "Design & Collaboration", items: [["Technical communication", "Practicing"], ["Concept development", "Project experience"], ["Engineering documentation", "Project experience"], ["Collaborative project work", "Project experience"]] },
] as const;

const guideAssetURL = (asset: { url: string }) => new URL(asset.url, "https://nirdip-cinematic-portfolio.lovable.app").href;
export const guideCoverVariants = {
  [guideAssetURL(guideCover)]: {
    width: 1672,
    height: 940,
    variants: [guide320, guide640, guide960].map((asset, index) => ({ src: guideAssetURL(asset), width: [320, 640, 960][index] ?? 960 })),
  },
};
export const semesterGuide = {
  path: "/ioe-1st-semester-guide" as const,
  title: "IOE 1st Semester Guide",
  ctaLabel: "Browse Subjects & Materials",
  notionURL: "https://giant-salto-8d5.notion.site/IOE-1st-semester-guide-1-42e50b837419802aad86f6cb09110081",
  cover: guideAssetURL(guideCover),
  shareImage: guideAssetURL(guide960),
  subjects: ["Mechanics", "C Programming", "Mathematics", "Civil Engineering Materials", "Chemistry", "Geology", "Basic Electrical"],
  resourceTypes: ["YouTube lectures", "Reference books", "Notes", "Learning materials"],
};
export type Note = { title: string; date?: string; category: string; intro: string; url?: string; internalPath?: typeof semesterGuide.path; cover?: string; access?: string };
export const notes: Note[] = [{
  title: "IOE 1st Semester Guide",
  category: "Study Guide · Notion",
  intro: "IOE first semester guide for civil engineering students, shared on Notion by Nirdip Sijapati.",
  url: semesterGuide.notionURL,
  internalPath: semesterGuide.path,
  cover: guideAssetURL(guideCover),
}];
