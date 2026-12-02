import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllProjects } from "@/lib/queries";
import { InfiniteProjectCarousel } from "@/components/sections/InfiniteProjectCarousel";

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <header className="mx-auto mb-8 max-w-6xl px-4 sm:mb-10 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>HOME</span>
        </Link>
        <span className="mt-6 block font-mono text-xs uppercase tracking-wider text-accent-text">
          PROJECT ARCHIVE
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Production Work & Active Builds
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-muted sm:text-base">
          Explore the complete project collection.
        </p>
      </header>

      {projects.length === 0 ? (
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-warn-border bg-warn-bg p-6 font-mono text-sm text-warn-text">
            Error in connection. See the portfolio database to display the project collection.
          </div>
        </div>
      ) : (
        <InfiniteProjectCarousel projects={projects} />
      )}
    </section>
  );
}
