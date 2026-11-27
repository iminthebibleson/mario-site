const LEVEL = [
  "............",
  "............",
  "...B?B?B....",
  "............",
  "....c.c...PP",
  "GGGGGGGGGGGG",
];
const MAP: Record<string, string> = { ".": "e", B: "b", "?": "q", P: "p", c: "c", G: "g" };

export default function ToolVisual({ kind }: { kind: "level" | "pipeline" }) {
  if (kind === "level") {
    let n = 0;
    return (
      <div className="level-grid" aria-hidden="true">
        <span className="level-label">COURSE 01 · WORLD 1-1</span>
        {LEVEL.join("").split("").map((ch, i) => {
          const type = MAP[ch] ?? "e";
          const delay = type === "e" ? 0 : n++ * 45;
          return (
            <span key={i} className={`tile ${type}`} style={{ animationDelay: `${delay}ms` }}>
              {type === "q" ? "?" : null}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div className="pipeline" aria-hidden="true">
      <div className="pipe-node"><span className="icon">{"</>"}</span><strong>Code</strong><small>custom ideas</small></div>
      <span className="pipe-link" />
      <div className="pipe-node is-hot"><span className="icon">✳</span><strong>Build</strong><small>SweetDX</small></div>
      <span className="pipe-link" />
      <div className="pipe-node"><span className="icon">✓</span><strong>Test</strong><small>Switch + emulators</small></div>
    </div>
  );
}
