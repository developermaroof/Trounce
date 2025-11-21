import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agencyApi,
  Agency,
  AgencyImage,
  SuperAdminAgency,
  CreateAgencyPayload,
  UpdateAgencyPayload,
  UpdateAgencyStatusPayload,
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

// Fallback dummy data for SuperAdmin agencies
const fallbackAgencies: SuperAdminAgency[] = [
  {
    _id: "691e09ab8afe7566e3da15db",
    createdAt: "2025-11-19T18:17:15.639Z",
    name: "yoxio Agency",
    userId: "799a5aad2e4a638462b8e973",
    isPaymentVerified: false,
    isActive: true,
    __v: 0,
  },
  {
    _id: "691e09ab8afe7566e3da15dc",
    createdAt: "2025-10-15T10:30:22.123Z",
    name: "Tech Solutions Inc",
    userId: "799a5aad2e4a638462b8e974",
    isPaymentVerified: false,
    isActive: true,
    __v: 0,
  },
  {
    _id: "691e09ab8afe7566e3da15dd",
    createdAt: "2025-09-20T14:45:10.456Z",
    name: "Digital Marketing Pro",
    userId: "799a5aad2e4a638462b8e975",
    isPaymentVerified: true,
    isActive: false,
    __v: 0,
  },
  {
    _id: "691e09ab8afe7566e3da15de",
    createdAt: "2025-08-12T09:20:33.789Z",
    name: "Creative Agency Group",
    userId: "799a5aad2e4a638462b8e976",
    isPaymentVerified: true,
    isActive: true,
    __v: 0,
  },
  {
    _id: "691e09ab8afe7566e3da15df",
    createdAt: "2025-07-05T16:55:44.321Z",
    name: "Social Media Experts",
    userId: "799a5aad2e4a638462b8e977",
    isPaymentVerified: false,
    isActive: true,
    __v: 0,
  },
];

// SuperAdmin Agency Hooks (No token required)
export const useAllAgencies = () => {
  return useQuery({
    queryKey: ["superadmin-agencies"],
    queryFn: async () => {
      try {
        return await agencyApi.getAllAgencies();
      } catch (error) {
        console.warn("API failed, using fallback dummy data:", error);
        return fallbackAgencies;
      }
    },
    enabled: true, // Always enabled for SuperAdmin (no token required)
    retry: false, // Don't retry on error, just use fallback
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
