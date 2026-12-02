"use client";

import { Download } from "lucide-react";
import { logResumeDownload } from "@/actions/resume";

interface ResumeButtonProps {
  source: string;
  variant?: "primary" | "outline";
  compactOnMobile?: boolean;
}

export function ResumeButton({
  source,
  variant = "primary",
  compactOnMobile = false,
}: ResumeButtonProps) {
  const handleDownload = async () => {
    await logResumeDownload(source);
  };

  const styles =
    variant === "primary"
      ? "bg-contrast-bg text-contrast-fg hover:bg-contrast-hover font-medium"
      : "border border-line-strong bg-surface text-ink shadow-[var(--shadow-card)] hover:border-accent hover:bg-accent hover:text-accent-fg hover:shadow-[var(--shadow-card-hover)] dark:hover:bg-surface-hover dark:hover:text-ink dark:hover:border-ink-subtle";

  const sizing = compactOnMobile
    ? "px-2.5 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm"
    : "px-4 py-2.5 text-sm";

  return (
    <a
      href="/resumee.pdf"
      download="Senior_FullStack_Engineer_Resume.pdf"
      onClick={handleDownload}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg transition-all duration-200 sm:gap-2 ${sizing} ${styles}`}
    >
      <Download className="h-4 w-4" />
      <span>
        {compactOnMobile ? (
          <>
            <span className="hidden min-[380px]:inline">Download </span>CV
          </>
        ) : (
          "Download CV"
        )}
      </span>
    </a>
  );
}
