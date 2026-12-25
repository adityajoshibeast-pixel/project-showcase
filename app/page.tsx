import { connectDB } from "@/lib/mongodb";
import Project, { IProject } from "@/models/Project";
import GalleryGrid from "@/components/GalleryGrid";

export const revalidate = 0;

// Returns null when the database can't be reached, so the page can show a
// friendly notice instead of crashing with a server error.
async function getProjects(): Promise<IProject[] | null> {
  try {
    await connectDB();
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
    // Serialize to plain objects so they can pass to a client component
    return JSON.parse(JSON.stringify(projects));
  } catch (error) {
    console.error("Failed to load projects:", error);
    return null;
  }
}

export default async function HomePage() {
  const loaded = await getProjects();
  const unavailable = loaded === null;
  const projects = loaded ?? [];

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
              A running catalog of things built and shipped
              {!unavailable && (
                <>
                  {" "}— {projects.length} {projects.length === 1 ? "entry" : "entries"} on
                  file
                </>
              )}
              . Click any card to open the live project.
            </p>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
          {unavailable ? (
            <div className="rounded-md border border-dashed border-line bg-white/60 px-6 py-16 text-center">
              <p className="font-display text-lg text-ink/70">
                The catalog is temporarily unavailable.
              </p>
              <p className="mt-1 font-mono text-sm text-ink/40">
                We couldn&apos;t reach the project database — please try again shortly.
              </p>
            </div>
          ) : (
            <GalleryGrid projects={projects} />
          )}
        </section>

        <footer className="border-t border-line px-6 py-6 text-center font-mono text-xs text-ink/40">
          Filed and maintained by hand.
        </footer>
      </div>
    </main>
  );
}
