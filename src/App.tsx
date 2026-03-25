import { DancerPanel } from "./components/DancerPanel";
import { Stage } from "./components/Stage";
import { Timeline } from "./components/Timeline";
import { TransportBar } from "./components/TransportBar";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-studio-bg font-mono text-zinc-200">
      <header className="flex shrink-0 flex-wrap items-center gap-4 border-b border-studio-border bg-studio-panel px-4 py-3">
        <h1 className="text-sm font-medium tracking-tight text-white">
          Untitled project
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled
            className="rounded border border-studio-border bg-studio-bg px-3 py-1.5 text-xs text-zinc-500"
          >
            Save JSON
          </button>
          <button
            type="button"
            disabled
            className="rounded border border-studio-border bg-studio-bg px-3 py-1.5 text-xs text-zinc-500"
          >
            Load JSON
          </button>
        </div>
        <span className="ml-auto truncate text-xs text-zinc-500">
          No audio file
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        <DancerPanel />
        <main className="flex min-w-0 flex-1 items-center justify-center overflow-auto p-6">
          <Stage />
        </main>
      </div>

      <footer className="shrink-0 border-t border-studio-border bg-studio-panel px-4 py-3">
        <div className="mx-auto max-w-6xl space-y-3">
          <TransportBar />
          <Timeline />
        </div>
      </footer>
    </div>
  );
}
