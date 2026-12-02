export function TechBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-badge px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink">
      {label}
    </span>
  );
}
