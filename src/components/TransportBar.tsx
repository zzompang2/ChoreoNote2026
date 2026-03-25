export function TransportBar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1 rounded border border-studio-border bg-studio-bg/80 p-1">
        <button
          type="button"
          disabled
          className="rounded px-3 py-1.5 text-xs font-medium text-zinc-500"
          aria-label="Play"
        >
          Play
        </button>
        <button
          type="button"
          disabled
          className="rounded px-3 py-1.5 text-xs font-medium text-zinc-500"
          aria-label="Pause"
        >
          Pause
        </button>
        <button
          type="button"
          disabled
          className="rounded px-3 py-1.5 text-xs font-medium text-zinc-500"
          aria-label="Stop"
        >
          Stop
        </button>
      </div>
      <label className="flex cursor-not-allowed items-center gap-2 text-xs text-zinc-500">
        <input type="checkbox" disabled className="rounded border-studio-border" />
        Loop
      </label>
      <span className="ml-auto font-mono text-xs tabular-nums text-zinc-500">
        0:00 / 0:00
      </span>
    </div>
  );
}
