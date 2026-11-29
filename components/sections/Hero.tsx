"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2 } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Portrait + Executive Intro */}
        <div className="lg:col-span-7">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* Circular Developer Portrait */}
            <div className="relative shrink-0">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#2A2A34] bg-[#14141A] p-1 shadow-xl sm:h-28 sm:w-28">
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
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#191922] text-emerald-400">
                    <Code2 className="h-10 w-10" />
                  </div>
                )}
              </div>
              <span
                title="Available for Senior / Staff Engineering Roles"
                className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[#0A0A0C] bg-emerald-400"
              />
            </div>

            <div>
              <span className="inline-flex items-center gap-2 border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                FULL-STACK SOFTWARE ENGINEER
              </span>

              <p className="mt-5 font-mono text-xs text-[#9494A0]">
                {/* NEXT.JS · REACT.JS · NODE.JS · EXPRESS.JS  TYPESCRIPT · JAVASCRIPT(ES6) <br/> 
                POSTGRESQL · MYSQL · MONGODB · SUPABASE · NEON · PRISMA ORM<br/>
                TAILWINDCSS · BOOTSTRAP · REDIS · GRAPHQL · RESTFUL API · SOCKET.IO <br />
                  
                 · VERCEL · AWS ·  · FIREBASE */}
                TYPESCRIPT · JAVASCRIPT (ES6+) · NEXT.JS · REACT.JS · NODE.JS  EXPRESS.JS · GRAPHQL · RESTFUL APIs · POSTGRESQL · MYSQL · MONGODB REDIS · PRISMA ORM · TAILWIND CSS · BOOTSTRAP <br/> AWS · VERCEL · FIREBASE · DOCKER · CI/CD · JEST · OAUTH 2.0 · JWT
              </p>

            </div>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-5xl sm:leading-[1.12]">
            Building resilient web applications & scalable digital platforms.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9494A0] sm:text-lg">
            About a decade of production experience designing secure retail banking systems,
            multi-vendor e-commerce marketplaces, real-time messaging platforms, and modern
            healthcare inventory software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-emerald-400"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ResumeButton source="hero" variant="outline" />
          </div>
        </div>

        {/* Right Column: Career Impact Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#222228] bg-[#121216] p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#1E1E26] pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#9494A0]">
                CAREER IMPACT
              </span>
              <span className="font-mono text-xs text-emerald-400">● VERIFIED</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#1E1E26] bg-[#0E0E12] p-4">
                <p className="font-mono text-2xl font-bold text-[#F4F4F6]">5+ YRS</p>
                <p className="mt-1 text-xs text-[#9494A0]">Production Engineering</p>
              </div>
              <div className="rounded-xl border border-[#1E1E26] bg-[#0E0E12] p-4">
                <p className="font-mono text-2xl font-bold text-emerald-400">26+</p>
                <p className="mt-1 text-xs text-[#9494A0]">Deployed Platforms</p>
              </div>
              <div className="rounded-xl border border-[#1E1E26] bg-[#0E0E12] p-4">
                <p className="font-mono text-2xl font-bold text-[#F4F4F6]">END-TO-END</p>
                <p className="mt-1 text-xs text-[#9494A0]">Frontend to DB Design</p>
              </div>
              <div className="rounded-xl border border-[#1E1E26] bg-[#0E0E12] p-4">
                <p className="font-mono text-2xl font-bold text-amber-300">ACTIVE</p>
                <p className="mt-1 text-xs text-[#9494A0]">Building SwiftCare Rx</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
