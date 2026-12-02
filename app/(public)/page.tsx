import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/queries";
import { Hero } from "@/components/sections/Hero";
import { BlogFeed } from "@/components/sections/BlogFeed";
import { ContactSection } from "@/components/sections/ContactSection";
import { Reveal } from "@/components/ui/Reveal";

export default async function HomePage() {
  const posts = await getPublishedPosts(4);

  return (
    <>
      <Hero />
      <Reveal>
        <section
          id="work"
          className="scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16"
        >
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:flex sm:items-end sm:justify-between sm:gap-8 sm:p-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-wider text-accent-text">
                SELECTED SYSTEMS & ARCHITECTURE
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Production Work & Active Builds
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                Browse the complete collection of production projects and active builds.
              </p>
            </div>
            <Link
              href="/projects"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-all duration-200 hover:bg-accent-hover hover:shadow-[var(--shadow-card-hover)] sm:mt-0"
            >
              View all projects
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <BlogFeed posts={posts} />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}
