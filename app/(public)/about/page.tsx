import Link from "next/link";
import { ArrowRight, Code2, Compass, Layers3 } from "lucide-react";

const principles = [
  {
    icon: Layers3,
    title: "Built for real use",
    description:
      "I care about the details behind reliable products: clear data models, maintainable APIs, and interfaces people can use with confidence.",
  },
  {
    icon: Code2,
    title: "Full stack by design",
    description:
      "From responsive React interfaces to Node.js services and PostgreSQL, I connect the pieces into complete, production-minded applications.",
  },
  {
    icon: Compass,
    title: "Practical problem solving",
    description:
      "I enjoy turning complex workflows in finance, commerce, communication, and healthcare into straightforward digital experiences.",
  },
];

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <header className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
          A LITTLE ABOUT ME
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#F4F4F6] sm:text-6xl">
          I build software that makes complex things feel simple and easy to use.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#A1A1AA] sm:text-lg">
          I&apos;m Tolu Makinde, a full-stack software engineer with 5+ years of experience creating web applications and digital platforms.
          I specialize in building scalable, responsive, andmaintainable applications that deliver real value to users.
          My work experience spans News blog, Banking/fintech, e-commerce, real-time messaging app, Booking, and
          healthcare inventory.
        </p>
      </header>

      <section className="mt-14 grid gap-4 md:grid-cols-3" aria-label="How I work">
        {principles.map(({ icon: Icon, title, description }, index) => (
          <div
            key={title}
            className="rounded-2xl border border-[#24242C] bg-[#121216] p-6 sm:p-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </div>
            <p className="mt-6 font-mono text-xs text-[#71717A]">
              0{index + 1} / HOW I WORK
            </p>
            <h2 className="mt-2 text-lg font-semibold text-[#F4F4F6]">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
              {description}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-[#24242C] bg-gradient-to-br from-[#15151A] to-[#101014] p-6 sm:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              WHAT I BRING
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl">
              Thoughtful engineering, from first idea to development, to deployment, and continuous feedback.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
              I work across product thinking, architecture, implementation, and
              delivery. My toolkit includes React, Next.js, TypeScript, Node.js,
              Prisma, PostgreSQL, MongoDB, Firebase, Deployment, Hosting, and cloud services—chosen to fit the specific problem.
              
            </p>
          </div>
          <Link
            href="/#work"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-emerald-400"
          >
            Explore my projects
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
