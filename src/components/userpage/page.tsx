"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateUserPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "" });
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);

  // Safe trimming (no TypeScript warnings)
  const trimmedName = (form.name || "").trim();
  const trimmedEmail = (form.email || "").trim();

  const isNameValid = trimmedName.length >= 3;
  const isEmailValid = /[^@\s]+@[^@\s]+\.[^@\s]+/.test(trimmedEmail);

  const errors = {
    name:
      touched.name && !isNameValid ? "Name must be at least 3 characters." : "",
    email: touched.email && !isEmailValid ? "Enter a valid email address." : "",
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ name: true, email: true });
    if (!isNameValid || !isEmailValid) return;

    setSubmitting(true);

    await new Promise((res) => setTimeout(res, 600));

    const slug = encodeURIComponent(
      trimmedName.replace(/\s+/g, "-").toLowerCase()
    );
    router.push(`/user/${slug}`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-lg bg-card rounded-2xl shadow p-8">
        <h1 className="text-2xl font-semibold mb-2 text-foreground">
          Create a User
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          Fill in the user details below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAME */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              onBlur={() => setTouched({ ...touched, name: true })}
              placeholder="John Doe"
              className={`w-full rounded-lg border px-4 py-2 text-sm bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                errors.name
                  ? "border-destructive focus:ring-destructive/20"
                  : "border-border focus:ring-primary/20"
              }`}
            />
            {errors.name && (
              <p className="text-xs text-destructive mt-1">{errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              onBlur={() => setTouched({ ...touched, email: true })}
              placeholder="user@example.com"
              className={`w-full rounded-lg border px-4 py-2 text-sm bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                errors.email
                  ? "border-destructive focus:ring-destructive/20"
                  : "border-border focus:ring-primary/20"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-destructive mt-1">{errors.email}</p>
            )}
          </div>

          {/* BUTTONS */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!isNameValid || !isEmailValid || submitting}
              className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed ${
                isNameValid && isEmailValid && !submitting
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {submitting ? "Creating..." : "Create User"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForm({ name: "", email: "" });
                setTouched({});
              }}
              className="text-sm px-3 py-2 rounded-lg hover:bg-muted text-foreground"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
