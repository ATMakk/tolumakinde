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
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9494A0] hover:text-[#F4F4F6]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>BACK TO PROJECTS</span>
      </Link>

      <div className="mt-6">
        <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
          {project.upcoming ? "IN DEVELOPMENT // UPCOMING" : "PRODUCTION CASE STUDY"}
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#9494A0]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#0A0A0C] hover:bg-emerald-400"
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
              className="inline-flex items-center gap-2 rounded-lg border border-[#27272F] bg-[#121216] px-4 py-2 text-sm text-[#F4F4F6] hover:border-[#3F3F4B]"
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

      <div className="mt-10 whitespace-pre-line rounded-2xl border border-[#222228] bg-[#121216] p-6 text-sm leading-relaxed text-[#D4D4D8] sm:p-8 sm:text-base">
        {project.description}
      </div>
    </article>
  );
}
