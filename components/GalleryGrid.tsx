"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import type { IProject } from "@/models/Project";

export default function GalleryGrid({ projects }: { projects: IProject[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag]);

  if (projects.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line bg-white/60 px-6 py-16 text-center">
        <p className="font-display text-lg text-ink/70">The catalog is empty, for now.</p>
        <p className="mt-1 font-mono text-sm text-ink/40">
          Nothing filed yet — check back soon.
        </p>
      </div>
    );
  }

  return (
    <div>
      {allTags.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-wide transition-colors ${
              activeTag === null
                ? "border-blueprint bg-blueprint text-white"
                : "border-line bg-white text-ink/60 hover:border-blueprint-dim"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-wide transition-colors ${
                activeTag === tag
                  ? "border-blueprint bg-blueprint text-white"
                  : "border-line bg-white text-ink/60 hover:border-blueprint-dim"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {visibleProjects.length === 0 ? (
        <div className="rounded-md border border-dashed border-line bg-white/60 px-6 py-16 text-center">
          <p className="font-display text-lg text-ink/70">Nothing filed under this tag yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
