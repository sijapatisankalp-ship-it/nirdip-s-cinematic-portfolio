import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, Menu, X, Maximize2, ChevronLeft, ChevronRight, Images, FileText, Send, Linkedin, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Credential, Project, Note } from "@/data/portfolio";
import { LINKS, timeline, projects, credentials, skills, notes } from "@/data/portfolio";
import { originalImageProps, previewImageProps } from "@/data/image-variants";
import { SITE_URL, SEO_TITLE, SEO_DESCRIPTION, SEO_KEYWORDS, SHARE_IMAGE, portfolioStructuredData } from "@/lib/portfolio-seo";

const PORTRAIT_SRC = "/images/portrait.png";
const PORTRAIT_SIZES = "(max-width: 540px) 78vw, 420px";
const portraitPreview = previewImageProps(PORTRAIT_SRC, PORTRAIT_SIZES);

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { name: "keywords", content: SEO_KEYWORDS },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: SEO_TITLE },
      { property: "og:description", content: SEO_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Portrait of Nirdip Sijapati" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO_TITLE },
      { name: "twitter:description", content: SEO_DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE },
      { name: "twitter:image:alt", content: "Portrait of Nirdip Sijapati" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preload", as: "image", href: portraitPreview.src, imageSrcSet: portraitPreview.srcSet, imageSizes: PORTRAIT_SIZES, fetchPriority: "high" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(portfolioStructuredData) }],
  }),
  component: Index,
});

const NAV = [
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Work", "#work"],
  ["Credentials", "#credentials"],
  ["Contact", "#contact"],
];

function Letters({ text }: { text: string }) {
  return (
    <span className="hover-letters" aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden style={{ transitionDelay: `${i * 18}ms` }}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </span>
  );
}

function NoteImageLink({ note, children, ...props }: { note: Note; children: React.ReactNode; className?: string }) {
  if (note.internalPath) return <Link to={note.internalPath} {...props} aria-label={`Open ${note.title}`}>{children}</Link>;
  return <a href={note.url} target="_blank" rel="noopener noreferrer" {...props} aria-label={`Open ${note.title} in Notion (opens in a new tab)`}>{children}</a>;
}

