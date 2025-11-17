import { useQuery } from "@tanstack/react-query";
import { agencyApi, Agency, AgencyImage } from "../routes/agency.api";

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
