"use client";

import { useState } from "react";
import { X, Info } from "lucide-react";

export default function DemoModeBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="flex items-start gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-700 dark:text-amber-300">
      <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
      <p className="flex-1">
        <span className="font-medium">Demo mode.</span> This is a portfolio
        build: payments, social OAuth, and email are mocked. The UI is fully
        interactive — feel free to create posts, workspaces, and accounts.
      </p>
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
