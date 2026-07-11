"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-blueprint bg-grid px-6">
      <div className="w-full max-w-sm rounded-md border border-line bg-paper p-8 shadow-xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blueprint">
          Admin Access
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink">
          Sign in to the catalog
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          Enter the admin password to add or edit projects.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="password" className="mb-1 block font-mono text-xs uppercase tracking-wide text-ink/60">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-blueprint"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-sm bg-stamp/10 px-3 py-2 text-sm text-stamp">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-sm bg-blueprint px-4 py-2 font-mono text-sm uppercase tracking-wide text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Checking..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
