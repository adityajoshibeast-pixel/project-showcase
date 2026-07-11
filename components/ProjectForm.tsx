"use client";

import { useState } from "react";
import Image from "next/image";
import type { IProject } from "@/models/Project";

type ProjectFormValues = {
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId: string;
  tags: string;
  link: string;
  featured: boolean;
};

const emptyForm: ProjectFormValues = {
  title: "",
  description: "",
  imageUrl: "",
  imagePublicId: "",
  tags: "",
  link: "",
  featured: false,
};

export default function ProjectForm({
  initialProject,
  onSaved,
  onCancel,
}: {
  initialProject?: IProject;
  onSaved: () => void;
  onCancel?: () => void;
}) {
  const [form, setForm] = useState<ProjectFormValues>(
    initialProject
      ? {
          title: initialProject.title,
          description: initialProject.description,
          imageUrl: initialProject.imageUrl,
          imagePublicId: initialProject.imagePublicId,
          tags: initialProject.tags.join(", "),
          link: initialProject.link,
          featured: initialProject.featured,
        }
      : emptyForm
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Image upload failed");
        setUploading(false);
        return;
      }

      setForm((f) => ({ ...f, imageUrl: data.url, imagePublicId: data.publicId }));
    } catch {
      setError("Image upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.imageUrl) {
      setError("Upload an image before saving.");
      return;
    }

    setSaving(true);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      imageUrl: form.imageUrl,
      imagePublicId: form.imagePublicId,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      link: form.link.trim(),
      featured: form.featured,
    };

    try {
      const url = initialProject ? `/api/projects/${initialProject._id}` : "/api/projects";
      const method = initialProject ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to save project");
        setSaving(false);
        return;
      }

      onSaved();
    } catch {
      setError("Failed to save project. Try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
          Title
        </label>
        <input
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
          maxLength={100}
          placeholder="Tehzeeb Dastarkhwan"
          className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-blueprint"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
          Description
        </label>
        <textarea
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          required
          maxLength={600}
          rows={3}
          placeholder="What the project does and what makes it interesting."
          className="w-full resize-none rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-blueprint"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
          Cover image
        </label>
        <div className="flex items-center gap-4">
          {form.imageUrl ? (
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-line">
              <Image src={form.imageUrl} alt="Preview" fill className="object-cover" />
            </div>
          ) : (
            <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-sm border border-dashed border-line font-mono text-[10px] text-ink/40">
              No image
            </div>
          )}
          <label className="cursor-pointer rounded-sm border border-line bg-white px-3 py-2 font-mono text-xs uppercase tracking-wide text-ink/70 hover:border-blueprint-dim">
            {uploading ? "Uploading..." : form.imageUrl ? "Replace" : "Upload"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
          Tags — comma separated
        </label>
        <input
          value={form.tags}
          onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
          placeholder="Next.js, MongoDB, Cloudinary, Groq AI"
          className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-blueprint"
        />
        <p className="mt-1 font-mono text-[11px] text-ink/40">
          Highlight what the project was built with.
        </p>
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
          Live link
        </label>
        <input
          type="url"
          value={form.link}
          onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
          required
          placeholder="https://your-project.vercel.app"
          className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-blueprint"
        />
      </div>

      <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-ink/60">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
          className="h-4 w-4 accent-blueprint"
        />
        Mark as featured
      </label>

      {error && (
        <p role="alert" className="rounded-sm bg-stamp/10 px-3 py-2 text-sm text-stamp">
          {error}
        </p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-sm bg-blueprint px-4 py-2 font-mono text-sm uppercase tracking-wide text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Saving..." : initialProject ? "Save changes" : "Add project"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm border border-line px-4 py-2 font-mono text-sm uppercase tracking-wide text-ink/60 hover:border-blueprint-dim"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
