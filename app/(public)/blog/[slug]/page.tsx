import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/queries";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogCoverImage } from "@/components/ui/BlogCoverImage";
import { PostViewTracker } from "@/components/sections/PostViewTracker";

export const instant = false;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || !post.published) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14">
      <PostViewTracker slug={slug} />
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>ALL ARTICLES</span>
      </Link>

      <header className="mt-6">
        <BlogCoverImage slug={post.slug} title={post.title} className="mb-6" />
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
          <span>{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span>{calculateReadTime(post.content)}</span>
          <span>·</span>
          <span>{post.views.toLocaleString()} VIEWS</span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
      </header>

      <div className="mt-8 whitespace-pre-line rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-ink-secondary shadow-[var(--shadow-card)] sm:p-8 sm:text-base">
        {post.content}
      </div>
    </article>
  );
}
