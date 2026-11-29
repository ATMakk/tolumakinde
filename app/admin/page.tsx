import Link from "next/link";
import { getAdminDashboardData } from "@/lib/queries";
import { formatDate } from "@/lib/utils";
import { AdminPostForm } from "./AdminPostForm";



export default async function AdminPage() {
  const { posts, messages, resumeCount } = await getAdminDashboardData();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between border-b border-[#222228] pb-6">
        <div>
          <span className="font-mono text-xs text-emerald-400">ADMIN CONSOLE</span>
          <h1 className="mt-1 text-2xl font-bold text-[#F4F4F6]">
            Portfolio & Weekly Blog Manager
          </h1>
        </div>
        <Link
          href="/"
          className="font-mono text-xs text-[#9494A0] hover:text-[#F4F4F6]"
        >
          ← BACK TO SITE
        </Link>
      </div>

      {/* Quick Telemetry */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#222228] bg-[#121216] p-4">
          <p className="font-mono text-xs text-[#9494A0]">PUBLISHED / TOTAL POSTS</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#F4F4F6]">{posts.length}</p>
        </div>
        <div className="rounded-xl border border-[#222228] bg-[#121216] p-4">
          <p className="font-mono text-xs text-[#9494A0]">CONTACT MESSAGES</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#F4F4F6]">{messages.length}</p>
        </div>
        <div className="rounded-xl border border-[#222228] bg-[#121216] p-4">
          <p className="font-mono text-xs text-[#9494A0]">CV DOWNLOADS</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">{resumeCount}</p>
        </div>
      </div>

      {/* New Weekly Blog Post Form */}
      <div className="mt-10">
        <AdminPostForm />
      </div>

      {/* Recent Contact Messages */}
      <div className="mt-10">
        <h2 className="font-mono text-sm uppercase tracking-wider text-[#F4F4F6]">
          Recent Contact Messages ({messages.length})
        </h2>
        <div className="mt-4 space-y-3">
          {messages.length === 0 ? (
            <p className="text-sm text-[#9494A0]">No messages received yet.</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl border border-[#222228] bg-[#121216] p-4"
              >
                <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-[#9494A0]">
                  <span className="text-[#F4F4F6]">
                    {msg.name} ({msg.email})
                  </span>
                  <span>{formatDate(msg.createdAt)}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-emerald-400">{msg.subject}</p>
                <p className="mt-2 text-sm text-[#D4D4D8]">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
 export const instant = false;
