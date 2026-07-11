import Image from "next/image";
import TagBadge from "./TagBadge";
import type { IProject } from "@/models/Project";

export default function ProjectCard({ project }: { project: IProject }) {
  const dateLabel = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-md border border-line bg-white transition-transform hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="card-perforation-track">
        <div className="card-perforation" />
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-chip">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute right-2 top-2 rounded-sm bg-stamp px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight text-ink">
            {project.title}
          </h3>
          <span className="whitespace-nowrap font-mono text-[11px] text-ink/40">
            {dateLabel}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-ink/70">{project.description}</p>

        {project.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {project.tags.map((tag) => (
              <TagBadge key={tag} label={tag} />
            ))}
          </div>
        )}

        <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-blueprint group-hover:underline">
          Open project →
        </span>
      </div>
    </a>
  );
}
