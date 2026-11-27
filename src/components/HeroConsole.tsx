"use client";

import { useState } from "react";
import SwitchOLED, { type Colorway } from "./SwitchOLED";

const options: { id: Colorway; label: string }[] = [
  { id: "white", label: "OLED White" },
  { id: "neon", label: "Neon" },
  { id: "red", label: "Mario Red" },
];

export default function HeroConsole() {
  const [colorway, setColorway] = useState<Colorway>("white");

  return (
    <div className="hero-console">
      <SwitchOLED colorway={colorway} />
      <div className="swatches" role="radiogroup" aria-label="Joy-Con colors">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={colorway === o.id}
            className={`swatch swatch-${o.id}`}
            onClick={() => setColorway(o.id)}
          >
            <span className="swatch-chip" aria-hidden="true" />
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
