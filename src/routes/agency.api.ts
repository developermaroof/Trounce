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
  images?: AgencyImage[];
  isActive?: boolean;
}

// SuperAdmin Agency interfaces
export interface SuperAdminAgency {
  _id: string;
  createdAt: string;
  name: string;
  userId: string;
  isPaymentVerified: boolean;
  __v: number;
  isActive: boolean;
}

export interface CreateAgencyPayload {
  name: string;
  userId: string;
}

export interface UpdateAgencyPayload {
  name?: string;
}

export interface UpdateAgencyStatusPayload {
  isActive: boolean;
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

  // SuperAdmin APIs (No token required)
  // Get all agencies
  getAllAgencies: async (): Promise<SuperAdminAgency[]> => {
    const response = await instance.get("/superAdmin/getallagency");
    return response.data;
  },

  // Create agency
  createAgency: async (
    data: CreateAgencyPayload
  ): Promise<SuperAdminAgency> => {
    const response = await instance.post("/superAdmin/createagency", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  // Update agency
  updateAgency: async (
    id: string,
    data: UpdateAgencyPayload
  ): Promise<SuperAdminAgency> => {
    const response = await instance.put(
      `/superAdmin/updateagency/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Delete agency
  deleteAgency: async (id: string): Promise<{ message: string }> => {
    const response = await instance.delete(`/superAdmin/deleteagency/${id}`);
    return response.data;
  },

  // Update agency status
  updateAgencyStatus: async (
    id: string,
    data: UpdateAgencyStatusPayload
  ): Promise<{ success: boolean; message: string; data: SuperAdminAgency }> => {
    const response = await instance.put(
      `/superAdmin/updateAgencyStatus/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },
};
