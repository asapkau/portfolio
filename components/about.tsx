"use client";

import Image from "next/image";

export function About() {
  return (
    <section id="about" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-lg text-[#d4af37] md:text-2xl">
          &gt; about_me
        </h2>

        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">
          <div className="h-56 w-56 shrink-0 overflow-hidden border-2 border-[#800020] md:h-64 md:w-64">
            <Image
              src="/kaustubh.jpg"
              alt="Kaustubh Khilari"
              width={256}
              height={256}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1 border-2 border-[#333] bg-[#141414] p-6">
            <p className="text-[10px] leading-relaxed text-[#ccc] md:text-xs">
              Hey! I&apos;m Kaustubh — a software engineer passionate about
              building things that live on the internet. I love working across
              the full stack, from crafting clean UIs to designing scalable
              backend systems. Currently exploring systems design, open source,
              and everything in between.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
