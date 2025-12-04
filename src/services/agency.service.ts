import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agencyApi,
  Agency,
  AgencyImage,
  SuperAdminAgency,
  CreateAgencyPayload,
  UpdateAgencyPayload,
  UpdateAgencyStatusPayload,
  SuperAdminWorkspace,
  CreateWorkspacePayload,
  UpdateWorkspacePayload,
  UpdateWorkspaceStatusPayload,
  SuperAdminUser,
  CreateWorkspaceUserPayload,
  UpdateWorkspaceUserPayload,
  UpdateUserStatusPayload,
  SuperAdminAdminUser,
  CreateSuperAdminUserPayload,
  UpdateSuperAdminUserPayload,
  PaymentPlan,
  CreatePaymentPlanPayload,
  UpdatePaymentPlanPayload,
  SuperAdminLogoutPayload,
} from "../routes/agency.api";

export const agencyService = {
  // Get agency data
  getAgency: async (agencyId: string, token: string): Promise<Agency> => {
    return await agencyApi.getAgencyById(agencyId, token);
  },

  // Upload agency image
  uploadImage: async (
    image: File,
    agencyId: string,
    token: string
  ): Promise<{ image: AgencyImage }> => {
    const formData = new FormData();
    formData.append("image", image);
    formData.append("agencyId", agencyId);

    return await agencyApi.uploadAgencyImage(formData, token);
  },

  // Get latest agency image with full URL
  getLatestAgencyImage: (agency: Agency): string => {
    if (agency.images && agency.images.length > 0) {
      const latestImage = agency.images[agency.images.length - 1];
      // Construct full URL from your backend
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
        "http://localhost:5000";
      return `${baseUrl}/uploads/${latestImage.imageUrl}`;
    }
    return "";
  },

  // Helper to get full image URL
  getImageUrl: (imageUrl: string): string => {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5000";
    return `${baseUrl}/uploads/${imageUrl}`;
  },
};

// React Query Hooks
export const useAgencyWorkspaces = (agencyId: string, token: string) => {
  return useQuery({
    queryKey: ["agency-workspaces", agencyId],
    queryFn: () => agencyApi.getAllWorkspacesOfAgency(agencyId, token),
    enabled: !!agencyId && !!token,
  });
};

export const useAgencyUsers = (agencyId: string, token: string) => {
  return useQuery({
    queryKey: ["agency-users", agencyId],
    queryFn: () => agencyApi.getAllAgencyUsersByAgencyId(agencyId, token),
    enabled: !!agencyId && !!token,
  });
};

export const useAgencySocialAccounts = (agencyId: string, token: string) => {
  return useQuery({
    queryKey: ["agency-social-accounts", agencyId],
    queryFn: () => agencyApi.getAllSocialAccountsOfAgency(agencyId, token),
    enabled: !!agencyId && !!token,
  });
};

// SuperAdmin Agency Hooks (No token required)
export const useAllAgencies = () => {
  return useQuery({
    queryKey: ["superadmin-agencies"],
    queryFn: async () => {
      return await agencyApi.getAllAgencies();
    },
    enabled: true,
    retry: false,
  });
};

export const useCreateAgency = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateAgencyPayload) => agencyApi.createAgency(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-agencies"] });
    },
  });
};

export const useUpdateAgency = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAgencyPayload }) =>
      agencyApi.updateAgency(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-agencies"] });
    },
  });
};

export const useDeleteAgency = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => agencyApi.deleteAgency(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-agencies"] });
    },
  });
};

export const useUpdateAgencyStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateAgencyStatusPayload;
    }) => agencyApi.updateAgencyStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-agencies"] });
    },
  });
};

// SuperAdmin Workspace Hooks (No token required)
export const useAllWorkspacesByAgencyId = (agencyId: string | null) => {
  return useQuery({
    queryKey: ["superadmin-workspaces", agencyId],
    queryFn: async () => {
      if (!agencyId) return [];
      const data = await agencyApi.getAllWorkspacesByAgencyId(agencyId);

      if (Array.isArray(data)) {
        return data;
      }

      if (data && typeof data === "object" && "data" in data) {
        const extractedData = (data as { data: unknown }).data;
        return Array.isArray(extractedData) ? extractedData : [];
      }

      return [];
    },
    enabled: !!agencyId,
    retry: false,
  });
};

