import type { Metadata } from "next";
import type { Education, Project } from "../content";
import { portfolio } from "../content";

export const metadata: Metadata = {
  title: `${portfolio.name} · Resume`,
  description: `Resume of ${portfolio.name}`,
};

export default function ResumePage() {
  const projects = portfolio.projects as readonly Project[];
  const education = portfolio.education as readonly Education[];

  return (
    <main className="mx-auto w-full max-w-3xl bg-white px-6 py-10 text-zinc-900 print:max-w-none print:px-0 print:py-0">
      <header className="border-b border-zinc-200 pb-5">
        <h1 className="text-3xl font-semibold tracking-tight">
          {portfolio.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-zinc-700">
          {portfolio.role} {portfolio.location}
        </p>
        {/* <p className="mt-0.5 text-sm text-zinc-600"></p> */}
        <p className="mt-0.5 text-sm text-zinc-600">{portfolio.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a className="underline underline-offset-4" href={`mailto:${portfolio.email}`}>
            {portfolio.email}
          </a>
          {portfolio.socials
            .filter((s) => s.label !== "Resume")
            .map((s) => (
              <a
                key={s.href}
                className="underline underline-offset-4"
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {s.label}
              </a>
            ))}
        </div>
      </header>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
          Summary
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-700">
          {portfolio.summary}
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
          Skills
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {portfolio.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
          Experience
        </h2>
        <div className="mt-3 space-y-5">
          {portfolio.experience.map((item) => (
            <article key={`${item.company}-${item.title}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-zinc-900">
                  {item.title} · <span className="font-medium">{item.company}</span>
                </p>
                <p className="text-xs font-medium text-zinc-500">{item.period}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-700">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
          Projects
        </h2>
        <div className="mt-3 space-y-4">
          {projects.map((p) => (
            <article key={p.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-zinc-900">{p.name}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-500">
                  {p.repo ? (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                    >
                      Repo
                    </a>
                  ) : null}
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                    >
                      Live
                    </a>
                  ) : null}
                </div>
              </div>
              <p className="mt-1 text-sm leading-6 text-zinc-700">{p.description}</p>
              <p className="mt-2 text-xs text-zinc-500">{p.tags.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">
          Education
        </h2>
        <div className="mt-2 space-y-2 text-sm text-zinc-700">
          {education.map((e) => (
            <p key={`${e.school}-${e.degree}`}>
              <span className="font-semibold">{e.degree}</span> — {e.school}
              {e.location ? `, ${e.location}` : ""} ({e.period})
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}

