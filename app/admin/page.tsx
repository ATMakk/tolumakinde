import Link from "next/link";
import { getAdminDashboardData } from "@/lib/queries";
import { formatDate } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AdminPostForm } from "./AdminPostForm";

export default async function AdminPage() {
  const { posts, messages, resumeCount } = await getAdminDashboardData();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <span className="font-mono text-xs text-accent-text">ADMIN CONSOLE</span>
          <h1 className="mt-1 text-2xl font-bold text-ink">
            Portfolio & Weekly Blog Manager
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/"
            className="font-mono text-xs text-ink-muted transition-colors hover:text-ink"
          >
            ← BACK TO SITE
          </Link>
        </div>
      </div>

      {/* Quick Telemetry */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]">
          <p className="font-mono text-xs text-ink-muted">PUBLISHED POSTS</p>
          <p className="mt-1 font-mono text-2xl font-bold text-ink">{posts.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]">
          <p className="font-mono text-xs text-ink-muted">CONTACT MESSAGES</p>
          <p className="mt-1 font-mono text-2xl font-bold text-ink">{messages.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]">
          <p className="font-mono text-xs text-ink-muted">CV DOWNLOADS</p>
          <p className="mt-1 font-mono text-2xl font-bold text-accent-text">
            {resumeCount}
          </p>
        </div>
      </div>

      {/* New Weekly Blog Post Form */}
      <div className="mt-10">
        <AdminPostForm />
      </div>

      {/* Recent Contact Messages */}
      <div className="mt-10">
        <h2 className="font-mono text-sm uppercase tracking-wider text-ink">
          Recent Contact Messages ({messages.length})
        </h2>
        <div className="mt-4 space-y-3">
          {messages.length === 0 ? (
            <p className="text-sm text-ink-muted">No messages received yet.</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-ink-muted">
                  <span className="text-ink">
                    {msg.name} ({msg.email})
                  </span>
                  <span>{formatDate(msg.createdAt)}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-accent-text">{msg.subject}</p>
                <p className="mt-2 text-sm text-ink-secondary">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export const instant = false;
