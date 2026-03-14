"use client";

import type { LucideIcon } from "lucide-react";

export interface TechCategoryData {
  title: string;
  icon: LucideIcon;
  items: string[];
}

interface TechCardProps {
  category: TechCategoryData;
}

export function TechCard({ category }: TechCardProps) {
  const Icon = category.icon;

  return (
    <div className="group h-full border-2 border-[#2a2a2a] bg-[#141414] p-5 transition-all hover:border-[#800020]">
      <div className="mb-4 flex items-center gap-3">
        <Icon className="h-4 w-4 shrink-0 text-[#800020]" />
        <h3 className="text-xs text-[#d4af37] group-hover:text-[#d4af37]">
          {category.title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="border border-[#444] bg-[#1a0a10] px-2 py-1 text-[8px] text-[#e0d0d0] transition-colors hover:border-[#800020] hover:text-white"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
