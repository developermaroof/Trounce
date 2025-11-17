import { Loading } from "@/components/shared/loading";
import React from "react";

export default function DashboardLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-muted/80">
      <Loading className="h-16 w-16 text-foreground" />
    </div>
  );
}
