import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/app/generated/prisma/client";
import { TechBadge } from "./TechBadge";

const PROJECT_COVER_IMAGES: Record<string, string> = {
  "swiftcare-pharmacy-inventory": "/images/swiftcare pharma-2.webp",
  "pearl-banking-app": "/images/Pearl%20bank%20images.jpg",
  "royal-blizz-ecommerce": "/images/Royal%20a50a13168411771.644ea2a6b2810.jpg",
  "the-holocene-news-desk": "/images/holocene.jpg",
  "lead-superstore-delivery": "/images/Lead%20images.jpg",
  "atmak-chat-app": "/images/chatapppp.webp",
  "omni-mart-marketplace": "/images/Omini%20images.jpg",
};

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const imageUrl = PROJECT_COVER_IMAGES[project.slug] || project.imageUrl;

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-accent/50 hover:bg-surface-hover motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[var(--shadow-card-hover)] sm:p-6 ${
        featured ? "lg:p-8" : ""
      }`}
    >
      <div>
        <div className="relative mb-5 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-line-subtle bg-[var(--cover-bg)]">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={`${project.title} project preview`}
              fill
              unoptimized
              sizes="(min-width: 1024px) 45vw, 88vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {project.upcoming ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-warn-border bg-warn-bg px-3 py-1 font-mono text-xs text-warn-text">
              <Sparkles className="h-3.5 w-3.5" />
              UPCOMING DEVELOPMENT
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-text">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {featured ? "FEATURED ARCHITECTURE" : "LIVE PRODUCTION"}
            </span>
          )}

          <div className="flex items-center gap-3 text-ink-muted">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Source Code"
                className="transition-colors hover:text-ink"
              >
                <GitBranch className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Deployment"
                className="transition-colors hover:text-ink"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <Link href={`/projects/${project.slug}`} className="mt-4 block">
          <h3
            className={`font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-text ${
              featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
          >
            {project.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 border-t border-line-subtle pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-ink transition-colors hover:text-accent-text"
        >
          <span>READ CASE STUDY</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
