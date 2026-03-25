export function Timeline() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-zinc-500">
        <span>Timeline</span>
        <span>Scrubber & keyframes later</span>
      </div>
      <div
        className="relative h-10 w-full rounded border border-studio-border bg-studio-bg"
        role="presentation"
      >
        <div
          className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]"
          aria-hidden
        />
      </div>
    </div>
  );
}
