import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/lib/social-links";

export function Footer() {
  return (
    <footer className="border-t border-[#1E1E24] bg-[#0A0A0C] py-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-start">
        <div className="space-y-2">
          <p className="font-mono text-xs text-[#9494A0]">
            ENGINEERED WITH NEXT.JS, TYPESCRIPT, PRISMA & POSTGRESQL
          </p>
          <p className="text-sm text-[#71717A]">Designed by Tolu Makinde</p>
        </div>

        <section aria-labelledby="social-links-heading">
          <h2
            id="social-links-heading"
            className="font-mono text-xs uppercase tracking-wider text-[#9494A0]"
          >
            Find me online
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272F] px-3 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    {label}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    title={`Add your ${label} URL in lib/social-links.ts`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#27272F] px-3 py-2 text-xs text-[#71717A]"
                  >
                    {label}
                    <span className="font-mono text-[9px] uppercase">Add link</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-[#9494A0]"
        >
          <Link href="/blog" className="transition-colors hover:text-[#F4F4F6]">
            ARCHIVE
          </Link>
          <Link href="/admin" className="transition-colors hover:text-[#F4F4F6]">
            ADMIN
          </Link>
        </nav>
      </div>
    </footer>
  );
}
