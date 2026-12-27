"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { useTheme } from "next-themes";
import { Bar } from "react-chartjs-2";
import { Skeleton } from "@/components/ui/skeleton";
import { useCalendarPosts } from "@/app/(dashboard)/calendar/services/calendar-posts.service";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const PLATFORMS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  twitter: "Twitter",
};

export function PostsPerPlatformChart({ workspaceId }: { workspaceId: string }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const now = new Date();
  const { data: posts, isError } = useCalendarPosts({
    workspaceId,
    month: now.getMonth(),
    year: now.getFullYear(),
  });

  if (isError) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        Failed to load posts
      </p>
    );
  }
  if (!posts) return <Skeleton className="h-[300px] w-full" />;
  if (posts.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No posts this month yet.
      </p>
    );
  }

  const counts = new Map(Object.values(PLATFORMS).map((name) => [name, 0]));
  posts.forEach((post) => {
    const name = PLATFORMS[post.platform?.toLowerCase()] ?? "Other";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  });
  const entries = [...counts];

  // Canvas can't read the CSS theme variables, so the colors are set here.
  const textColor = isDark ? "#d4d4d4" : "#404040";
  const barColor = isDark ? "#8c5cff" : "#7033ff";

  return (
    <div className="relative h-[300px]">
      <Bar
        role="img"
        aria-label={`Posts this month: ${entries
          .map(([name, count]) => `${name} ${count}`)
          .join(", ")}`}
        data={{
          // The count sits under each name, so no hover is needed on phones.
          labels: entries.map(([name, count]) => [name, String(count)]),
          datasets: [
            {
              label: "Posts",
              data: entries.map(([, count]) => count),
              backgroundColor: barColor,
              borderRadius: 6,
              maxBarThickness: 64,
            },
          ],
        }}
        options={{
          animation: false,
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            tooltip: {
              callbacks: { title: ([item]) => entries[item.dataIndex][0] },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: textColor } },
            y: {
              beginAtZero: true,
              grid: { color: isDark ? "#ffffff1a" : "#0000001a" },
              ticks: { color: textColor, precision: 0 },
            },
          },
        }}
      />
    </div>
  );
}
