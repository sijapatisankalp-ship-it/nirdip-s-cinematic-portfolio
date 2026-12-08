import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, BookOpen, FileText, Library, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { semesterGuide } from "@/data/portfolio";
import { previewImageProps } from "@/data/image-variants";
import { SITE_URL } from "@/lib/portfolio-seo";

const title = "IOE 1st Semester Guide – Engineering Notes & Study Resources Nepal";
const description = "Explore subject-wise IOE first semester notes and study resources shared by Nirdip Sijapati: seven engineering subjects, YouTube lectures, reference books and learning materials on Notion.";
const pageURL = new URL(semesterGuide.path, SITE_URL).href;
const cover = previewImageProps(semesterGuide.cover, "100vw");
const resourceIcons = [Play, Library, FileText, BookOpen];

export const Route = createFileRoute("/ioe-1st-semester-guide")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageURL },
      { property: "og:image", content: semesterGuide.shareImage },
      { property: "og:image:alt", content: "IOE 1st Semester Guide with engineering books and drafting tools" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: semesterGuide.shareImage },
    ],
    links: [
      { rel: "canonical", href: pageURL },
      { rel: "preload", as: "image", href: cover.src, imageSrcSet: cover.srcSet, imageSizes: "100vw", fetchPriority: "high" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "@id": `${pageURL}#resource`,
      url: pageURL,
      name: semesterGuide.title,
      description,
      image: semesterGuide.shareImage,
      inLanguage: "en",
      learningResourceType: "Study guide",
      educationalLevel: "Undergraduate first semester",
      about: semesterGuide.subjects.map((name) => ({ "@type": "Thing", name })),
      isBasedOn: semesterGuide.notionURL,
      author: { "@type": "Person", name: "Nirdip Sijapati", url: SITE_URL },
    }) }],
  }),
  component: SemesterGuidePage,
});

function SemesterGuidePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav aria-label="Guide navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Button asChild variant="ghost" className="h-auto p-0 font-serif text-xl hover:bg-transparent">
            <Link to="/">Nirdip Sijapati<span className="sr-only"> — portfolio homepage</span></Link>
          </Button>
          <Button asChild variant="ghost" className="px-2 text-muted-foreground hover:bg-transparent hover:text-foreground">
            <Link to="/"><ArrowLeft aria-hidden="true" /> Portfolio</Link>
          </Button>
        </nav>
      </header>
      <main>
        <section aria-labelledby="guide-title" className="relative isolate overflow-hidden border-b border-border">
          <img {...cover} alt="IOE 1st Semester Guide preview with engineering textbooks, a notebook, compass and drafting tools" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/80" />
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="label text-about-accent">Study resources / TU · IOE / Nepal</p>
            <h1 id="guide-title" className="rise mt-6 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl md:text-7xl">IOE 1st Semester <span className="italic text-about-accent">Guide</span></h1>
            <p className="portfolio-copy mt-6 max-w-2xl text-foreground">A collection of subject-wise study resources for IOE first-semester engineering students, shared by Nirdip Sijapati.</p>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg" className="guide-cta h-auto min-h-12 rounded-full bg-about-accent px-6 py-3.5 text-base font-medium tracking-tight text-background hover:bg-about-accent/90 sm:px-8">
                <a href={semesterGuide.notionURL} target="_blank" rel="noopener noreferrer">{semesterGuide.ctaLabel} <ArrowUpRight aria-hidden="true" className="guide-cta-arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </Button>
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">Seven subjects · Resources on Notion</p>
          </div>
        </section>

        <section aria-labelledby="subjects-title" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="section-name"><span className="label shrink-0 whitespace-nowrap text-about-accent">01 /</span><h2 id="subjects-title">First-semester subjects</h2></div>
          <p className="portfolio-copy mb-10 max-w-2xl text-muted-foreground">Explore IOE first semester study materials across these seven subjects in the complete Notion guide.</p>
          <ol className="grid gap-x-12 sm:grid-cols-2">
            {semesterGuide.subjects.map((subject, index) => (
              <li key={subject} className="group flex items-baseline gap-5 border-t border-border py-6 transition-colors hover:border-about-accent motion-reduce:transition-none">
                <span className="label shrink-0 text-about-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="min-w-0 break-words font-serif text-3xl transition-transform group-hover:translate-x-1 motion-reduce:transform-none">{subject}</h3>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="resources-title" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="section-name"><span className="label shrink-0 whitespace-nowrap text-about-accent">02 /</span><h2 id="resources-title">Resources for your studies</h2></div>
            <p className="portfolio-copy max-w-2xl text-muted-foreground">The guide brings together engineering notes and study resources for TU IOE students in Nepal. The original Notion page is the source for all materials and links.</p>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {semesterGuide.resourceTypes.map((resource, index) => {
                const Icon = resourceIcons[index] ?? BookOpen;
                return <li key={resource} className="border-t border-border pt-6"><Icon aria-hidden="true" className="mb-5 size-6 text-about-accent" /><h3 className="font-serif text-3xl">{resource}</h3></li>;
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="explore-title" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-16">
          <div><h2 id="explore-title" className="font-serif text-4xl">Continue to the complete guide.</h2><p className="portfolio-copy mt-3 text-muted-foreground">Subject-wise resources, in one place on Notion.</p></div>
          <Button asChild size="lg" className="guide-cta h-auto min-h-12 rounded-full bg-about-accent px-6 py-3.5 text-base font-medium tracking-tight text-background hover:bg-about-accent/90 sm:px-8">
            <a href={semesterGuide.notionURL} target="_blank" rel="noopener noreferrer">{semesterGuide.ctaLabel} <ArrowUpRight aria-hidden="true" className="guide-cta-arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
          </Button>
        </section>
      </main>
      <footer className="border-t border-border"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6"><span className="text-sm text-muted-foreground">Nirdip Sijapati · Engineering & learning</span><Button asChild variant="link" className="px-0 text-foreground"><Link to="/"><ArrowLeft aria-hidden="true" /> Back to portfolio</Link></Button></div></footer>
    </div>
  );
}