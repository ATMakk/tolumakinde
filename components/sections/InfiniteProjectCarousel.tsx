"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/app/generated/prisma/client";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function InfiniteProjectCarousel({ projects }: { projects: Project[] }) {
  const [paused, setPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const isPaused = paused || (prefersReducedMotion && !motionEnabled);
  const reducedMotionStatic = prefersReducedMotion && !motionEnabled;

  function togglePlayback() {
    if (isPaused) {
      setPaused(false);
      if (prefersReducedMotion) setMotionEnabled(true);
    } else {
      setPaused(true);
    }
  }

  function renderProjects(duplicate = false) {
    return projects.map((project) => (
      <div
        key={`${duplicate ? "duplicate-" : ""}${project.id}`}
        className="project-marquee-card"
      >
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
          aria-pressed={isPaused}
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[10px] text-ink-muted transition-colors hover:border-accent hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          onClick={togglePlayback}
        >
          {isPaused ? "PLAY PROJECTS" : "PAUSE PROJECTS"}
        </button>
      </div>
      <div
        aria-label="Continuously scrolling project cards"
        className={`project-marquee-viewport rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent${
          isPaused ? " is-paused" : ""
        }${reducedMotionStatic ? " is-reduced-motion" : ""}`}
        role="region"
        tabIndex={0}
        onFocus={() => setPaused(true)}
      >
        <div
          className={`project-marquee-track${isPaused ? " is-paused" : ""}${
            prefersReducedMotion && motionEnabled ? " is-playing" : ""
          }`}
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
      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
        {isPaused
          ? "Scroll horizontally to explore project cards"
          : "Pause to manually scroll project cards"}
      </p>
    </div>
  );
}
