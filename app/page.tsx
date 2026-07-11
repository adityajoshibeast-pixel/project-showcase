import { connectDB } from "@/lib/mongodb";
import Project, { IProject } from "@/models/Project";
import GalleryGrid from "@/components/GalleryGrid";

export const revalidate = 0;

async function getProjects(): Promise<IProject[]> {
  await connectDB();
  const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
  // Serialize to plain objects so they can pass to a client component
  return JSON.parse(JSON.stringify(projects));
}

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-blueprint bg-grid">
      <div className="min-h-screen bg-paper/95">
        <header className="border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blueprint">
              Drawer 01 — Live Builds
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Project Index
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60 sm:text-base">
              A running catalog of things built and shipped — {projects.length}{" "}
              {projects.length === 1 ? "entry" : "entries"} on file. Click any card to
              open the live project.
            </p>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
          <GalleryGrid projects={projects} />
        </section>

        <footer className="border-t border-line px-6 py-6 text-center font-mono text-xs text-ink/40">
          Filed and maintained by hand.
        </footer>
      </div>
    </main>
  );
}
