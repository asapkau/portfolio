"use client";

import {
  Code,
  Server,
  Monitor,
  Database,
  Cloud,
  BrainCircuit,
  Blocks,
} from "lucide-react";
import { TechCard, type TechCategoryData } from "@/components/tech-card";

const categories: TechCategoryData[] = [
  {
    title: "Languages",
    icon: Code,
    items: ["Java", "Python", "Go", "C", "JavaScript", "SQL"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    items: ["Flask", "Node.js", "Spring Boot", "REST APIs"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    items: ["React", "Tailwind CSS", "Redux"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "Firestore", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: ["Docker", "AWS (EC2, S3)", "Git", "CI/CD"],
  },
  {
    title: "ML & Data",
    icon: BrainCircuit,
    items: [
      "scikit-learn",
      "Data Analysis",
      "Data Visualization",
      "Feature Engineering",
    ],
  },
  {
    title: "Systems & Concepts",
    icon: Blocks,
    items: [
      "Data Structures & Algorithms",
      "Distributed Systems",
      "Object-Oriented Design",
      "Software Development Lifecycle",
    ],
  },
];

export function TechStack() {
  return (
    <section id="tech-stack" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-lg text-[#d4af37] md:text-2xl">
          &gt; tech_stack
        </h2>
        <p className="mb-12 text-center text-[10px] text-[#888]">
          // tools I work with
        </p>

        <div className="mx-auto grid max-w-fit grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.slice(0, 4).map((cat) => (
            <div key={cat.title} className="w-40 md:w-48">
              <TechCard category={cat} />
            </div>
          ))}
        </div>
        <div className="mx-auto mt-4 flex max-w-fit justify-center gap-4 md:mt-6 md:gap-6">
          {categories.slice(4).map((cat) => (
            <div key={cat.title} className="w-40 md:w-48">
              <TechCard category={cat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
