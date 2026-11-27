import Image from "next/image";

export default function ToolVisual({ kind }: { kind: "level" | "pipeline" }) {
  if (kind === "level") {
    return (
      <Image src="/yaz0motobanner-transparent.png" alt="Yaz0moto, the NSMBU Deluxe level editor" width={1466} height={481} className="tool-banner" />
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
