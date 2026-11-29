import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllProjects } from "@/lib/queries";
import { InfiniteProjectCarousel } from "@/components/sections/InfiniteProjectCarousel";

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="py-14 sm:py-20">
      <header className="mx-auto mb-8 max-w-6xl px-4 sm:mb-10 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9494A0] hover:text-[#F4F4F6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>HOME</span>
        </Link>
        <span className="mt-6 block font-mono text-xs uppercase tracking-wider text-emerald-400">
          PROJECT ARCHIVE
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-5xl">
          Production Work & Active Builds
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-[#9494A0] sm:text-base">
          Explore the complete project collection. The cards scroll continuously;
          pause or resume them whenever you like.
        </p>
      </header>

      {projects.length === 0 ? (
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 font-mono text-sm text-amber-300">
            No projects are available yet. Seed the portfolio database to display the project collection.
          </div>
        </div>
      ) : (
        <InfiniteProjectCarousel projects={projects} />
      )}
    </section>
  );
}
