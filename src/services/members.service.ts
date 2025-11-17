import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllMembers,
  createMember,
  updateMember,
  deleteMember,
  Member,
  CreateMemberData,
} from "@/routes/members.api";
import { useUserAuthStore } from "@/store/use-auth-user-store";

export const useMembers = () => {
  const { user } = useUserAuthStore();

  return useQuery({
    queryKey: ["members", user?.workspaceId],
    queryFn: async () => {
      const response = await getAllMembers(user?.workspaceId || "");
      return response.data;
    },
    enabled: !!user?.workspaceId,
  });
};

export const useCreateMember = () => {
  const queryClient = useQueryClient();
  const { user } = useUserAuthStore();

  return useMutation({
    mutationFn: (data: Omit<CreateMemberData, "workspaceId">) =>
      createMember({ ...data, workspaceId: user?.workspaceId || "" }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members", user?.workspaceId],
      });
    },
  });
};

export const useUpdateMember = () => {
  const queryClient = useQueryClient();
  const { user } = useUserAuthStore();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Member> }) =>
      updateMember(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members", user?.workspaceId],
      });
    },
  });
};

export const useDeleteMember = () => {
  const queryClient = useQueryClient();
  const { user } = useUserAuthStore();

  return useMutation({
    mutationFn: (id: string) => deleteMember(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["members", user?.workspaceId],
      });
    },
  });
};
