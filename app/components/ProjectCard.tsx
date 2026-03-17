"use client";

import { motion } from "framer-motion";
import { ExternalLink, GithubIcon } from "lucide-react";
import type { Project } from "../content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.21, 0.61, 0.35, 1] }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-white">{project.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/70">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} repository`}
              className="rounded-full border border-white/10 bg-white/0 p-2 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              <GithubIcon className="h-4 w-4" aria-hidden />
            </a>
          ) : null}
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} live demo`}
              className="rounded-full border border-white/10 bg-white/0 p-2 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

