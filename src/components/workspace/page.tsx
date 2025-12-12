"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function WorkspacePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const trimmed = name.trim();
  const isValid = trimmed.length >= 3 && trimmed.length <= 50;
  const error =
    !isValid && touched ? "Workspace name must be 3–50 characters." : "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;
    setSubmitting(true);

    // Fake API delay — replace with your real API call
    await new Promise((r) => setTimeout(r, 700));

    // Example: after creating workspace, navigate to workspace dashboard
    // Here we encode the name to make a friendly-ish slug. In real app use server id.
    const slug = encodeURIComponent(trimmed.replace(/\s+/g, "-").toLowerCase());
    router.push(`/workspace/${slug}`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-xl bg-card rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-semibold mb-2 text-foreground">
          Create a workspace
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          Give your workspace a name — teammates will see this.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="workspaceName"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Workspace name
            </label>
            <input
              id="workspaceName"
              name="workspaceName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="e.g. Marketing Team"
              aria-invalid={!isValid}
              aria-describedby={
                error ? "workspaceName-error" : "workspaceName-help"
              }
              className={`block w-full rounded-lg border px-4 py-2 text-sm bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                error
                  ? "border-destructive focus:ring-destructive/20"
                  : "border-border focus:ring-primary/20"
              }`}
            />

            <p
              id="workspaceName-help"
              className="mt-2 text-xs text-muted-foreground"
            >
              3–50 characters. Use a clear, descriptive name.
            </p>
            {error && (
              <p
                id="workspaceName-error"
                className="mt-2 text-xs text-destructive"
              >
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={!isValid || submitting}
              className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed ${
                isValid && !submitting
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {submitting ? "Creating..." : "Create workspace"}
            </button>

            <button
              type="button"
              onClick={() => {
                setName("");
                setTouched(false);
              }}
              className="text-sm px-3 py-2 rounded-lg hover:bg-muted text-foreground"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 text-xs text-muted-foreground">
            This is a client-side example using the Next.js app router. Replace
            the fake delay in <code>handleSubmit</code> with a real API call to
            create and persist a workspace server-side.
          </div>
        </form>
      </div>
    </main>
  );
}
