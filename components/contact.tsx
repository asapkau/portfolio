"use client";

import { Github, Linkedin, Mail, Send } from "lucide-react";

const socials = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:kaustubhkhilari@gmail.com",
    text: "kaustubhkhilari@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/asapkau",
    text: "github.com/asapkau",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kvstubh/",
    text: "linkedin.com/in/kvstubh",
  },
];

export function Contact() {
  return (
    <section id="contact" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-center text-lg text-[#d4af37] md:text-2xl">
          &gt; contact
        </h2>
        <p className="mb-12 text-center text-[10px] text-[#888]">
          // let&apos;s connect
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border-2 border-[#2a2a2a] bg-[#141414] p-4 transition-all hover:border-[#800020]"
              >
                <s.icon className="h-5 w-5 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-[10px] text-[#999]">{s.label}</p>
                  <p className="text-[8px] text-white md:text-[10px]">
                    {s.text}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <form
            className="flex flex-col gap-4 border-2 border-[#2a2a2a] bg-[#141414] p-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-[8px] text-[#999]"
              >
                // name
              </label>
              <input
                id="name"
                type="text"
                className="w-full border-2 border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 font-pixel text-[10px] text-white outline-none focus:border-[#800020]"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-[8px] text-[#999]"
              >
                // email
              </label>
              <input
                id="email"
                type="email"
                className="w-full border-2 border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 font-pixel text-[10px] text-white outline-none focus:border-[#800020]"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-[8px] text-[#999]"
              >
                // message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full resize-none border-2 border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 font-pixel text-[10px] text-white outline-none focus:border-[#800020]"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 border-2 border-[#800020] bg-[#800020] px-4 py-2 text-[10px] text-white transition-colors hover:bg-transparent"
            >
              <Send className="h-3 w-3" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
