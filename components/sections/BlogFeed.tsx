import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/app/generated/prisma/client";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogCoverImage } from "@/components/ui/BlogCoverImage";

export function BlogFeed({ posts }: { posts: Post[] }) {
  return (
    <section id="writing" className="scroll-mt-24 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:mb-10 sm:px-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-accent-text">
            WEEKLY ENGINEERING NOTES
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Architecture & System Design Writing
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <span>VIEW ALL ARTICLES</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="mx-auto max-w-6xl px-4 text-sm text-ink-muted sm:px-6">
          New engineering notes will appear here soon.
        </p>
      ) : (
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            aria-label="Weekly blog posts. Scroll horizontally on mobile to browse."
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 scroll-smooth [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0"
            role="region"
            tabIndex={0}
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex w-[min(84vw,21.5rem)] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow-card)] transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-accent/50 hover:bg-surface-hover motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[var(--shadow-card-hover)] md:w-auto sm:p-5"
              >
                <BlogCoverImage slug={post.slug} title={post.title} className="mb-4" />
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{calculateReadTime(post.content)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.views.toLocaleString()} VIEWS</span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group mt-3 flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent-text">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </Link>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-line-subtle pt-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-accent-text"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle md:hidden">
            Swipe or scroll to browse <span aria-hidden="true">→</span>
          </p>
        </div>
      )}
    </section>
  );
}
