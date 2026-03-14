"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b-2 border-[#2a2a2a] bg-[#0a0a0a]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#hero"
          className="text-xs text-[#d4af37] transition-opacity hover:opacity-80"
        >
          &gt; KK_
        </a>

        <div className="hidden gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[10px] text-[#ccc] transition-colors hover:text-[#d4af37]"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-[#ccc] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-[#2a2a2a] bg-[#0a0a0a] md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-[#1a1a1a] px-4 py-3 text-[10px] text-[#ccc] transition-colors hover:text-[#d4af37]"
            >
              &gt; {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
