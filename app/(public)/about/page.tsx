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
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
      <header className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
          A LITTLE ABOUT ME
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          I build software that makes complex things feel simple and easy to use.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted sm:text-lg">
          I&apos;m Tolu Makinde, a full-stack software engineer with 5+ years of experience
          creating web applications and digital platforms. I specialize in building
          scalable, responsive, and maintainable applications that deliver real value to
          users. My work experience spans news publishing, banking/fintech, e-commerce,
          real-time messaging, booking, and healthcare inventory.
        </p>
      </header>

      <section
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
        aria-label="How I work"
      >
        {principles.map(({ icon: Icon, title, description }, index) => (
          <div
            key={title}
            className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </div>
            <p className="mt-6 font-mono text-xs text-ink-subtle">
              0{index + 1} / HOW I WORK
            </p>
            <h2 className="mt-2 text-lg font-semibold text-ink">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-gradient-to-br from-surface to-surface-alt p-6 shadow-[var(--shadow-card)] sm:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
              WHAT I BRING
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Thoughtful engineering, from first idea to development, to deployment, and
              continuous feedback.
            </h2>
            <p className="mt-4 text-sm leading-6 text-ink-muted">
              I work across product thinking, architecture, implementation, and delivery.
              My toolkit includes React, Next.js, TypeScript, Node.js, Prisma, PostgreSQL,
              MongoDB, Firebase, deployment, hosting, and cloud services—chosen to fit the
              specific problem.
            </p>
          </div>
          <Link
            href="/#work"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-all duration-200 hover:bg-accent-hover hover:shadow-[var(--shadow-card-hover)]"
          >
            Explore my projects
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
