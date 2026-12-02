import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/lib/social-links";

export function Footer() {
  return (
    <footer className="border-t border-line-subtle bg-footer py-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-start">
        <div className="space-y-2">
          <p className="font-mono text-xs text-ink-muted">
            ENGINEERED WITH NEXT.JS, TYPESCRIPT, PRISMA & POSTGRESQL
          </p>
          <p className="text-sm text-ink-subtle">Designed by Tolu Makinde</p>
        </div>

        <section aria-labelledby="social-links-heading">
          <h2
            id="social-links-heading"
            className="font-mono text-xs uppercase tracking-wider text-ink-muted"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface/70 px-3 py-2 text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent-text"
                  >
                    {label}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    title={`Add your ${label} URL in lib/social-links.ts`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line-strong px-3 py-2 text-xs text-ink-subtle"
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
          className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-ink-muted"
        >
          <Link href="/blog" className="transition-colors hover:text-ink">
            ARCHIVE
          </Link>
          <Link href="/admin" className="transition-colors hover:text-ink">
            ADMIN
          </Link>
        </nav>
      </div>
    </footer>
  );
}
