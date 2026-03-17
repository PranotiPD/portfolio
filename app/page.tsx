import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { portfolio } from "./content";
import { Navbar } from "./components/Navbar";
import { ProjectCard } from "./components/ProjectCard";
import { Reveal } from "./components/Reveal";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen bg-black text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80rem_60rem_at_30%_10%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(80rem_60rem_at_80%_0%,rgba(167,139,250,0.16),transparent_55%),radial-gradient(80rem_60rem_at_50%_90%,rgba(34,197,94,0.10),transparent_60%)]"
      />

      <Navbar name={portfolio.name} />

      <main className="relative mx-auto w-full max-w-5xl px-6 pb-24 pt-28 sm:pt-32">
        <section className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="block">{portfolio.name}</span>
              </h1>
            </Reveal>
            <Reveal>
              <p className="mt-4 text-sm font-medium text-white/80">
                {portfolio.role} · {portfolio.location}
              </p>
              {/* <p className="mt-2 text-balance text-2xl font-medium tracking-tight text-white/70 sm:text-3xl">
                {portfolio.tagline}
              </p> */}
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-white/70">
                {portfolio.summary}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  View projects <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {portfolio.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2">
                {portfolio.skills.slice(0, 6).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={0.08} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-semibold text-white">What I care about</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                {portfolio.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {portfolio.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                    className="rounded-full border border-white/10 bg-white/0 px-3 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="mt-20 scroll-mt-28">
          <Reveal>
            <h2 className="text-lg font-semibold tracking-tight">About</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-4 max-w-3xl text-pretty leading-8 text-white/70">
              I focus on backend engineering—designing APIs, working with
              relational databases, and building services that are secure,
              observable, and maintainable. I enjoy improving performance,
              simplifying systems, and partnering with frontend/product to ship
              complete features.
            </p>
          </Reveal>
        </section>

        <section id="experience" className="mt-20 scroll-mt-28">
          <Reveal>
            <h2 className="text-lg font-semibold tracking-tight">Experience</h2>
          </Reveal>
          <div className="mt-6 space-y-4">
            {portfolio.experience.map((item, idx) => (
              <Reveal key={`${item.company}-${item.title}`} delay={0.05 + idx * 0.04}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {item.title} · <span className="text-white/70">{item.company}</span>
                    </p>
                    <p className="text-xs font-medium text-white/50">{item.period}</p>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-white/70">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-20 scroll-mt-28">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-lg font-semibold tracking-tight">Projects</h2>
              <div className="flex items-center gap-3">
                <p className="text-sm text-white/60">
                  A few things I’ve built recently.
                </p>
                <a
                  href={portfolio.socials.find((s) => s.label === "GitHub")?.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/0 px-3 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 sm:inline-flex"
                >
                  All projects <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {portfolio.projects.map((project, idx) => (
              <Reveal key={project.name} delay={0.05 + idx * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-20 scroll-mt-28">
          <Reveal>
            <h2 className="text-lg font-semibold tracking-tight">Contact</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
              <p className="max-w-2xl text-pretty text-base leading-8 text-white/70">
                Want to collaborate, hire me, or just say hi? The fastest way to
                reach me is email.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Email me
                </a>
                <a
                  href="#top"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  Back to top <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} {portfolio.name}. Built with Next.js.
          </p>
        </footer>
      </main>
    </div>
  );
}