export const useCreateWorkspace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateWorkspacePayload) =>
      agencyApi.createWorkspace(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["superadmin-workspaces", variables.agencyId],
      });
    },
  });
};

export const useUpdateWorkspace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWorkspacePayload }) =>
      agencyApi.updateWorkspace(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-workspaces"] });
    },
  });
};

export const useDeleteWorkspace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => agencyApi.deleteWorkspace(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-workspaces"] });
    },
  });
};

export const useUpdateWorkspaceStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateWorkspaceStatusPayload;
    }) => agencyApi.updateWorkspaceStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-workspaces"] });
    },
  });
};

// SuperAdmin User Hooks (No token required)
export const useWorkspaceAllUsers = (workspaceId: string | null) => {
  return useQuery({
    queryKey: ["superadmin-workspace-users", workspaceId],
    queryFn: async () => {
      if (!workspaceId) return [];
      const data = await agencyApi.getWorkspaceAllUsers(workspaceId);

      if (Array.isArray(data)) {
        return data;
      }

      if (data && typeof data === "object" && "users" in data) {
        const extractedUsers = (data as { users: unknown }).users;
        if (Array.isArray(extractedUsers)) {
          return extractedUsers;
        }
      }

      if (data && typeof data === "object" && "data" in data) {
        const extractedData = (data as { data: unknown }).data;
        if (Array.isArray(extractedData)) {
          return extractedData;
        }
      }

      return [];
    },
    enabled: !!workspaceId,
    retry: false,
  });
};

export const useCreateWorkspaceUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateWorkspaceUserPayload) =>
      agencyApi.createWorkspaceUser(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["superadmin-workspace-users", variables.workspaceId],
      });
      queryClient.refetchQueries({
        queryKey: ["superadmin-workspace-users", variables.workspaceId],
      });
    },
  });
};

export const useUpdateWorkspaceUserData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      data,
    }: {
      workspaceId: string;
      data: UpdateWorkspaceUserPayload;
    }) => agencyApi.updateWorkspaceUserData(workspaceId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["superadmin-workspace-users", variables.workspaceId],
      });
    },
  });
};

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: UpdateUserStatusPayload;
    }) => agencyApi.updateUserStatus(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["superadmin-workspace-users"],
      });
    },
  });
};

export const useDeleteWorkspaceUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => agencyApi.deleteWorkspaceUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["superadmin-workspace-users"],
      });
    },
  });
};

// SuperAdmin Admin User Hooks
export const useAllSuperAdminUsers = () => {
  return useQuery({
    queryKey: ["superadmin-users"],
    queryFn: async () => {
      const response = await agencyApi.getAllSuperAdminUsers();
      return response.data || [];
    },
    enabled: true,
    retry: false,
  });
};

export const useCreateSuperAdminUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      data,
      token,
    }: {
      data: CreateSuperAdminUserPayload;
      token: string;
    }) => agencyApi.createSuperAdminUser(data, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-users"] });
    },
  });
};

export const useUpdateSuperAdminUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSuperAdminUserPayload;
    }) => agencyApi.updateSuperAdminUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-users"] });
    },
  });
};

export const useDeleteSuperAdminUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => agencyApi.deleteSuperAdminUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["superadmin-users"] });
    },
  });
};

// Payment Plan Hooks
export const useAllPaymentPlans = () => {
  return useQuery({
    queryKey: ["payment-plans"],
    queryFn: async () => {
      const response = await agencyApi.getAllPaymentPlan();
      return response.plans || [];
    },
    enabled: true,
    retry: false,
  });
};

export const useCreatePaymentPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePaymentPlanPayload) =>
      agencyApi.insertPaymentPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payment-plans"] });
    },
  });
};

export const useUpdatePaymentPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdatePaymentPlanPayload;
    }) => agencyApi.updatePaymentPlan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payment-plans"] });
    },
  });
};

export const useDeletePaymentPlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => agencyApi.deletePaymentPlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payment-plans"] });
    },
  });
};

// SuperAdmin Logout Hook
export const useSuperAdminLogout = () => {
  return useMutation({
    mutationFn: (token: string) => agencyApi.superAdminLogout({ token }),
  });
};
