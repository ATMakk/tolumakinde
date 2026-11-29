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
      className="space-y-4 rounded-2xl border border-[#222228] bg-[#121216] p-6"
    >
      <h2 className="font-mono text-sm uppercase tracking-wider text-emerald-400">
        Publish New Weekly Article
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-xs text-[#9494A0]">ADMIN PASSWORD *</label>
          <input
            type="password"
            name="password"
            required
            className="mt-1 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3 py-2 text-sm text-[#F4F4F6]"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-[#9494A0]">
            TAGS (COMMA SEPARATED)
          </label>
          <input
            type="text"
            name="tags"
            placeholder="Next.js, Architecture, Node.js"
            className="mt-1 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3 py-2 text-sm text-[#F4F4F6]"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-[#9494A0]">TITLE *</label>
        <input
          type="text"
          name="title"
          required
          className="mt-1 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3 py-2 text-sm text-[#F4F4F6]"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-[#9494A0]">SHORT EXCERPT *</label>
        <input
          type="text"
          name="excerpt"
          required
          className="mt-1 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3 py-2 text-sm text-[#F4F4F6]"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-[#9494A0]">CONTENT *</label>
        <textarea
          name="content"
          rows={6}
          required
          className="mt-1 w-full rounded-lg border border-[#262630] bg-[#0A0A0C] px-3 py-2 text-sm text-[#F4F4F6]"
        />
      </div>

      <label className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F4F6]">
        <input type="checkbox" name="published" defaultChecked className="accent-emerald-500" />
        <span>PUBLISH IMMEDIATELY</span>
      </label>

      {state.message && (
        <p className={`font-mono text-xs ${state.success ? "text-emerald-400" : "text-rose-400"}`}>
          {state.message}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] hover:bg-emerald-400 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Article"}
        </button>
      </div>
    </form>
  );
}
