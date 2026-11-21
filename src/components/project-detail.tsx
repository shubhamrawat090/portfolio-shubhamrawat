import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectPreview } from "@/components/project-preview";
import type { Project } from "@/data/portfolio";
import { getAdjacentProjects } from "@/lib/project-navigation";
import { GithubIcon, LinkedinIcon } from "./ui/icons";

const navLinkClass =
  "inline-flex max-w-full items-center gap-2 font-mono text-xs uppercase text-muted-foreground transition-colors hover:text-foreground";

export function ProjectDetail({ project }: { project: Project }) {
  const links = project.links as { github?: string; live?: string; linkedin?: string };
  const { previous, next } = getAdjacentProjects(project.slug);
  return (
    <main className="px-5 pb-24 pt-28 md:px-10">
      <div className="content-wrap">
        <Link to="/" hash="projects" className="inline-flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Back to projects
        </Link>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="font-mono text-xs text-primary">{project.featured ? "FEATURED PROJECT" : "PROJECT"}{project.date ? ` / ${project.date}` : ""}</span>
            <h1 className="mt-5 text-4xl font-medium leading-[0.98] md:text-6xl">{project.name}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{project.description}</p>
            <p className="mt-5 border-l-2 border-primary pl-4 leading-relaxed">{project.engineeringDetail}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {links.live && <Button asChild size="lg"><a href={links.live} target="_blank" rel="noreferrer" data-cursor="open">Live demo <ArrowUpRight /></a></Button>}
              {links.github && <Button asChild size="lg" variant="outline"><a href={links.github} target="_blank" rel="noreferrer" data-cursor="open"><GithubIcon /> GitHub</a></Button>}
              {links.linkedin && <Button asChild size="lg" variant="ghost"><a href={links.linkedin} target="_blank" rel="noreferrer" data-cursor="open"><LinkedinIcon /> LinkedIn</a></Button>}
            </div>
          </div>
          <ProjectPreview slug={project.slug} kind={project.visual} alt={`Preview of ${project.name}`} />
        </div>
        <div className="mt-20 grid gap-12 border-t border-border pt-12 lg:grid-cols-[0.4fr_0.6fr]">
          <div>
            <span className="font-mono text-xs text-muted-foreground">TECH STACK</span>
            <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="border border-border px-3 py-1.5 font-mono text-xs">{tech}</span>)}</div>
          </div>
          <div>
            <span className="font-mono text-xs text-muted-foreground">WHAT I BUILT</span>
            <ul className="mt-5 space-y-4">
              {project.details.map((detail) => (
                <li key={detail} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />{detail}</li>
              ))}
            </ul>
          </div>
        </div>
        {(previous || next) && (
          <nav
            className="mt-16 flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
            aria-label="Project navigation"
          >
            {previous ? (
              <Link
                to="/projects/$projectId"
                params={{ projectId: previous.slug }}
                className={navLinkClass}
                data-cursor="link"
                title={previous.name}
              >
                <ArrowLeft className="size-4 shrink-0" />
                <span className="truncate">{previous.name}</span>
              </Link>
            ) : (
              <span className="hidden sm:block sm:min-w-0 sm:flex-1" aria-hidden="true" />
            )}
            {next ? (
              <Link
                to="/projects/$projectId"
                params={{ projectId: next.slug }}
                className={`${navLinkClass} sm:ml-auto sm:justify-end sm:text-right`}
                data-cursor="link"
                title={next.name}
              >
                <span className="truncate">{next.name}</span>
                <ArrowRight className="size-4 shrink-0" />
              </Link>
            ) : null}
          </nav>
        )}
      </div>
    </main>
  );
}
