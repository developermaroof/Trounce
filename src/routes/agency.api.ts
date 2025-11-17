import instance from "@/lib/axios";

export interface AgencyImage {
  _id: string;
  agencyId: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Agency {
  _id: string;
  createdAt: string;
  name: string;
  userId: string;
  isPaymentVerified: boolean;
  __v: number;
  images: AgencyImage[];
}

// Backend returns counts only for dashboard stats
export interface WorkspaceCountResponse {
  success: boolean;
  length: number;
}

export interface AgencyUserCountResponse {
  success: boolean;
  totalCount: number;
}

export interface SocialAccountCountResponse {
  success: boolean;
  totalConnectedAccounts: number;
}

export const agencyApi = {
  // Get agency by ID
  getAgencyById: async (id: string, token: string): Promise<Agency> => {
    const response = await instance.get(`/agency/getagency/${id}`, {
      headers: {
        Authorization: token,
      },
    });
    return response.data;
  },

  // Upload agency image
  uploadAgencyImage: async (
    formData: FormData,
    token: string
  ): Promise<{ image: AgencyImage }> => {
    const response = await instance.post(
      "/agency/upload-agency-image",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token,
        },
      }
    );
    return response.data;
  },

  // Get workspace count for agency (dashboard stats only)
  getAllWorkspacesOfAgency: async (
    agencyId: string,
    token: string
  ): Promise<WorkspaceCountResponse> => {
    const response = await instance.get(
      `/agency/getAllWorkspaceOfAgency/${agencyId}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );
    return response.data;
  },

  // Get agency users count (dashboard stats only)
  getAllAgencyUsersByAgencyId: async (
    agencyId: string,
    token: string
  ): Promise<AgencyUserCountResponse> => {
    const response = await instance.get(
      `/agency/getAllAgencyUserByAgencyId/${agencyId}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );
    return response.data;
  },

  // Get social accounts count (dashboard stats only)
  getAllSocialAccountsOfAgency: async (
    agencyId: string,
    token: string
  ): Promise<SocialAccountCountResponse> => {
    const response = await instance.get(
      `/agency/getAllSocailConnectedAccountsOfAgency/${agencyId}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );
    return response.data;
  },
};
