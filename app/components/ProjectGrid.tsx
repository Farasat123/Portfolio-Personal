"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectCategories, projects, type Project, type ProjectCategory } from "../data/portfolio";

type Filter = "All" | ProjectCategory;
// Categories with no projects are hidden from the filter bar.
const filters: Filter[] = [
  "All",
  ...projectCategories.filter((category) => projects.some((project) => project.category === category)),
];

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  return (
    <article className="card-interactive group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg-subtle">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            loading={priority ? "eager" : "lazy"}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <div className="bg-dots absolute inset-0 [mask-image:none]" />
            <span className="relative font-mono text-sm text-muted">{"</>"}&nbsp;{project.tech[0]}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] font-medium tracking-wide text-accent uppercase">{project.category}</p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-fg">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                Source code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm text-accent"
                aria-label={`${project.title} live demo (opens in a new tab)`}
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => {
          const count = item === "All" ? projects.length : projects.filter((p) => p.category === item).length;
          const selected = filter === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(item)}
              className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                selected
                  ? "border-fg bg-fg text-bg"
                  : "border-line-strong bg-surface text-fg-2 hover:border-fg/40 hover:text-fg"
              }`}
            >
              {item}
              <span className={`font-mono text-xs ${selected ? "text-bg/70" : "text-muted"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {filter === "All" ? "" : filter} projects
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.title}>
            <ProjectCard project={project} priority={index < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
