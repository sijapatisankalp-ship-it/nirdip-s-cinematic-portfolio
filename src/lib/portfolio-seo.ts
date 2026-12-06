import { LINKS, skills } from "@/data/portfolio";

export const SITE_URL = "https://www.nirdipsijapati.com.np/";
export const SEO_TITLE = "Nirdip Sijapati — Civil Engineering & Technology Portfolio";
export const SEO_DESCRIPTION = "Official portfolio of Nirdip Sijapati, a civil engineering student and technology enthusiast from Nepal. Explore engineering projects, technical skills, certifications, and innovative work connecting civil engineering with modern technology.";
export const SEO_KEYWORDS = [
  "Nirdip Sijapati",
  "Civil Engineering Student Nepal",
  "Civil Engineering Portfolio",
  "Engineering Projects",
  "Technology and Innovation",
  "Personal Portfolio Nepal",
  "IOE Purwanchal Campus",
  "IOE 1st Semester Guide",
  "IOE First Semester Guide",
  "IOE First Sem Civil Engineering",
  "IOE Engineering Notes",
].join(", ");
export const SHARE_IMAGE = `${SITE_URL}images/nirdip-portrait-share.jpg`;

export const portfolioStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Nirdip Sijapati",
      url: SITE_URL,
      description: "Civil engineering undergraduate at IOE, Purwanchal Campus, Dharan, Nepal, exploring engineering computation, digital tools and practical design.",
      image: SHARE_IMAGE,
      sameAs: [LINKS.linkedin, LINKS.github],
      affiliation: { "@type": "CollegeOrUniversity", name: "IOE, Purwanchal Campus" },
      knowsAbout: skills.flatMap((group) => group.items.map(([name]) => name)),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Nirdip Sijapati — Portfolio",
      publisher: { "@id": `${SITE_URL}#person` },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}#webpage`,
      url: SITE_URL,
      name: SEO_TITLE,
      description: SEO_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}#website` },
      about: { "@id": `${SITE_URL}#person` },
      author: { "@id": `${SITE_URL}#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: SHARE_IMAGE, width: 1200, height: 630 },
      inLanguage: "en",
    },
  ],
};