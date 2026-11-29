import { Newspaper } from "lucide-react";

export function BlogImagePlaceholder({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${title} cover image placeholder`}
      className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-[#24242C] bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.12),_transparent_60%),linear-gradient(135deg,_#1A1A21,_#101014)] ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_transparent_48%,_rgba(255,255,255,0.025)_49%,_transparent_50%)]" />
      <div className="relative flex flex-col items-center gap-2 text-[#71717A]">
        <Newspaper aria-hidden="true" className="h-8 w-8" strokeWidth={1.25} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Article cover
        </span>
      </div>
    </div>
  );
}
