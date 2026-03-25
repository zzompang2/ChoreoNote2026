const STAGE_WIDTH = 800;
const STAGE_HEIGHT = 500;

export function Stage() {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-lg border border-studio-border shadow-glow"
      style={{
        width: STAGE_WIDTH,
        height: STAGE_HEIGHT,
        backgroundColor: "#1a1a2e",
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
      role="img"
      aria-label="Stage floor, top-down view"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent" />
      <div className="absolute bottom-3 left-3 text-xs text-zinc-600">
        Stage · {STAGE_WIDTH}×{STAGE_HEIGHT}
      </div>
    </div>
  );
}
