"use client";

import { cn } from "@/lib/utils";
import { DitheringShader } from "./dithering-shader";

interface Wave1Props {
  className?: string;
}

export function Wave1({ className = "" }: Wave1Props) {
  return (
    <div className={cn("relative flex h-full w-full flex-col items-center justify-center overflow-hidden", className)}>
      <DitheringShader
        shape="wave"
        type="8x8"
        colorBack="#000000"
        colorFront="#ffffff"
        pxSize={4}
        speed={0.6}
      />
      <span className="pointer-events-none absolute z-10 text-center text-7xl font-semibold tracking-tighter text-white">
        Wave
      </span>
    </div>
  );
}
