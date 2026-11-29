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
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#222228] bg-[#172554] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            INITIATE CONTACT
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F6] sm:text-3xl">
            Let’s build something reliable together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9494A0]">
            I&apos;m available for frontend, backend, and full-stack engineering roles, technical architecture consulting, and custom web application builds.
          </p>

          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-[#F4F4F6]">
            <Mail className="h-4 w-4 text-emerald-400" />
            <span>DIRECT INBOX SYNCED TO POSTGRESQL</span>
          </div>
        </div>

        <form action={formAction} className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs text-[#9494A0]">NAME</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Tolu Mak"
                className="mt-1.5 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F4F4F6] outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-[#9494A0]">EMAIL</label>
              <input
                type="email"
                name="email"
                required
                placeholder="your@company.com"
                className="mt-1.5 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F4F4F6] outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-[#9494A0]">SUBJECT</label>
            <input
              type="text"
              name="subject"
              placeholder="Full-Stack Role / Project Inquiry"
              className="mt-1.5 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F4F4F6] outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-[#9494A0]">MESSAGE </label>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell me about your project, team, architecture goals, or project timeline..."
              className="mt-1.5 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F4F4F6] outline-none focus:border-emerald-500"
            />
          </div>

          {state.message && (
            <p
              className={`font-mono text-xs ${
                state.success ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-[#F4F4F6] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-white disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{isPending ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
