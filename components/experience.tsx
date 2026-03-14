"use client";

import Image from "next/image";

interface ExperienceEntry {
  company: string;
  team?: string;
  role: string;
  location?: string;
  date: string;
  description: string;
  bullets: string[];
  tags: string[];
  logo: string;
}

const experiences: ExperienceEntry[] = [
  {
    company: "Activision Blizzard",
    team: "Demonware",
    role: "Software Development Engineer Intern",
    location: "Vancouver",
    date: "May 2026 — Dec 2026",
    description:
      "Working on backend infrastructure powering large-scale multiplayer game services.",
    bullets: [
      "Developing backend services in Python that support scalable online game infrastructure.",
      "Contributing to systems handling player services, telemetry pipelines, and backend reliability.",
      "Collaborating with platform and gameplay engineers to improve distributed service performance.",
    ],
    tags: ["Python", "Distributed Systems", "Backend Services", "Game Infrastructure"],
    logo: "/logos/activision.svg",
  },
  {
    company: "GBM (IBM)",
    role: "Software Developer Intern",
    date: "May 2025 — Aug 2025",
    description:
      "Built distributed backend infrastructure to automate engineering workflows across internal testing pipelines.",
    bullets: [
      "Engineered a backend platform using Python, Flask, Docker, AWS, and SQL that orchestrated test-case scheduling across 6+ engineering pipelines.",
      "Designed scalable job-processing services supporting 50–100 concurrent executions.",
      "Developed analytics and benchmarking dashboards used by 20+ engineers.",
    ],
    tags: ["Python", "Flask", "Docker", "AWS", "SQL", "Distributed Systems"],
    logo: "/logos/gbm.png",
  },
  {
    company: "Space Exploration Alberta Robotics",
    role: "Full-Stack Developer Intern",
    date: "Sep 2024 — May 2025",
    description:
      "Developed mission-critical software used during rover field tests and telemetry monitoring.",
    bullets: [
      "Built a real-time telemetry dashboard using React and Node.js that monitored data from 12+ rover subsystems.",
      "Designed containerized backend services with Docker and AWS for reliable data ingestion during high-load testing.",
      "Implemented automated UI testing that reduced manual QA effort by 50%.",
    ],
    tags: ["React", "Node.js", "AWS", "Docker", "Firestore", "Jest"],
    logo: "/logos/spear.webp",
  },
  {
    company: "Schneider Electric",
    role: "Software Engineer Intern",
    date: "Summer 2024",
    description:
      "Worked on industrial automation software and production optimization systems.",
    bullets: [
      "Optimized automation scripts and PLC control logic to reduce production cycle time by 30%.",
      "Built an OCR pipeline using Python and OpenCV that automated structured document processing.",
      "Improved reliability of legacy automation tools through validation testing and modular design.",
    ],
    tags: ["Python", "OpenCV", "PLC Automation", "Industrial Systems"],
    logo: "/logos/schneider.png",
  },
];

function ExperienceCard({ exp, index }: { exp: ExperienceEntry; index: number }) {
  return (
    <div className="relative flex flex-col md:flex-row">
      {/* Timeline dot */}
      <div className="absolute left-4 top-8 z-10 h-3 w-3 -translate-x-1/2 border-2 border-[#d4af37] bg-[#0a0a0a] md:left-8" />

      {/* Card */}
      <div className="ml-10 w-full md:ml-16">
        <div className="group border-2 border-[#2a2a2a] bg-[#141414] p-6 transition-all hover:border-[#800020]">
          {/* Header: Logo + Company + Role + Date */}
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={exp.logo}
                alt={`${exp.company} logo`}
                width={44}
                height={44}
                className="hidden h-10 w-10 shrink-0 rounded-none object-contain sm:block"
              />
              <div>
                <h3 className="text-xs text-white group-hover:text-[#d4af37]">
                  {exp.company}
                  {exp.team && (
                    <span className="text-[#999]"> — {exp.team}</span>
                  )}
                </h3>
                <p className="mt-1 text-[10px] text-[#ccc]">{exp.role}</p>
                {exp.location && (
                  <p className="mt-0.5 text-[8px] text-[#666]">{exp.location}</p>
                )}
              </div>
            </div>
            <p className="shrink-0 text-[8px] text-[#d4af37] sm:text-right">
              {exp.date}
            </p>
          </div>

          {/* Description */}
          <p className="mb-3 text-[9px] leading-relaxed text-[#bbb] md:text-[10px]">
            {exp.description}
          </p>

          {/* Bullets */}
          <ul className="mb-4 flex flex-col gap-1.5">
            {exp.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex gap-2 text-[8px] leading-relaxed text-[#999] md:text-[9px]"
              >
                <span className="mt-0.5 shrink-0 text-[#800020]">&gt;</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {exp.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#800020] bg-[#1a0a10] px-2 py-0.5 text-[7px] text-[#d4af37]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-center text-lg text-[#d4af37] md:text-2xl">
          &gt; experience
        </h2>
        <p className="mb-12 text-center text-[10px] text-[#888]">
          // where I&apos;ve worked
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-[#800020]/50 md:left-8" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.company} exp={exp} index={i} />
            ))}
          </div>

          {/* Timeline end dot */}
          <div className="absolute bottom-0 left-4 h-3 w-3 -translate-x-1/2 border-2 border-[#800020] bg-[#0a0a0a] md:left-8" />
        </div>
      </div>
    </section>
  );
}
