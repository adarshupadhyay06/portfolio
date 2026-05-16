import SectionHeading from "./SectionHeading.jsx";
import ButtonLink from "./ButtonLink.jsx";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id="projects" className="section-shell">
      <SectionHeading eyebrow="Projects" title="Proof of backend, AI, and problem-solving depth.">
        A focused set of projects with real repositories, technical highlights, and clear ownership.
      </SectionHeading>

      <article className="surface mt-10 grid gap-8 p-6 transition duration-200 hover:border-sky-300/40 lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            {featuredProject.category}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{featuredProject.title}</h3>
          <p className="muted-text mt-4">{featuredProject.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {featuredProject.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={featuredProject.github} variant="secondary">
              View Code
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Discuss Project
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm font-semibold text-white">What I built</p>
          <ul className="mt-4 grid gap-3">
            {featuredProject.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-6 text-zinc-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {otherProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="surface flex min-h-80 flex-col p-6 transition duration-200 hover:-translate-y-1 hover:border-sky-300/40">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">{project.category}</p>
      <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
      <p className="muted-text mt-3">{project.description}</p>
      <ul className="mt-5 grid flex-1 gap-2">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-6 text-zinc-300">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={project.github} variant="secondary">
          View Code
        </ButtonLink>
        {project.live ? (
          <ButtonLink href={project.live} variant="secondary">
            {project.live.includes("leetcode") ? "LeetCode" : "Live Demo"}
          </ButtonLink>
        ) : (
          <span className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.02] px-5 text-sm font-semibold text-zinc-500">
            Demo soon
          </span>
        )}
      </div>
    </article>
  );
}
