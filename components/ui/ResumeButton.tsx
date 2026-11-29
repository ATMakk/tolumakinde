"use client";

import { Download } from "lucide-react";
import { logResumeDownload } from "@/actions/resume";

interface ResumeButtonProps {
  source: string;
  variant?: "primary" | "outline";
}

export function ResumeButton({ source, variant = "primary" }: ResumeButtonProps) {
  const handleDownload = async () => {
    await logResumeDownload(source);
  };

  const styles =
    variant === "primary"
      ? "bg-[#F4F4F6] text-[#0A0A0C] hover:bg-white font-medium"
      : "border border-[#27272F] bg-[#121216] text-[#F4F4F6] hover:border-[#3F3F4B] hover:bg-[#18181E]";

  return (
    <a
      href="/resumee.pdf"
      download="Senior_FullStack_Engineer_Resume.pdf"
      onClick={handleDownload}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm transition-all ${styles}`}
    >
      <Download className="h-4 w-4" />
      <span>Download CV</span>
    </a>
  );
}
