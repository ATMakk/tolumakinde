"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2 } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:pt-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Portrait + Executive Intro */}
        <div className="lg:col-span-7">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            {/* Circular Developer Portrait */}
            <div className="relative shrink-0">
              <div className="h-22 w-22 overflow-hidden rounded-full border-2 border-line-strong bg-surface p-1 shadow-[var(--shadow-card)] sm:h-28 sm:w-28">
                {!imgError ? (
                  <Image
                    src="/images/avatar.jpg"
                    alt="Full-Stack Software Engineer"
                    width={112}
                    height={112}
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-badge text-accent-text">
                    <Code2 className="h-10 w-10" />
                  </div>
                )}
              </div>
              <span
                title="Available for Senior / Staff Engineering Roles"
                className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-page bg-status-ok"
              />
            </div>

            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-md border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent-text">
                FULL-STACK SOFTWARE ENGINEER
              </span>

              <p className="mt-4 break-words font-mono text-xs leading-relaxed text-ink-muted sm:mt-5">
                TYPESCRIPT · JAVASCRIPT (ES6+) · NEXT.JS · REACT.JS · NODE.JS · EXPRESS.JS ·
                GRAPHQL · RESTFUL APIs · POSTGRESQL · MYSQL · MONGODB · REDIS · PRISMA ORM ·
                TAILWIND CSS · BOOTSTRAP · AWS · VERCEL · FIREBASE · DOCKER · CI/CD · JEST ·
                OAUTH 2.0 · JWT
              </p>
            </div>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
            Building resilient web applications & scalable digital platforms.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:mt-5 sm:text-lg">
            About a decade of production experience designing secure retail banking systems,
            multi-vendor e-commerce marketplaces, real-time messaging platforms, and modern
            healthcare inventory software.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-all duration-200 hover:bg-accent-hover hover:shadow-[var(--shadow-card-hover)]"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ResumeButton source="hero" variant="outline" />
          </div>
        </div>

        {/* Right Column: Career Impact Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] sm:p-7">
            <div className="flex items-center justify-between border-b border-line-subtle pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                CAREER IMPACT
              </span>
              <span className="font-mono text-xs font-medium text-status-ok">
                ● VERIFIED
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4">
              <div className="rounded-xl border border-line-subtle bg-inset p-3.5 sm:p-4">
                <p className="font-mono text-xl font-bold text-ink sm:text-2xl">5+ YRS</p>
                <p className="mt-1 text-xs text-ink-muted">Production Engineering</p>
              </div>
              <div className="rounded-xl border border-line-subtle bg-inset p-3.5 sm:p-4">
                <p className="font-mono text-xl font-bold text-accent-text sm:text-2xl">26+</p>
                <p className="mt-1 text-xs text-ink-muted">Deployed Platforms</p>
              </div>
              <div className="rounded-xl border border-line-subtle bg-inset p-3.5 sm:p-4">
                <p className="font-mono text-xl font-bold text-ink sm:text-2xl">END-TO-END</p>
                <p className="mt-1 text-xs text-ink-muted">Frontend to DB Design</p>
              </div>
              <div className="rounded-xl border border-line-subtle bg-inset p-3.5 sm:p-4">
                <p className="font-mono text-xl font-bold text-warn-text sm:text-2xl">ACTIVE</p>
                <p className="mt-1 text-xs text-ink-muted">Building SwiftCare Rx</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
