"use client";

import { useState } from "react";
import type { Project } from "@prisma/client";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function InfiniteProjectCarousel({ projects }: { projects: Project[] }) {
  const [paused, setPaused] = useState(false);

  function renderProjects(duplicate = false) {
    return projects.map((project) => (
      <div key={`${duplicate ? "duplicate-" : ""}${project.id}`} className="project-marquee-card">
        <ProjectCard
          project={project}
          featured={project.featured || project.upcoming}
        />
      </div>
    ));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mb-3 flex justify-end lg:mb-4">
        <button
          type="button"
          aria-pressed={paused}
          className="rounded-md border border-[#303039] px-3 py-1.5 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-emerald-500/50 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400 motion-reduce:hidden"
          onClick={() => setPaused((wasPaused) => !wasPaused)}
        >
          {paused ? "RESUME PROJECT SCROLL" : "PAUSE PROJECT SCROLL"}
        </button>
      </div>
      <div
        aria-label="Continuously scrolling project cards"
        className="project-marquee-viewport rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        role="region"
        tabIndex={0}
        onFocus={() => setPaused(true)}
      >
        <div
          className={`project-marquee-track${paused ? " is-paused" : ""}`}
          style={{ animationDuration: `${Math.max(projects.length * 12, 48)}s` }}
        >
          <div className="project-marquee-group">{renderProjects()}</div>
          <div
            aria-hidden="true"
            className="project-marquee-group project-marquee-duplicate"
            inert
          >
            {renderProjects(true)}
          </div>
        </div>
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
        Project cards scroll continuously. Pause to explore a card.
      </p>
    </div>
  );
}
