export function TechBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-[#222228] bg-[#16161C] px-2.5 py-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#32323C] hover:text-[#F4F4F6]">
      {label}
    </span>
  );
}
