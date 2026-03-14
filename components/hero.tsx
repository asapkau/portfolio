"use client";

import { DitheringShader } from "@/components/ui/dithering-shader";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen overflow-hidden"
    >
      <DitheringShader
        shape="wave"
        type="8x8"
        colorBack="#0a0a0a"
        colorFront="#800020"
        pxSize={4}
        speed={0.6}
        className="absolute top-0 left-0 z-0 h-full w-full"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="text-7xl font-bold tracking-tighter text-white md:text-9xl">
          Kaustubh Khilari
        </h1>

        <p className="mt-4 text-xl text-[#f5c6d0]">
          Software Engineer
        </p>

        <p className="mt-4 max-w-xl text-[#d4a0ac]">
          Building clean code, scalable systems, and creative digital
          experiences.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="border-2 border-white bg-white px-6 py-3 text-[#800020] transition-colors hover:bg-transparent hover:text-white"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border-2 border-white px-6 py-3 text-white transition-colors hover:bg-white hover:text-[#800020]"
          >
            Contact Me
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
