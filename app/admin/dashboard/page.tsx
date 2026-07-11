"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ProjectForm from "@/components/ProjectForm";
import TagBadge from "@/components/TagBadge";
import type { IProject } from "@/models/Project";

type ViewState = { mode: "list" } | { mode: "add" } | { mode: "edit"; project: IProject };

export default function AdminDashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState>({ mode: "list" });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data.projects || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  async function handleDelete(id: string) {
    if (!confirm("Remove this project from the catalog? This can't be undone.")) return;
    setDeletingId(id);
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    setDeletingId(null);
    loadProjects();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blueprint">
              Admin
            </p>
            <h1 className="font-display text-2xl font-bold text-ink">Manage the catalog</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="font-mono text-xs uppercase tracking-wide text-ink/50 hover:text-blueprint"
            >
              View public page
            </a>
            <button
              onClick={handleLogout}
              className="rounded-sm border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-ink/60 hover:border-stamp hover:text-stamp"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {view.mode === "list" && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="font-mono text-sm text-ink/50">
                {projects.length} {projects.length === 1 ? "project" : "projects"} on file
              </p>
              <button
                onClick={() => setView({ mode: "add" })}
                className="rounded-sm bg-blueprint px-4 py-2 font-mono text-sm uppercase tracking-wide text-white hover:opacity-90"
              >
                + Add project
              </button>
            </div>

            {loading ? (
              <p className="font-mono text-sm text-ink/40">Loading...</p>
            ) : projects.length === 0 ? (
              <div className="rounded-md border border-dashed border-line bg-white px-6 py-16 text-center">
                <p className="font-display text-lg text-ink/70">No projects yet.</p>
                <p className="mt-1 font-mono text-sm text-ink/40">
                  Add your first one to populate the public catalog.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {projects.map((project) => (
                  <div
                    key={project._id}
                    className="flex flex-col gap-4 rounded-md border border-line bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-line">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-semibold text-ink">{project.title}</h3>
                        {project.featured && (
                          <span className="rounded-sm bg-stamp/10 px-1.5 py-0.5 font-mono text-[10px] uppercase text-stamp">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-sm text-ink/60">
                        {project.description}
                      </p>
                      {project.tags.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <TagBadge key={tag} label={tag} />
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => setView({ mode: "edit", project })}
                        className="rounded-sm border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-ink/60 hover:border-blueprint-dim"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(project._id)}
                        disabled={deletingId === project._id}
                        className="rounded-sm border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-ink/60 hover:border-stamp hover:text-stamp disabled:opacity-50"
                      >
                        {deletingId === project._id ? "Removing..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {view.mode === "add" && (
          <div className="max-w-xl rounded-md border border-line bg-white p-6">
            <h2 className="mb-4 font-display text-xl font-semibold text-ink">Add a project</h2>
            <ProjectForm
              onSaved={() => {
                setView({ mode: "list" });
                loadProjects();
              }}
              onCancel={() => setView({ mode: "list" })}
            />
          </div>
        )}

        {view.mode === "edit" && (
          <div className="max-w-xl rounded-md border border-line bg-white p-6">
            <h2 className="mb-4 font-display text-xl font-semibold text-ink">Edit project</h2>
            <ProjectForm
              initialProject={view.project}
              onSaved={() => {
                setView({ mode: "list" });
                loadProjects();
              }}
              onCancel={() => setView({ mode: "list" })}
            />
          </div>
        )}
      </section>
    </main>
  );
}
