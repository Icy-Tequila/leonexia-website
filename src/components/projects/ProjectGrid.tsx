"use client";

import { useState } from "react";
import { work } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const filters = ["All", "Systems", "Web", "Design"] as const;

export function ProjectGrid({ heading }: { heading: React.ReactNode }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        {heading}
        <div role="group" aria-label="Show projects of one kind" className="flex flex-wrap gap-2.5">
          {filters.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
              className={`h-10 cursor-pointer rounded-full border border-deep/15 px-4 text-[13px] sm:h-11 sm:px-5 sm:text-sm font-medium transition ${filter === name ? "bg-ink text-white" : "bg-white/70 text-body"}`}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid gap-x-10 gap-y-10 md:gap-y-14 md:grid-cols-2 lg:mt-16">
        {work.filter((project) => filter === "All" || project.category === filter).map((project) => (
          <li key={project.name}><ProjectCard project={project} /></li>
        ))}
      </ul>
    </>
  );
}
