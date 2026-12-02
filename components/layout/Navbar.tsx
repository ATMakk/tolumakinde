"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavPreviewLink {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  summary: string;
  links: NavPreviewLink[];
}

interface NavbarProps {
  projects: Array<{ title: string; slug: string }>;
  posts: Array<{ title: string; slug: string }>;
}

function getNavItems(
  projects: NavbarProps["projects"],
  posts: NavbarProps["posts"]
): NavItem[] {
  return [
    {
      label: "HOME",
      href: "/#home",
      summary: "A quick introduction to my work, experience, and engineering approach.",
      links: [
        { label: "Explore my projects", href: "/projects" },
        { label: "Read the blog", href: "/blog" },
      ],
    },
    {
      label: "WORK",
      href: "/projects",
      summary: "Selected production work and active builds.",
      links: [
        { label: "View all projects", href: "/projects" },
        ...projects.map((project) => ({
          label: project.title,
          href: `/projects/${project.slug}`,
        })),
      ],
    },
    {
      label: "BLOG",
      href: "/blog",
      summary: "Notes on the products, tools, and systems I build.",
      links: [
        { label: "View all articles", href: "/blog" },
        ...posts.map((post) => ({
          label: post.title,
          href: `/blog/${post.slug}`,
        })),
      ],
    },
    {
      label: "ABOUT",
      href: "/about",
      summary: "Learn about my background and how I approach software engineering.",
      links: [{ label: "Read about me", href: "/about" }],
    },
    {
      label: "CONTACT",
      href: "/#contact",
      summary: "Get in touch about engineering roles, consulting, or a project.",
      links: [{ label: "Open the contact form", href: "/#contact" }],
    },
  ];
}

function PreviewContent({ item }: { item: NavItem }) {
  return (
    <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-line-strong bg-popover p-4 shadow-[var(--shadow-popover)]">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-text">
        {item.label} / OVERVIEW
      </p>
      <p className="mt-2 text-sm leading-5 text-ink-muted">{item.summary}</p>
      <ul className="mt-3 space-y-1 border-t border-line-subtle pt-3">
        {item.links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={link.href}
              className="block rounded-md px-2 py-2 text-xs leading-5 text-ink-secondary transition-colors hover:bg-surface-hover hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function getPreviewAlignment(index: number, total: number): string {
  if (index === 0) return "left-0";
  if (index === total - 1) return "right-0";
  return "left-1/2 -translate-x-1/2";
}

export function Navbar({ projects, posts }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobilePreview, setMobilePreview] = useState<string | null>(null);
  const [desktopPreview, setDesktopPreview] = useState<string | null>(null);
  const navItems = getNavItems(projects, posts);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-[var(--bg-nav)] backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
        <Link
          href="/"
          className="shrink-0 font-mono text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent-text"
        >
          ATMak.Inc<span className="text-accent">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 font-mono text-xs text-ink-muted md:flex lg:gap-7"
        >
          {navItems.map((item, index) => {
            const isOpen = desktopPreview === item.label;
            const alignment = getPreviewAlignment(index, navItems.length);

            return (
              <div
                key={item.label}
                className="relative"
                onPointerEnter={() => setDesktopPreview(item.label)}
                onPointerLeave={() =>
                  setDesktopPreview((open) =>
                    open === item.label ? null : open
                  )
                }
                onFocus={() => setDesktopPreview(item.label)}
                onBlur={(event) => {
                  const nextTarget = event.relatedTarget;
                  if (
                    !(nextTarget instanceof Node) ||
                    !event.currentTarget.contains(nextTarget)
                  ) {
                    setDesktopPreview((open) =>
                      open === item.label ? null : open
                    );
                  }
                }}
              >
                <Link
                  href={item.href}
                  aria-expanded={isOpen}
                  aria-controls={`desktop-preview-${item.label.toLowerCase()}`}
                  className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>
                <div
                  id={`desktop-preview-${item.label.toLowerCase()}`}
                  className={`absolute ${alignment} top-full z-50 w-[min(20rem,calc(100vw-2rem))] pt-3 transition-opacity duration-150 ${
                    isOpen
                      ? "pointer-events-auto visible opacity-100"
                      : "pointer-events-none invisible opacity-0"
                  }`}
                >
                  <PreviewContent item={item} />
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle />
          <ResumeButton source="navbar" variant="outline" compactOnMobile />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-10 sm:w-10 md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line-subtle bg-page px-4 py-2 md:hidden sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-col">
          {navItems.map((item) => (
            <div key={item.label}>
              <div className="flex items-center gap-2">
                <Link
                  href={item.href}
                  onClick={() => {
                    setMenuOpen(false);
                    setMobilePreview(null);
                  }}
                  className="flex-1 rounded-lg px-3 py-3 font-mono text-xs text-ink-secondary transition-colors hover:bg-surface hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label={`Show ${item.label.toLowerCase()} preview`}
                  aria-expanded={mobilePreview === item.label}
                  aria-controls={`mobile-preview-${item.label.toLowerCase()}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-surface hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  onClick={() =>
                    setMobilePreview((open) =>
                      open === item.label ? null : item.label
                    )
                  }
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform ${
                      mobilePreview === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              <div
                id={`mobile-preview-${item.label.toLowerCase()}`}
                hidden={mobilePreview !== item.label}
                className="mb-3 ml-3"
              >
                <PreviewContent item={item} />
              </div>
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
}
