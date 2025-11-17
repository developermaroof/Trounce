import { createPost, getWorkspaceMonthlyPosts } from "@/routes/posts.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // Invalidate posts queries after successful creation
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
      queryClient.invalidateQueries({
        queryKey: ["monthlyPosts"],
      });
    },
  });
};

export const useGetWorkspaceMonthlyPosts = (
  workspaceId: string,
  month: number,
  year: number,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ["monthlyPosts", workspaceId, month, year],
    queryFn: () => getWorkspaceMonthlyPosts({ workspaceId, month, year }),
    enabled: enabled && !!workspaceId,
  });
};
