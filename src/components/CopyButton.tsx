"use client";

import { useState } from "react";

export default function CopyButton({ value, label }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked — the code is still visible to copy manually.
    }
  }

  return (
    <button type="button" className={`copy-btn${copied ? " is-copied" : ""}`} onClick={copy} aria-label={`Copy ${label ?? value}`}>
      <code>{label ?? value}</code>
      <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
    </button>
  );
}
