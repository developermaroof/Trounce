"use client";

import { useState } from "react";
import { X, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function DemoModeBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="flex flex-wrap items-start gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-700 dark:text-amber-300">
      <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
      <p className="flex-1 min-w-[200px]">
        <span className="font-medium">Demo mode.</span> Payments, social OAuth,
        and email are mocked. The UI is fully interactive — create posts,
        workspaces, and accounts freely.
      </p>
      <Link
        href="/superadminlogin"
        className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-xs font-medium hover:bg-amber-500/20"
      >
        <ShieldCheck className="h-3.5 w-3.5" />
        Try superadmin
      </Link>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="rounded p-0.5 hover:bg-amber-500/20"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
