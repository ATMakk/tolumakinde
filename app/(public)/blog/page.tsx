import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPublishedPosts } from "@/lib/queries";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogCoverImage } from "@/components/ui/BlogCoverImage";

export default async function BlogArchivePage() {
  const posts = await getPublishedPosts();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9494A0] hover:text-[#F4F4F6]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>HOME</span>
      </Link>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#F4F4F6]">
        Engineering Writing Archive
      </h1>
      <p className="mt-2 text-sm text-[#9494A0]">
        Weekly notes on full-stack architecture, databases, and shipping production systems.
      </p>

      {posts.length === 0 ? (
        <p className="mt-8 text-sm text-[#9494A0]">
          New engineering notes will appear here soon.
        </p>
      ) : (
        <div
          aria-label="Published articles. Scroll horizontally to browse."
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 scroll-smooth [scrollbar-color:#3f3f46_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:gap-6"
          role="region"
          tabIndex={0}
        >
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex w-[min(84vw,22rem)] shrink-0 snap-start flex-col rounded-2xl border border-[#222228] bg-[#121216] p-4 transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-emerald-500/40 hover:bg-[#16161C] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg motion-safe:hover:shadow-emerald-500/10 sm:w-[24rem] sm:p-5"
            >
              <BlogCoverImage slug={post.slug} title={post.title} />
              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#9494A0] sm:text-xs">
                <span>{formatDate(post.publishedAt)}</span>
                <span aria-hidden="true">·</span>
                <span>{calculateReadTime(post.content)}</span>
                <span aria-hidden="true">·</span>
                <span>{post.views}VIEWS</span>
              </div>
              <Link href={`/blog/${post.slug}`} className="group mt-3 flex-1">
                <h2 className="text-lg font-semibold leading-snug text-[#F4F4F6] transition-colors group-hover:text-emerald-400">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9494A0]">
                  {post.excerpt}
                </p>
              </Link>
            </article>
          ))}
        </div>
      )}

      {posts.length > 1 && (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A] lg:hidden">
          Swipe or scroll to browse <span aria-hidden="true">→</span>
        </p>
      )}
    </section>
  );
}
