"use client";

import { DashboardChart } from "@/components/superadmin/dashboard-chart";

export default function SuperAdminDashboard() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <DashboardChart />
    </div>
  );
}
