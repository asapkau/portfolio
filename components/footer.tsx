import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#2a2a2a] px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
        <div className="flex gap-4">
          <a
            href="https://github.com/asapkau"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999] transition-colors hover:text-[#d4af37]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/kvstubh/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999] transition-colors hover:text-[#d4af37]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:kaustubhkhilari@gmail.com"
            className="text-[#999] transition-colors hover:text-[#d4af37]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
        <p className="text-[8px] text-[#666]">
          &gt; built with pixels &amp; code by Kaustubh Khilari
        </p>
      </div>
    </footer>
  );
}