function SectionHead({ idx, label, title }: { idx: string; label: string; title: string }) {
  const [pop, setPop] = useState(0);
  return (
    <div data-reveal className="section-heading">
      <div className="section-name">
        <span className="label text-primary">{idx} /</span>
        <h2>
          <Button key={pop} variant="ghost" className="section-title-button" aria-label={`${label} — replay effect`} onClick={() => setPop((value) => value + 1)}>
            <Letters text={label} />
          </Button>
        </h2>
      </div>
      <p className="section-statement" aria-label={title}>
        {title.split(" ").map((w, i) => (
          <span key={i} className="word" aria-hidden>
            <span style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>{w}&nbsp;</span>
          </span>
        ))}
      </p>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#top");
  const [selectedCertificate, setSelectedCertificate] = useState<Credential | null>(null);
  const [selectedProject, setSelectedProject] = useState<{ project: Project; index: number } | null>(null);
  const gallery = selectedProject ? (selectedProject.project.images ?? (selectedProject.project.image ? [selectedProject.project.image] : [])) : [];
  const galleryImage = gallery[selectedProject?.index ?? 0];
  const stepGallery = (dir: 1 | -1) => {
    setSelectedProject((cur) => (cur && gallery.length > 1 ? { ...cur, index: (cur.index + dir + gallery.length) % gallery.length } : cur));
  };
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const direction = e.key === "ArrowRight" ? 1 : -1;
      setSelectedProject((cur) => cur && gallery.length > 1 ? { ...cur, index: (cur.index + direction + gallery.length) % gallery.length } : cur);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject?.project, gallery.length]);
  const progressRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLSpanElement>(null);
  const lastNameRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    let raf = 0;
    let maxScroll = 0;
    let previousHeroOffset = -1;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const sy = reduce ? 0 : Math.min(y, 900);
        if (sy !== previousHeroOffset) {
          previousHeroOffset = sy;
          if (portraitRef.current) {
            portraitRef.current.style.transform = `translateY(${sy * 0.25}px) scale(${1 + sy * 0.0003})`;
            portraitRef.current.style.opacity = String(Math.max(0, 1 - sy / 700));
          }
          if (firstNameRef.current) firstNameRef.current.style.transform = `translateX(${-sy * 0.4}px)`;
          if (lastNameRef.current) lastNameRef.current.style.transform = `translateX(${sy * 0.4}px)`;
        }
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0})`;
      });
    };
    // Read geometry only when the page changes size, before frame style writes.
    const updateScrollRange = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };
    const sizeObserver = new ResizeObserver(updateScrollRange);
    sizeObserver.observe(document.body);
    updateScrollRange();
    window.addEventListener("resize", updateScrollRange, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          if (!e.target.classList.contains("section-heading")) io.unobserve(e.target);
        } else if (e.target.classList.contains("section-heading")) {
          e.target.classList.remove("in");
        }
      }),
      // Tall project entries can exceed a phone viewport; reveal on entry there.
      touch ? { threshold: 0, rootMargin: "0px 0px -40px 0px" } : { threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    const touchObserver = touch && !reduce ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("touch-in", entry.isIntersecting));
    }, { threshold: 0.25, rootMargin: "0px 0px -40px 0px" }) : null;
    document.querySelectorAll(".result-badge, .project-number, .work-frame, #credentials article > button, .section-heading").forEach((el) => touchObserver?.observe(el));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
      });
    }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
    document.querySelectorAll("section[id]").forEach((section) => sectionObserver.observe(section));
    return () => {
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      window.removeEventListener("resize", updateScrollRange);
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      touchObserver?.disconnect();
    };
  }, []);
  return (
    <div className="bg-background text-foreground">
      <div ref={progressRef} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
      {/* NAV */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-background/70 px-5 py-3 backdrop-blur-md">
          <a href="#top" className="font-serif text-xl">
            Nirdip Sijapati
          </a>
          <ul className="hidden portfolio-nav items-center gap-5 text-lg text-muted-foreground md:flex">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} aria-current={activeSection === h ? "location" : undefined} className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:text-foreground hover:after:w-full">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary md:inline-flex"
          >
            Let's talk <ArrowUpRight className="h-4 w-4" />
          </a>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </nav>
        {open && (
          <ul className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-background/95 p-5 md:hidden">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="block py-2 font-serif text-2xl">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-screen flex-col overflow-hidden pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_60%)]" />
        <div className="relative mx-auto flex w-full max-w-6xl justify-between px-6 label text-muted-foreground">
          <span>
            <span className="text-primary">●</span> Engineer. Learner. Builder.
          </span>
          <span className="hidden sm:inline">Based in Nepal</span>
        </div>
        <div className="relative mx-auto mt-6 hidden w-full max-w-6xl px-6 md:block">
          <div className="absolute left-6 top-16 space-y-6 label text-muted-foreground">
            <p className="text-primary">01 / Presence</p>
            <p className="text-lg text-primary">+</p>
            <p className="leading-6">
              Engineering
              <br />
              Technology
              <br />
              Design
            </p>
          </div>
        </div>

        <div className="relative mx-auto flex flex-1 flex-col items-center justify-end px-6">
          <div ref={portraitRef}>
            <img
              {...portraitPreview}
              fetchPriority="high"
              loading="eager"
              alt="Portrait of Nirdip Sijapati"
              className="rise w-[min(78vw,420px)] grayscale contrast-125 transition-[filter] duration-700 hover:grayscale-0 [mask-image:radial-gradient(circle_at_50%_42%,black_45%,transparent_72%)]"
            />
          </div>
          <p className="label -mt-6 text-muted-foreground">A civil engineering undergraduate</p>
          <h1
            className="rise mt-2 whitespace-nowrap text-center font-serif text-6xl leading-[0.95] sm:text-8xl md:text-[8rem] lg:text-[10.5rem]"
            style={{ animationDelay: "0.2s" }}
          >
            <span ref={firstNameRef} className="inline-block">
              <Letters text="Nirdip" />
            </span>{" "}
            <em ref={lastNameRef} className="inline-block text-primary">
              <Letters text="Sijapati" />
            </em>
          </h1>
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="portfolio-copy interactive-copy max-w-lg text-muted-foreground">
            I explore the intersection of civil engineering, computational thinking and practical design — documenting
            what I learn and building what I can.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#journey" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-opacity hover:opacity-85">
              Explore my journey <ArrowDown className="h-4 w-4" />
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-primary hover:text-primary">
              View selected work <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-6xl justify-between border-t border-border px-6 py-4 label text-muted-foreground">
          <span>Engineering × Technology</span>
          <span className="animate-bounce">↓ Scroll</span>
          <span>Building in public</span>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border py-6" aria-hidden>
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-serif text-2xl italic text-muted-foreground hover:[animation-play-state:paused] md:text-3xl">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12">
              {["Surveying", "Design", "Computation", "Fieldwork", "Hydraulics", "Building in public"].map((w) => (
                <span key={w} className="flex items-center gap-12">
                  <span className="cursor-default transition-all duration-300 hover:scale-110 hover:text-primary">{w}</span> <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6">
        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="02" label="About" title="An engineer in progress. A builder by curiosity." />
          <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
            <div data-reveal className="portfolio-copy space-y-6 text-muted-foreground [&>p]:transition-all [&>p:hover]:translate-x-1 [&>p:hover]:text-foreground">
              <p>
                I'm <span className="text-foreground">Nirdip Sijapati</span>, a civil engineering undergraduate at IOE,
                Purwanchal Campus, Dharan, Nepal. My interests span civil engineering fundamentals, surveying, engineering
                computation, digital tools and practical design.
              </p>
              <p>
                I enjoy learning through coursework, field activities, collaborative projects and independent
                experimentation. I'm particularly interested in how engineering principles and emerging technologies can
                work together to solve practical problems.
              </p>
              <p>
                This portfolio documents my academic journey, project work, technical interests and continuing
                development — a growing record of what I have explored, built and hope to learn next.
              </p>
            </div>
            <figure className="overflow-hidden rounded-sm border border-border">
              <img {...previewImageProps(projects[1]?.image, "(min-width: 768px) 460px, calc(100vw - 48px)")} alt="Survey camp team at ERC Dharan" loading="lazy" className="h-full w-full object-cover grayscale-[40%]" />
            </figure>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-y border-border md:grid-cols-4">
            {[
              ["Discipline", "Civil Engineering"],
              ["Institution", "IOE, Purwanchal Campus"],
              ["Location", "Dharan, Nepal"],
              ["Expected graduation", "2028"],
            ].map(([k, v]) => (
              <div key={k} className="border-border p-5 [&:not(:last-child)]:md:border-r">
                <dt className="label text-muted-foreground">{k}</dt>
                <dd className="mt-2 font-serif text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="03" label="Journey" title="Learning. Applying. Improving." />
          <ol className="relative ml-3 border-l border-border">
            {timeline.map((t, i) => (
              <li key={t.title} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="journey-item relative pb-12 pl-10 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
                <p className="label text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} {t.date && `· ${t.date}`}
                </p>
                <h3 className="mt-2 font-serif text-3xl md:text-4xl">{t.title}</h3>
                <p className="portfolio-copy interactive-copy mt-3 max-w-2xl text-muted-foreground">{t.detail}</p>
                {t.results && (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {t.results.map((r, j) => (
                      <li key={r.sem} className="result-badge" data-pending={!r.result.startsWith("GPA")} style={{ "--d": `${j * 90}ms` } as React.CSSProperties}>
                        <span className="label text-primary">{r.sem}</span>
                        <span className="text-base">{r.result}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* WORK */}
        <section id="work" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="04" label="Work" title="Engineering, design & digital exploration." />
          <p className="portfolio-copy interactive-copy -mt-6 mb-12 max-w-2xl text-muted-foreground">
            Engineering practice, design exploration and digital experimentation.
          </p>
          <div className="divide-y divide-border border-y border-border">
            {projects.map((p) => (
              <article key={p.no} data-reveal className="group grid gap-8 py-12 transition-colors hover:bg-card/60 md:grid-cols-[80px_1fr_1fr] md:px-4">
                <span className="project-number font-serif text-4xl italic text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-125">{p.no}</span>
                <div>
                  <p className="label text-muted-foreground">{p.category}</p>
                  <h3 className="mt-3 break-words font-serif text-3xl transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                    <Letters text={p.title} />
                  </h3>
                  <p className="portfolio-copy mt-4 text-muted-foreground transition-colors group-hover:text-foreground">{p.summary}</p>
                  {p.details.length > 0 && (
                    <ul className="mt-6 space-y-2 text-lg leading-relaxed">
                      {p.details.map((d) => (
                        <li key={d} className="flex gap-3 transition-transform duration-300 hover:translate-x-2">
                          <span className="text-primary">—</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-6 inline-block rounded-full border border-border px-3 py-1 label text-primary">{p.status}</p>
                </div>
                {p.image ? (
                  <div className="flex flex-col gap-3 self-center">
                    <Button variant="ghost" onClick={() => setSelectedProject({ project: p, index: 0 })} aria-label={`Open ${p.title} image`} className="work-frame group/frame relative mx-auto h-auto w-fit max-w-full overflow-hidden rounded-sm border border-border bg-card p-3 transition duration-500 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_20px_50px_-20px_var(--section-accent,var(--primary))]">
                      <img {...previewImageProps(p.image, "(min-width: 768px) 450px, calc(100vw - 74px)")} alt={p.title} loading="lazy" className="mx-auto h-auto max-h-[20rem] max-w-full object-contain grayscale-[50%] transition duration-700 group-hover/frame:scale-[1.04] group-hover/frame:grayscale-0" />
                      <span className="pointer-events-none absolute inset-3 rounded-sm border border-primary/0 transition duration-500 group-hover/frame:border-primary/40" />
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-2.5 py-1 label text-muted-foreground opacity-0 transition duration-300 group-hover/frame:opacity-100">
                        <Maximize2 className="h-3 w-3" /> View full size
                      </span>
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 label text-primary">
                        <Images className="h-3 w-3" /> {(p.images?.length ?? 1)} {p.images && p.images.length > 1 ? "photos" : "photo"}
                      </span>
                    </Button>
                    {p.images && p.images.length > 1 && (
                      <div className="grid grid-cols-3 gap-3">
                        {p.images.map((img, i) => (
                          <Button key={img} variant="ghost" onClick={() => setSelectedProject({ project: p, index: i })} aria-label={`Open ${p.title} image ${i + 1}`} className="group/thumb relative h-auto overflow-hidden rounded-sm border border-border bg-card p-1.5 transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-secondary hover:shadow-[0_12px_30px_-14px_var(--section-accent,var(--primary))]">
                            <img {...previewImageProps(img, "(min-width: 768px) 140px, 30vw")} alt={`${p.title} — image ${i + 1}`} loading="lazy" className="h-20 w-full object-cover grayscale-[60%] transition duration-500 group-hover/thumb:scale-110 group-hover/thumb:grayscale-0" />
                            <span className="absolute bottom-2 right-2 rounded-sm bg-background/85 px-1.5 py-0.5 label text-[0.6rem] text-muted-foreground opacity-0 transition duration-300 group-hover/thumb:opacity-100">{String(i + 1).padStart(2, "0")}</span>
                          </Button>
                        ))}
                      </div>
                    )}
                    {p.documents?.map((document) => (
                      <Button key={document.url} asChild variant="ghost" className="group/presentation mt-5 block h-auto w-full overflow-hidden rounded-sm border border-border bg-card p-0 text-left whitespace-normal transition duration-300 hover:-translate-y-1 hover:border-primary focus-visible:border-primary motion-reduce:transform-none">
                        <a href={document.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${document.title} (PDF, opens in a new tab)`}>
                          {document.cover && <img {...previewImageProps(document.cover, "(min-width: 768px) 450px, calc(100vw - 48px)")} alt="Survey Camp Presentation — cover" loading="lazy" className="aspect-[1672/941] w-full object-contain transition-transform duration-500 group-hover/presentation:scale-[1.02] motion-reduce:transform-none" />}
                          <span className="flex items-center justify-between gap-4 border-t border-border px-4 py-4">
                            <span className="min-w-0">
                              <span className="label block text-primary">Presentation highlight</span>
                              <span className="mt-2 block font-serif text-2xl text-foreground">{document.title}</span>
                              <span className="mt-2 block text-sm text-muted-foreground">{document.format}</span>
                              <span className="mt-3 flex items-center gap-2 text-base text-primary"><FileText className="size-4" aria-hidden="true" /> View presentation</span>
                            </span>
                            <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-primary transition-transform group-hover/presentation:-translate-y-1 group-hover/presentation:translate-x-1 motion-reduce:transform-none" />
                          </span>
                        </a>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[18rem] items-center justify-center self-center rounded-sm border border-dashed border-border label text-muted-foreground">
                    Images coming soon
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section id="credentials" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="05" label="Credentials" title="Learning beyond the syllabus." />
          {credentials.length === 0 ? (
            <div className="rounded-sm border border-dashed border-border p-10">
              <p className="font-serif text-3xl">Certificates are being verified.</p>
              <p className="mt-3 max-w-lg text-muted-foreground">
                Verified certificates will appear here with issuer, date and a link to the credential.
              </p>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-primary hover:underline">
                See certifications on LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
              {credentials.map((c) => (
                <article key={c.title} data-reveal className="group min-w-0 border-b border-border pb-8">
                  {c.image && (
                    <Button variant="ghost" onClick={() => setSelectedCertificate(c)} aria-label={`Open ${c.title} certificate`} className="relative mb-6 h-auto w-full overflow-hidden rounded-sm border border-border bg-card p-3 hover:bg-secondary">
                      <img {...previewImageProps(c.image, "(min-width: 768px) 530px, calc(100vw - 74px)")} alt={`${c.title} certificate awarded to Nirdip Sijapati`} loading="lazy" className="certificate-preview transition-transform duration-500 group-hover:scale-[1.02]" />
                      <span className="absolute bottom-4 right-4 bg-background p-2 text-primary"><Maximize2 /></span>
                    </Button>
                  )}
                  <p className="label text-primary">{c.category}</p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">{c.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{c.issuer}{c.date && ` · ${c.date}`}</p>
                  {c.description && <p className="interactive-copy mt-3 text-lg leading-relaxed text-muted-foreground">{c.description}</p>}
                  {c.url && <Button asChild variant="link" className="mt-4 px-0"><a href={c.url} target="_blank" rel="noreferrer">View credential <ArrowUpRight /></a></Button>}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SKILLS */}
        <section id="notes" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="06" label="Skills" title="Tools I explore. Problems I want to solve." />
          <div className="grid gap-12 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="border-b border-border pb-4 font-serif text-3xl italic">{g.group}</h3>
                <ul className="mt-4 divide-y divide-border">
                  {g.items.map(([s, lvl]) => (
                    <li key={s} className="flex flex-wrap items-baseline justify-between gap-2 py-4 text-lg transition-all duration-300 hover:translate-x-2 hover:text-primary">
                      <span>{s}</span>
                      <span className="label shrink-0 text-muted-foreground">{lvl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* NOTES */}
        <section className="border-t border-border py-28">
          <SectionHead idx="07" label="Field Notes" title="Notes from the process." />
          {notes.length === 0 ? (
            <p className="portfolio-copy interactive-copy text-muted-foreground">First entries coming soon — surveying observations, hydraulics and engineering computation.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {notes.map((n) => (
                <article key={n.title} data-reveal className="min-w-0 md:col-span-2">
                  {n.url && n.cover ? (
                    <Button asChild variant="ghost" className="group/guide block h-auto w-full overflow-hidden rounded-sm border border-border bg-card p-0 text-left whitespace-normal transition duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:transform-none">
                      <NoteImageLink note={n}>
                        <img {...previewImageProps(n.cover, "(min-width: 768px) 760px, calc(100vw - 48px)")} alt="IOE 1st Semester Guide cover with engineering books and drafting tools" loading="lazy" className="aspect-video w-full object-contain transition-transform duration-500 group-hover/guide:scale-[1.02] motion-reduce:transform-none" />
                        <span className="flex items-center justify-between gap-4 border-t border-border p-5 md:p-6">
                          <span className="min-w-0">
                            <span className="label block text-primary">{n.category}{n.date && ` · ${n.date}`}</span>
                            <span className="mt-3 block break-words font-serif text-3xl md:text-4xl">{n.title}</span>
                            <span className="portfolio-copy mt-3 block text-muted-foreground">{n.intro}</span>
                            <span className="mt-5 flex items-center gap-2 text-base text-primary"><FileText className="size-4 shrink-0" aria-hidden="true" /> {n.internalPath ? "Explore guide" : "Open guide in Notion"}</span>
                            {n.access && <span className="mt-2 block text-sm text-muted-foreground">{n.access}</span>}
                          </span>
                          <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-primary transition-transform group-hover/guide:-translate-y-1 group-hover/guide:translate-x-1 motion-reduce:transform-none" />
                        </span>
                      </NoteImageLink>
                    </Button>
                  ) : (
                    <>
                      <p className="label text-muted-foreground">{n.category}{n.date && ` · ${n.date}`}</p>
                      <h3 className="mt-2 font-serif text-2xl">{n.title}</h3>
                      <p className="portfolio-copy mt-2 text-muted-foreground">{n.intro}</p>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 border-t border-border px-6 py-32 text-center">
        <SectionHead idx="08" label="Contact" title="Have something worth building?" />
        <div className="contact-card mx-auto max-w-5xl rounded-2xl border px-6 py-12 sm:px-12 sm:py-16">
          <h3 className="mb-6 font-serif text-4xl sm:text-5xl">Have a Question?</h3>
          <p className="portfolio-copy mx-auto max-w-2xl text-muted-foreground">
            I'd love to hear from you. Click below to send me a message through Google Forms.
          </p>
          <a href={LINKS.contactForm} target="_blank" rel="noopener noreferrer" className="contact-send mt-8 inline-flex items-center justify-center gap-3 rounded-2xl px-8 py-5 text-lg font-semibold">
            <Send className="h-5 w-5" aria-hidden="true" /> Send Message
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-3 text-sm text-muted-foreground">Opens Google Forms in a new tab</p>
          <div className="mt-10 border-t border-border pt-8">
            <p className="label text-muted-foreground">Find me on</p>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="contact-social inline-flex h-14 w-14 items-center justify-center rounded-xl border">
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="contact-social inline-flex h-14 w-14 items-center justify-center rounded-xl border">
                <Github className="h-6 w-6" aria-hidden="true" />
              </a>
              {LINKS.email && (
                <a href={`mailto:${LINKS.email}`} aria-label="Email" title="Email" className="contact-social inline-flex h-14 w-14 items-center justify-center rounded-xl border">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      <Dialog open={selectedCertificate !== null} onOpenChange={(isOpen) => { if (!isOpen) setSelectedCertificate(null); }}>
        <DialogContent className="z-[70] max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm p-4 sm:p-6">
          <DialogTitle className="pr-8 text-xl leading-snug">{selectedCertificate?.title}</DialogTitle>
          <DialogDescription>{selectedCertificate?.issuer}{selectedCertificate?.date && ` · ${selectedCertificate.date}`}</DialogDescription>
          {selectedCertificate?.image && <img {...originalImageProps(selectedCertificate.image)} alt={`${selectedCertificate.title} full certificate`} className="max-h-[70dvh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
      <Dialog open={selectedProject !== null} onOpenChange={(isOpen) => { if (!isOpen) setSelectedProject(null); }}>
        <DialogContent className="z-[70] max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-sm p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4 pr-8">
            <div>
              <DialogTitle className="text-xl leading-snug">{selectedProject?.project.title}</DialogTitle>
              <DialogDescription>{selectedProject?.project.category}{selectedProject?.project.status && ` · ${selectedProject.project.status}`}</DialogDescription>
            </div>
            {gallery.length > 1 && (
              <span className="shrink-0 rounded-full border border-border px-3 py-1 label text-muted-foreground">
                {(selectedProject?.index ?? 0) + 1} / {gallery.length}
              </span>
            )}
          </div>
          <div className="relative">
            {galleryImage && <img key={galleryImage} {...originalImageProps(galleryImage)} alt={`${selectedProject?.project.title} full image`} className="rise max-h-[62dvh] w-full object-contain" />}
            {gallery.length > 1 && (
              <>
                <Button variant="outline" size="icon" onClick={() => stepGallery(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 transition hover:scale-110 hover:border-primary hover:text-primary">
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => stepGallery(1)} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 transition hover:scale-110 hover:border-primary hover:text-primary">
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex justify-center gap-2">
              {gallery.map((img, i) => (
                <button key={img} onClick={() => setSelectedProject((cur) => (cur ? { ...cur, index: i } : cur))} aria-label={`Show image ${i + 1}`} className={`overflow-hidden rounded-sm border p-0.5 transition duration-300 hover:-translate-y-0.5 ${i === selectedProject?.index ? "border-primary" : "border-border opacity-60 hover:opacity-100"}`}>
                  <img {...previewImageProps(img, "64px")} alt="" loading="lazy" className="h-12 w-16 object-cover" />
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 label text-muted-foreground">
          <span className="font-serif text-lg normal-case tracking-normal text-foreground">Nirdip Sijapati</span>
          <span>Civil Engineering Undergraduate · Nepal</span>
          <span>© {new Date().getFullYear()} Nirdip Sijapati</span>
        </div>
      </footer>
    </div>
  );
}
