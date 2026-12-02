"use client";

import { useActionState } from "react";
import { createBlogPost, type PostActionState } from "@/actions/posts";

const initialState: PostActionState = { success: false, message: "" };

export function AdminPostForm() {
  const [state, formAction, isPending] = useActionState(
    createBlogPost,
    initialState
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)]"
    >
      <h2 className="font-mono text-sm uppercase tracking-wider text-accent-text">
        Publish New Weekly Article
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs text-ink-muted">
            ADMIN PASSWORD
          </label>
          <input
            type="password"
            name="password"
            required
            className="mt-1 w-full rounded-lg border border-line-strong bg-inset px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-ink-muted">
            TAGS (COMMA SEPARATED)
          </label>
          <input
            type="text"
            name="tags"
            placeholder="Next.js, Architecture, Node.js"
            className="mt-1 w-full rounded-lg border border-line-strong bg-inset px-3 py-2 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-ink-muted">TITLE</label>
        <input
          type="text"
          name="title"
          required
          className="mt-1 w-full rounded-lg border border-line-strong bg-inset px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-ink-muted">SHORT EXCERPT</label>
        <input
          type="text"
          name="excerpt"
          required
          className="mt-1 w-full rounded-lg border border-line-strong bg-inset px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-ink-muted">CONTENT</label>
        <textarea
          name="content"
          rows={6}
          required
          className="mt-1 w-full rounded-lg border border-line-strong bg-inset px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent"
        />
      </div>

      <label className="inline-flex items-center gap-2 font-mono text-xs text-ink">
        <input
          type="checkbox"
          name="published"
          defaultChecked
          className="accent-[var(--accent)]"
        />
        <span>PUBLISH IMMEDIATELY</span>
      </label>

      {state.message && (
        <p
          className={`font-mono text-xs ${
            state.success ? "text-status-ok" : "text-rose-600 dark:text-rose-400"
          }`}
        >
          {state.message}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Article"}
        </button>
      </div>
    </form>
  );
}
