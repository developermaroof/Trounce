import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  workspaceApi,
  Workspace,
  WorkspaceCreateData,
  WorkspaceUpdateData,
} from "../routes/workspace.api";

export const workspaceService = {
  // Get all workspaces
  getAllWorkspaces: async (token: string) => {
    return await workspaceApi.getAllWorkspaces(token);
  },

  // Get workspace by ID
  getWorkspaceById: async (id: string, token: string) => {
    return await workspaceApi.getWorkspaceById(id, token);
  },

  // Get all workspaces for an agency
  getAllWorkspacesOfAgency: async (agencyId: string, token: string) => {
    return await workspaceApi.getAllWorkspacesOfAgency(agencyId, token);
  },
};

// React Query Hooks
export const useWorkspaces = (token: string) => {
  return useQuery({
    queryKey: ["workspaces"],
    queryFn: () => workspaceService.getAllWorkspaces(token),
    enabled: !!token,
  });
};

export const useWorkspace = (id: string, token: string) => {
  return useQuery({
    queryKey: ["workspace", id],
    queryFn: () => workspaceService.getWorkspaceById(id, token),
    enabled: !!id && !!token,
  });
};

export const useAgencyWorkspacesData = (agencyId: string, token: string) => {
  return useQuery({
    queryKey: ["agency-workspaces-data", agencyId],
    queryFn: () => workspaceService.getAllWorkspacesOfAgency(agencyId, token),
    enabled: !!agencyId && !!token,
  });
};

// Mutations
export const useCreateWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      data,
      token,
    }: {
      data: WorkspaceCreateData;
      token: string;
    }) => workspaceApi.createWorkspace(data, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces-data"] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces"] });
    },
  });
};

export const useUpdateWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
      token,
    }: {
      id: string;
      data: WorkspaceUpdateData;
      token: string;
    }) => workspaceApi.updateWorkspace(id, data, token),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      queryClient.invalidateQueries({ queryKey: ["workspace", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces-data"] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces"] });
    },
  });
};

export const useDeleteWorkspace = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, token }: { id: string; token: string }) =>
      workspaceApi.deleteWorkspace(id, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces-data"] });
      queryClient.invalidateQueries({ queryKey: ["agency-workspaces"] });
    },
  });
};
