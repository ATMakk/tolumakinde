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
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal delay={100}>
        <section
          id="work"
          className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6"
        >
          <div className="rounded-2xl border border-[#222228] bg-[#121216] p-6 sm:flex sm:items-end sm:justify-between sm:gap-8 sm:p-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                01 // SELECTED SYSTEMS & ARCHITECTURE
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl">
                Production Work & Active Builds
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#9494A0]">
                Browse the complete collection of production projects and active builds.
              </p>
            </div>
            <Link
              href="/projects"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-emerald-400 sm:mt-0"
            >
              View all projects
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>
      <Reveal delay={100}>
        <BlogFeed posts={posts} />
      </Reveal>
      <Reveal delay={100}>
        <ContactSection />
      </Reveal>
    </>
  );
}
