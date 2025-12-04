"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function WorkspacePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const trimmed = name.trim();
  const isValid = trimmed.length >= 3 && trimmed.length <= 50;
  const error = !isValid && touched ? "Workspace name must be 3–50 characters." : "";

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
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-semibold mb-2">Create a workspace</h1>
        <p className="text-sm text-gray-500 mb-6">Give your workspace a name — teammates will see this.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="workspaceName" className="block text-sm font-medium text-gray-700 mb-2">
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
              aria-describedby={error ? "workspaceName-error" : "workspaceName-help"}
              className={`block w-full rounded-lg border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                error ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-blue-200"
              }`}
            />

            <p id="workspaceName-help" className="mt-2 text-xs text-gray-500">
              3–50 characters. Use a clear, descriptive name.
            </p>
            {error && (
              <p id="workspaceName-error" className="mt-2 text-xs text-red-600">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={!isValid || submitting}
              className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed ${
                isValid && !submitting ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-700"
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
              className="text-sm px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 text-xs text-gray-400">
            This is a client-side example using the Next.js app router. Replace the fake delay in <code>handleSubmit</code> with a real API
            call to create and persist a workspace server-side.
          </div>
        </form>
      </div>
    </main>
  );
}
