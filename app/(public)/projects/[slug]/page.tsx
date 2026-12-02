import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { getProjectBySlug } from "@/lib/queries";
import { TechBadge } from "@/components/ui/TechBadge";

export const instant = false;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>BACK TO PROJECTS</span>
      </Link>

      <div className="mt-6">
        <span className="font-mono text-xs uppercase tracking-wider text-accent-text">
          {project.upcoming ? "UPCOMING DEVELOPMENT" : "PRODUCTION CASE STUDY"}
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-all duration-200 hover:bg-accent-hover hover:shadow-[var(--shadow-card-hover)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Application</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm text-ink shadow-[var(--shadow-card)] transition-colors hover:border-accent hover:text-accent-text"
            >
              <GitBranch className="h-4 w-4" />
              <span>Source Repository</span>
            </a>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </div>

      <div className="mt-10 whitespace-pre-line rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-ink-secondary shadow-[var(--shadow-card)] sm:p-8 sm:text-base">
        {project.description}
      </div>
    </article>
  );
}
