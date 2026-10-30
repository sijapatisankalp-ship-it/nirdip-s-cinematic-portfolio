// Edit this file to update the portfolio. Only add verified facts.
import hackathon from "@/assets/hackathon.png.asset.json";
import surveyCamp from "@/assets/survey-camp.png.asset.json";
import basicAi from "@/assets/basic-ai.png.asset.json";
import gitGithub from "@/assets/git-github.png.asset.json";
import productAi from "@/assets/product-school-ai.png.asset.json";
import promptPrototype from "@/assets/prompt-to-prototype.png.asset.json";
import googleAgents from "@/assets/google-ai-agents.png.asset.json";
import civilMl from "@/assets/civil-engineering-ml.png.asset.json";
import canvaAi from "@/assets/canva-ai-essentials.png.asset.json";
import shardukholaBridge from "@/assets/shardukhola-bridge-survey.png.asset.json";
import canvaWorkspace from "@/assets/canva-creative-workspace-portfolio.png.asset.json";
import canvaDashboard from "@/assets/canva-dashboard.png.asset.json";
import gestureControl from "@/assets/gesture-control-motion.png.asset.json";
import abramsLaw from "@/assets/abrams-law-plot.png.asset.json";
import pythonNationality from "@/assets/python-nationality-program.png.asset.json";
import moodmirrorWriteup from "@/assets/moodmirror-kaggle-writeup.png.asset.json";
import moodmirrorCodespace from "@/assets/moodmirror-codespace.png.asset.json";

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/nirdip-sijapati-043a15391/",
  github: "https://github.com/sijapatisankalp-ship-it",
  email: "", // add your email, e.g. "hello@nirdipsijapati.com.np"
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
  details: string[];
};
export const projects: Project[] = [
  {
    no: "01",
    title: "Shardukhola Bridge Survey",
    category: "Surveying / Fieldwork",
    status: "Completed — documentation being added",
    summary: "A detailed bridge survey at Shardukhola, Dharan, carried out by Group E using a total station.",
    image: shardukholaBridge.url,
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
    status: "Working examples added",
    summary: "Real programs and data work — a gesture-control computer vision app, concrete strength data analysis and Python programs.",
    image: gestureControl.url,
    images: [gestureControl.url, abramsLaw.url, pythonNationality.url],
    details: ["Gesture control app — head-tracking computer vision (Action: NEUTRAL / UP / DOWN / LEFT / RIGHT)", "Abrams' Law — water-cement ratio vs compressive strength data plot", "Python programs — input validation, greeting logic and conditionals"],
  },
  {
    no: "05",
    title: "Visual Design & Digital Creativity",
    category: "Visual Communication",
    status: "Curating",
    summary: "Selected original work in Canva — reels, memes and educational designs — plus engineering diagrams and content.",
    image: canvaWorkspace.url,
    images: [canvaWorkspace.url, canvaDashboard.url],
    details: ["Canva", "Canva dashboard — reels and designs in progress", "Technical diagrams", "Educational content"],
  },
  {
    no: "06",
    title: "MoodMirror",
    category: "AI Agents / Web App",
    status: "Capstone submitted — Kaggle Agents Intensive",
    summary: "A vibe-coded web app that detects the user's mood from their face and recommends a matching music playlist — a multi-agent mood-based music recommendation system.",
    image: moodmirrorWriteup.url,
    images: [moodmirrorWriteup.url, moodmirrorCodespace.url],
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
  { title: "AI Essentials 2026", issuer: "Canva Design School", date: "October 23, 2026", category: "Design and Creativity", image: canvaAi.url },
  { title: "Machine Learning & Artificial Intelligence with Python", issuer: "CESS Nepal · AADHAR 2082, Pulchowk Campus", category: "Workshops and Training", description: "15-day intensive workshop tailored for civil engineering applications, held from December 28, 2025.", image: civilMl.url },
  { title: "5-Day AI Agents Intensive Course with Google", issuer: "Kaggle · Google", date: "December 18, 2025", category: "Artificial Intelligence", image: googleAgents.url },
  { title: "Startup School: Prompt to Prototype", issuer: "Google for Startups", date: "December 15, 2025", category: "Workshops and Training", image: promptPrototype.url },
  { title: "Artificial Intelligence Micro-Certification", issuer: "Product School", category: "Artificial Intelligence", image: productAi.url },
  { title: "Basic AI Course", issuer: "Technology Channel Pvt. Ltd.", date: "December 2, 2025", category: "Artificial Intelligence", image: basicAi.url },
  { title: "Git and GitHub Course", issuer: "Technology Channel Pvt. Ltd.", date: "November 22, 2025", category: "Programming and Development", image: gitGithub.url },
];

export const skills = [
  { group: "Civil Engineering", items: [["Surveying & field documentation", "Project experience"], ["Topographic mapping", "Project experience"], ["Hydraulics & water coursework", "Learning"], ["Engineering calculations & reporting", "Practicing"]] },
  { group: "Digital Tools", items: [["Python and C", "Practicing"], ["Git and GitHub", "Learning"], ["Canva & visual design", "Practicing"], ["AI-assisted workflows", "Practicing"]] },
  { group: "Design & Collaboration", items: [["Technical communication", "Practicing"], ["Concept development", "Project experience"], ["Engineering documentation", "Project experience"], ["Collaborative project work", "Project experience"]] },
] as const;

export type Note = { title: string; date: string; category: string; intro: string };
export const notes: Note[] = [];
