import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/app/generated/prisma/client";
// import type { Post } from "@prisma/client";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogCoverImage } from "@/components/ui/BlogCoverImage";


export function BlogFeed({ posts }: { posts: Post[] }) {
  return (
    <section id="writing" className="scroll-mt-24 py-16">
      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:mb-10 sm:px-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
           WEEKLY ENGINEERING NOTES
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl">
            Architecture & System Design Writing
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1 font-mono text-xs text-[#9494A0] transition-colors hover:text-[#F4F4F6]"
        >
          <span>VIEW ALL ARTICLES</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="mx-auto max-w-6xl px-4 text-sm text-[#9494A0] sm:px-6">
          New engineering notes will appear here soon.
        </p>
      ) : (
        <>
          <div
            aria-label="Weekly blog posts. Scroll horizontally to browse."
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-5 scroll-smooth [scrollbar-color:#3f3f46_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:gap-6 sm:px-6"
            role="region"
            tabIndex={0}
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex w-[min(84vw,22rem)] shrink-0 snap-start flex-col rounded-2xl border border-[#222228] bg-[#121216] p-4 transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-emerald-500/40 hover:bg-[#16161C] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg motion-safe:hover:shadow-emerald-500/10 sm:w-[24rem] sm:p-5"
              >
                <BlogCoverImage slug={post.slug} title={post.title} />
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#9494A0] sm:text-xs">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{calculateReadTime(post.content)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.views.toLocaleString()} VIEWS</span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group mt-4 flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-[#F4F4F6] transition-colors group-hover:text-emerald-400">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9494A0]">
                    {post.excerpt}
                  </p>
                </Link>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#1E1E26] pt-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-emerald-400/90"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 px-4 font-mono text-[10px] uppercase tracking-wider text-[#71717A] sm:px-6 lg:hidden">
            Swipe or scroll to browse <span aria-hidden="true">→</span>
          </p>
        </>
      )}
    </section>
  );
}
