import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPublishedPosts } from "@/lib/queries";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogCoverImage } from "@/components/ui/BlogCoverImage";

export default async function BlogArchivePage() {
  const posts = await getPublishedPosts();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>HOME</span>
      </Link>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Engineering Writing Archive
      </h1>
      <p className="mt-2 text-sm text-ink-muted sm:text-base">
        Weekly notes on full-stack architecture, databases, and shipping production systems.
      </p>

      {posts.length === 0 ? (
        <p className="mt-8 text-sm text-ink-muted">
          New engineering notes will appear here soon.
        </p>
      ) : (
        <>
          <div
            aria-label="Published articles"
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 scroll-smooth [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
            role="region"
            tabIndex={0}
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex w-[min(84vw,21.5rem)] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow-card)] transition-colors duration-200 motion-safe:transition-all motion-safe:duration-300 hover:border-accent/50 hover:bg-surface-hover motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[var(--shadow-card-hover)] md:w-auto sm:p-5"
              >
                <BlogCoverImage slug={post.slug} title={post.title} />
                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{calculateReadTime(post.content)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.views.toLocaleString()} VIEWS</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="group mt-3 flex-1">
                  <h2 className="text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent-text">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>

          {posts.length > 1 && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle md:hidden">
              Swipe or scroll to browse <span aria-hidden="true">→</span>
            </p>
          )}
        </>
      )}
    </section>
  );
}
