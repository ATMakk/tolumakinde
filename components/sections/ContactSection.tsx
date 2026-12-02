"use client";

import { useActionState } from "react";
import { Mail, Send } from "lucide-react";
import { submitContactMessage, type ContactFormState } from "@/actions/contact";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export function ContactSection() {
  const [state, formAction, isPending] = useActionState(
    submitContactMessage,
    initialState
  );

  return (
    <section
      id="contact"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-line bg-contact p-6 shadow-[var(--shadow-card)] sm:gap-10 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-wider text-accent-text">
            INITIATE CONTACT
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Let’s build something reliable together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            I&apos;m available for frontend, backend, and full-stack engineering roles,
            technical architecture consulting, and custom web application builds.
          </p>

          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-ink">
            <Mail className="h-4 w-4 shrink-0 text-accent-text" />
            <span>DIRECT INBOX SYNCED TO POSTGRESQL</span>
          </div>
        </div>

        <form action={formAction} className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs text-ink-muted">NAME</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Tolu Mak"
                className="mt-1.5 w-full rounded-lg border border-line-strong bg-inset px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-accent"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-ink-muted">EMAIL</label>
              <input
                type="email"
                name="email"
                required
                placeholder="your@company.com"
                className="mt-1.5 w-full rounded-lg border border-line-strong bg-inset px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-ink-muted">SUBJECT</label>
            <input
              type="text"
              name="subject"
              placeholder="Full-Stack Role / Project Inquiry"
              className="mt-1.5 w-full rounded-lg border border-line-strong bg-inset px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-accent"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-ink-muted">MESSAGE</label>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell me about your project, team, architecture goals, or project timeline..."
              className="mt-1.5 w-full rounded-lg border border-line-strong bg-inset px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-accent"
            />
          </div>

          {state.message && (
            <p
              className={`font-mono text-xs ${
                state.success ? "text-status-ok" : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-contrast-bg px-5 py-2.5 text-sm font-semibold text-contrast-fg transition-colors hover:bg-contrast-hover disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{isPending ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
