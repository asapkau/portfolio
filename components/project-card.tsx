"use client";

import { Github, ExternalLink } from "lucide-react";

export interface ProjectData {
  title: string;
  date: string;
  description: string;
  bullets: string[];
  tags: string[];
  github?: string;
  demo?: string;
}

interface ProjectCardProps {
  project: ProjectData;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div
      className={`group border-2 border-[#2a2a2a] bg-[#141414] transition-all hover:border-[#800020] ${
        featured ? "p-6 md:p-8" : "p-5"
      }`}
    >
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <h3
            className={`text-white group-hover:text-[#d4af37] ${
              featured ? "text-sm md:text-base" : "text-xs"
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-1 text-[#666] ${
              featured ? "text-[9px]" : "text-[8px]"
            }`}
          >
            {project.date}
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#999] transition-colors hover:text-white"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <Github className={featured ? "h-5 w-5" : "h-4 w-4"} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#999] transition-colors hover:text-white"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink className={featured ? "h-5 w-5" : "h-4 w-4"} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className={`mb-3 leading-relaxed text-[#bbb] ${
          featured ? "text-[9px] md:text-[10px]" : "text-[8px] md:text-[9px]"
        }`}
      >
        {project.description}
      </p>

      {/* Bullets */}
      {featured && project.bullets.length > 0 && (
        <ul className="mb-4 flex flex-col gap-1.5">
          {project.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-2 text-[8px] leading-relaxed text-[#999] md:text-[9px]"
            >
              <span className="mt-0.5 shrink-0 text-[#800020]">&gt;</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`border border-[#800020] bg-[#1a0a10] text-[#d4af37] ${
              featured
                ? "px-2 py-0.5 text-[7px] md:text-[8px]"
                : "px-2 py-0.5 text-[7px]"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
