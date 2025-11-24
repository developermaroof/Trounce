import {
  getWorkspaceAccounts,
  deleteWorkspaceAccount,
  createWorkspace,
  getWorkspaceUsersCount,
  getWorkspaceConnectedAccounts,
} from "@/routes/workspace-social-media-platforms.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useWorkspaceAccounts = (workspaceId: string) =>
  useQuery({
    queryKey: ["workspace-accounts"],
    queryFn: () => getWorkspaceAccounts(workspaceId).then((res) => res.data),
  });

export const useWorkspaceUsersCount = (workspaceId: string) =>
  useQuery({
    queryKey: ["workspace-users-count", workspaceId],
    queryFn: () => getWorkspaceUsersCount(workspaceId).then((res) => res.data),
    enabled: !!workspaceId,
  });

export const useWorkspaceConnectedAccounts = (workspaceId: string) =>
  useQuery({
    queryKey: ["workspace-connected-accounts", workspaceId],
    queryFn: () =>
      getWorkspaceConnectedAccounts(workspaceId).then((res) => res.data),
    enabled: !!workspaceId,
  });

export const useDeleteWorkspaceAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteWorkspaceAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["workspace-accounts"],
      });
    },
  });
};

export const useCreateWorkspace = () => {
  return useMutation({
    mutationFn: createWorkspace,
    onSuccess: () => {
      // You can invalidate any related queries here if needed
      // For example, if you have a workspaces list query:
      // const queryClient = useQueryClient();
      // queryClient.invalidateQueries({
      //   queryKey: ["workspaces"],
      // });
    },
  });
};
