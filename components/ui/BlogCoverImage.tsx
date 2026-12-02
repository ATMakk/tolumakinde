import Image from "next/image";

const BLOG_COVER_IMAGES: Record<string, string> = {
  "building-my-portfolio-full-stack": "/images/avatar.jpg",
  "swiftcare-pharmacy-inventory": "/images/swiftcare pharma-2.webp",
  "the-holocene-news-desk-news-of-time": "/images/holocene.jpg",
};

export function BlogCoverImage({
  slug,
  title,
  className = "",
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  const imageUrl = BLOG_COVER_IMAGES[slug];

  if (!imageUrl) return null;

  return (
    <div
      className={`group relative aspect-[16/9] overflow-hidden rounded-xl border border-[#24242C] bg-[#121216] ${className}`}
    >
      <Image
        src={imageUrl}
        alt={`${title} cover`}
        fill
        unoptimized
        sizes="(min-width: 1024px) 45vw, 88vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
    </div>
  );
}
