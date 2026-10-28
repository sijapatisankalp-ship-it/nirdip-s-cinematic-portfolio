import { createFileRoute } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, Menu, X } from "lucide-react";
import portrait from "@/assets/portrait.png.asset.json";
import { LINKS, timeline, projects, credentials, skills, notes } from "@/data/portfolio";

const TITLE = "Nirdip Sijapati — Civil Engineering Undergraduate, Nepal";
const DESC =
  "Portfolio of Nirdip Sijapati, civil engineering undergraduate at IOE Purwanchal Campus, Dharan — surveying, design and engineering computation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nirdipsijapati.com.np/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://nirdipsijapati.com.np/" }],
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

function SectionHead({ idx, label, title }: { idx: string; label: string; title: string }) {
  return (
    <div data-reveal className="mb-14 md:mb-20">
      <p className="label !text-sm text-primary md:!text-base">
        {idx} / {label}
      </p>
      <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] md:text-7xl" aria-label={title}>
        {title.split(" ").map((w, i) => (
          <span key={i} className="word" aria-hidden>
            <span style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>{w}&nbsp;</span>
          </span>
        ))}
      </h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [sy, setSy] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (!reduce) setSy(Math.min(y, 900));
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? y / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <div className="bg-background text-foreground">
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary" style={{ transform: `scaleX(${progress})` }} />
      {/* NAV */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-background/70 px-5 py-3 backdrop-blur-md">
          <a href="#top" className="font-serif text-xl">
            Nirdip Sijapati
          </a>
          <ul className="hidden items-center gap-7 text-base text-muted-foreground md:flex">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:text-foreground hover:after:w-full">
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
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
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
          <div style={{ transform: `translateY(${sy * 0.25}px) scale(${1 + sy * 0.0003})`, opacity: Math.max(0, 1 - sy / 700) }}>
            <img
              src={portrait.url}
              alt="Portrait of Nirdip Sijapati"
              className="rise w-[min(78vw,420px)] grayscale contrast-125 transition-[filter] duration-700 hover:grayscale-0 [mask-image:radial-gradient(circle_at_50%_42%,black_45%,transparent_72%)]"
            />
          </div>
          <p className="label -mt-6 text-muted-foreground">A civil engineering undergraduate</p>
          <h1
            className="rise mt-2 whitespace-nowrap text-center font-serif text-[15vw] leading-[0.85] tracking-tight md:text-[10.5rem]"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="inline-block" style={{ transform: `translateX(${-sy * 0.4}px)` }}>
              <Letters text="Nirdip" />
            </span>{" "}
            <em className="inline-block text-primary" style={{ transform: `translateX(${sy * 0.4}px)` }}>
              <Letters text="Sijapati" />
            </em>
          </h1>
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-md text-muted-foreground">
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
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-serif text-3xl italic text-muted-foreground hover:[animation-play-state:paused] md:text-4xl">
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
            <div data-reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground md:text-xl [&>p]:transition-colors [&>p:hover]:text-foreground">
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
              <img src={projects[1]?.image} alt="Survey camp team at ERC Dharan" loading="lazy" className="h-full w-full object-cover grayscale-[40%]" />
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
              <li key={t.title} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
                <p className="label text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} {t.date && `· ${t.date}`}
                </p>
                <h3 className="mt-2 font-serif text-3xl md:text-4xl">{t.title}</h3>
                <p className="mt-2 max-w-xl text-lg text-muted-foreground transition-colors hover:text-foreground">{t.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* WORK */}
        <section id="work" className="scroll-mt-24 border-t border-border py-28">
          <SectionHead idx="04" label="Selected Work" title="Selected Work." />
          <p className="-mt-12 mb-16 max-w-lg text-muted-foreground">
            Engineering practice, design exploration and digital experimentation.
          </p>
          <div className="divide-y divide-border border-y border-border">
            {projects.map((p) => (
              <article key={p.no} data-reveal className="group grid gap-8 py-12 transition-colors hover:bg-card/60 md:grid-cols-[80px_1fr_1fr] md:px-4">
                <span className="font-serif text-4xl italic text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-125">{p.no}</span>
                <div>
                  <p className="label text-muted-foreground">{p.category}</p>
                  <h3 className="mt-3 font-serif text-4xl transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">
                    <Letters text={p.title} />
                  </h3>
                  <p className="mt-4 text-lg text-muted-foreground transition-colors group-hover:text-foreground">{p.summary}</p>
                  {p.details.length > 0 && (
                    <ul className="mt-6 space-y-2 text-base">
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
                  <div className="overflow-hidden rounded-sm border border-border">
                    <img src={p.image} alt={p.title} loading="lazy" className="h-72 w-full object-cover object-top grayscale-[50%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  </div>
                ) : (
                  <div className="flex h-72 items-center justify-center rounded-sm border border-dashed border-border label text-muted-foreground">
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
            <div className="grid gap-px bg-border md:grid-cols-2">
              {credentials.map((c) => (
                <div key={c.title} className="bg-background p-8">
                  <p className="label text-primary">{c.category}</p>
                  <h3 className="mt-3 font-serif text-3xl">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground">
                    {c.issuer}
                    {c.date && ` · ${c.date}`}
                  </p>
                  {c.description && <p className="mt-3 text-sm text-muted-foreground">{c.description}</p>}
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm text-primary hover:underline">
                      View certificate <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SKILLS */}
        <section className="border-t border-border py-28">
          <SectionHead idx="06" label="Skills" title="Tools I explore. Problems I want to solve." />
          <div className="grid gap-12 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="border-b border-border pb-4 font-serif text-3xl italic">{g.group}</h3>
                <ul className="mt-4 divide-y divide-border">
                  {g.items.map(([s, lvl]) => (
                    <li key={s} className="flex items-baseline justify-between gap-4 py-3 text-base transition-all duration-300 hover:translate-x-2 hover:text-primary">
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
            <p className="text-muted-foreground">First entries coming soon — surveying observations, hydraulics and engineering computation.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {notes.map((n) => (
                <article key={n.title}>
                  <p className="label text-muted-foreground">{n.category} · {n.date}</p>
                  <h3 className="mt-2 font-serif text-2xl">{n.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{n.intro}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 border-t border-border px-6 py-32 text-center">
        <p className="label text-primary">08 / Contact</p>
        <h2 className="mx-auto mt-6 max-w-5xl font-serif text-6xl leading-[0.9] md:text-[8rem]">
          Have something <em className="text-primary">worth building?</em>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-muted-foreground">
          I'm interested in connecting with people who value engineering, practical learning, thoughtful design and useful technology.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {LINKS.email && (
            <a href={`mailto:${LINKS.email}`} className="rounded-full bg-foreground px-6 py-3 text-sm text-background">Email</a>
          )}
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary">
            GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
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
