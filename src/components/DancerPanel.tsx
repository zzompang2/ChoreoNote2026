export function DancerPanel() {
  return (
    <aside
      className="flex w-64 shrink-0 flex-col border-r border-studio-border bg-studio-panel"
      aria-label="Dancer list"
    >
      <div className="border-b border-studio-border px-4 py-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Dancers
        </h2>
      </div>
      <div className="flex-1 overflow-auto p-3">
        <p className="text-sm text-zinc-500">
          No dancers yet. Add dancer controls will connect here.
        </p>
      </div>
      <div className="border-t border-studio-border p-3">
        <button
          type="button"
          disabled
          className="w-full rounded border border-studio-border bg-studio-bg px-3 py-2 text-sm text-zinc-500 opacity-60"
        >
          Add Dancer
        </button>
      </div>
    </aside>
  );
}
