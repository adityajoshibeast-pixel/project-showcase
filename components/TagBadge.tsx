export default function TagBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-line bg-chip px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-ink/70">
      {label}
    </span>
  );
}
