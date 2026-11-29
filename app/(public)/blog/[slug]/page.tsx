import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/queries";
import { calculateReadTime, formatDate } from "@/lib/utils";
import { BlogImagePlaceholder } from "@/components/ui/BlogImagePlaceholder";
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
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <PostViewTracker slug={slug} />
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#9494A0] hover:text-[#F4F4F6]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>ALL ARTICLES</span>
      </Link>

      <header className="mt-6">
        <BlogImagePlaceholder title={post.title} />
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9494A0]">
          <span>{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span>{calculateReadTime(post.content)}</span>
          <span>·</span>
          <span>{post.views.toLocaleString()} VIEWS</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
          {post.title}
        </h1>
      </header>

      <div className="mt-8 whitespace-pre-line rounded-2xl border border-[#222228] bg-[#121216] p-6 text-sm leading-relaxed text-[#D4D4D8] sm:p-8 sm:text-base">
        {post.content}
      </div>
    </article>
  );
}
