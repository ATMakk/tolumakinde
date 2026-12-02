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
      className={`group relative flex h-full flex-col justify-between rounded-2xl border border-[#222228] bg-[#121216] p-6 transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-emerald-500/40 hover:bg-[#15151A] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg motion-safe:hover:shadow-emerald-500/10 ${
        featured ? "lg:p-8" : ""
      }`}
    >
      <div>
        <div className="relative mb-5 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-[#24242C] bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.12),_transparent_60%),linear-gradient(135deg,_#1A1A21,_#101014)]">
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              UPCOMING DEVELOPMENT 
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {featured ? "FEATURED ARCHITECTURE" : "LIVE PRODUCTION"}
            </span>
          )}

          <div className="flex items-center gap-3 text-[#9494A0]">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Source Code"
                className="transition-colors hover:text-[#F4F4F6]"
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
                className="transition-colors hover:text-[#F4F4F6]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <Link href={`/projects/${project.slug}`} className="mt-4 block">
          <h3
            className={`font-semibold tracking-tight text-[#F4F4F6] transition-colors group-hover:text-emerald-300 ${
              featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
          >
            {project.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-[#9494A0]">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-[#1D1D24]">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#F4F4F6] transition-colors hover:text-emerald-400"
        >
          <span>READ CASE STUDY</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
