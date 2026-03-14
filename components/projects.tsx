"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProjectCard, type ProjectData } from "@/components/project-card";

const featuredProjects: ProjectData[] = [
  {
    title: "Event Lottery System",
    date: "Nov 2025",
    description:
      "Designed and built an Android application for managing fair event registrations using a lottery system.",
    bullets: [
      "Implemented a concurrency-safe lottery engine with automated waitlist promotion and real-time synchronization using Firebase.",
      "Built organizer tools including geolocation checks, QR validation, and CSV export while optimizing Firestore schemas for low-latency reads and writes.",
    ],
    tags: ["Kotlin", "Firebase", "Firestore", "Android MVVM", "Cloud Storage"],
    github: "https://github.com/asapkau",
  },
  {
    title: "SafeTalk AI – Crisis Response Simulation Platform",
    date: "Feb 2025 — Mar 2025",
    description:
      "Built an AI-powered training platform that simulates suicide-prevention crisis conversations for responders.",
    bullets: [
      "Developed a Django simulation engine capable of generating over 1,000 adaptive GPT-driven scenarios.",
      "Created analytics dashboards using React and D3.js to track responder performance and training outcomes.",
    ],
    tags: ["Python", "Django", "MongoDB", "React", "Redux", "D3.js", "OpenAI API"],
    github: "https://github.com/asapkau",
  },
  {
    title: "Grand Prix Winner Predictor",
    date: "Mar 2025 — Apr 2025",
    description:
      "Built a full-stack Formula 1 analytics platform that predicts race outcomes using historical race data and real-time weather conditions.",
    bullets: [
      "Designed a Python Flask backend pipeline processing over 3,000 race records and integrating data from BeautifulSoup web scraping and the OpenWeatherMap API.",
      "Implemented a machine learning model using scikit-learn and built a React interface for interactive race simulations.",
    ],
    tags: [
      "Python",
      "Flask",
      "PostgreSQL",
      "scikit-learn",
      "BeautifulSoup",
      "React",
      "Tailwind",
    ],
    github: "https://github.com/asapkau",
  },
  {
    title: "Ray Tracer",
    date: "Oct 2024 — Dec 2024",
    description:
      "Built a custom 3D renderer from scratch using ray tracing techniques to simulate reflections, shadows, and lighting without external graphics libraries.",
    bullets: [
      "Implemented vector math, ray-object intersection logic, and anti-aliasing.",
      "Rendered scenes to PPM image output using low-level file I/O.",
    ],
    tags: ["C", "Ray Tracing", "Computer Graphics", "Systems Programming"],
    github: "https://github.com/asapkau",
  },
];

const moreProjects: ProjectData[] = [
  {
    title: "Dynamic Graph Engine",
    date: "Oct 2024",
    description:
      "Built a memory-safe graph engine in C supporting dynamic node and edge updates for real-time relationship modeling and pathfinding.",
    bullets: [],
    tags: ["C", "Graph Algorithms", "Data Structures", "Memory Management"],
    github: "https://github.com/asapkau",
  },
  {
    title: "Carousel Data Structure",
    date: "Feb 2024",
    description:
      "Implemented a circular doubly linked list supporting cyclic iteration and constant-time insertions and deletions.",
    bullets: [],
    tags: ["Python", "Algorithms", "Data Structures"],
    github: "https://github.com/asapkau",
  },
  {
    title: "Disney+ Clone",
    date: "Dec 2023 — Jan 2024",
    description:
      "Built a streaming platform clone using React, Redux, and Firebase authentication with centralized state management and responsive UI.",
    bullets: [],
    tags: ["React", "Redux", "Firebase", "Firestore"],
    github: "https://github.com/asapkau",
  },
];

export function Projects() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-lg text-[#d4af37] md:text-2xl">
          &gt; projects
        </h2>
        <p className="mb-12 text-center text-[10px] text-[#888]">
          // things I&apos;ve built
        </p>

        {/* Featured Projects — 2 column grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} featured />
          ))}
        </div>

        {/* More Projects Toggle */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowMore(!showMore)}
            className="flex items-center gap-2 border-2 border-[#2a2a2a] bg-[#141414] px-6 py-3 text-[10px] text-[#d4af37] transition-all hover:border-[#800020]"
          >
            {showMore ? "Hide" : "More Projects"}
            <ChevronDown
              className={`h-3 w-3 transition-transform ${
                showMore ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* More Projects Grid */}
        {showMore && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {moreProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
