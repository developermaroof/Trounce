import { useQuery } from "@tanstack/react-query";
import { getWorkspaceMonthlyPosts } from "@/routes/posts.api";
import { Post } from "@/routes/posts.api";

interface UseCalendarPostsProps {
  workspaceId: string;
  month: number;
  year: number;
  enabled?: boolean;
}

export const useCalendarPosts = ({
  workspaceId,
  month,
  year,
  enabled = true,
}: UseCalendarPostsProps) => {
  return useQuery({
    queryKey: ["calendarPosts", workspaceId, month, year],
    queryFn: async () => {
      const response = await getWorkspaceMonthlyPosts({
        workspaceId,
        month: month + 1, // API expects 1-12, but Date.getMonth() returns 0-11
        year,
      });
      return response.data;
    },
    enabled: enabled && !!workspaceId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};

// Helper function to group posts by date
export const groupPostsByDate = (posts: Post[]): Record<string, Post[]> => {
  const grouped: Record<string, Post[]> = {};

  posts.forEach((post) => {
    const postDate = new Date(post.postDate);
    const dateKey = `${postDate.getFullYear()}-${postDate.getMonth()}-${postDate.getDate()}`;

    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(post);
  });

  return grouped;
};

// Helper function to get posts for a specific date
export const getPostsForDate = (posts: Post[], targetDate: Date): Post[] => {
  const targetDateKey = `${targetDate.getFullYear()}-${targetDate.getMonth()}-${targetDate.getDate()}`;
  const grouped = groupPostsByDate(posts);
  return grouped[targetDateKey] || [];
};
