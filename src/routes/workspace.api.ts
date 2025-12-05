import instance from "@/lib/axios";

export interface Workspace {
  _id: string;
  name: string;
  agencyId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface WorkspaceCreateData {
  name: string;
  agencyId: string;
}

export interface WorkspaceUpdateData {
  name?: string;
}

export interface WorkspacesResponse {
  success: boolean;
  data?: Workspace[]; // For some endpoints
  details?: Workspace[]; // For getAllWorkspaceOfAgency endpoint
  length?: number; // Returned by getAllWorkspaceOfAgency
}

export interface WorkspaceResponse {
  success: boolean;
  data: Workspace;
}

export const workspaceApi = {
  // Create workspace
  createWorkspace: async (
    data: WorkspaceCreateData,
    token: string
  ): Promise<WorkspaceResponse> => {
    const response = await instance.post("/workspace/create", data, {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
      },
    });
    return response.data;
  },

  // Get all workspaces
  getAllWorkspaces: async (token: string): Promise<WorkspacesResponse> => {
    const response = await instance.get("/workspace/getall", {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
      },
    });
    return response.data;
  },

  // Get workspace by ID
  getWorkspaceById: async (
    id: string,
    token: string
  ): Promise<WorkspaceResponse> => {
    const response = await instance.get(`/workspace/getbyid/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
      },
    });
    return response.data;
  },

  // Update workspace
  updateWorkspace: async (
    id: string,
    data: WorkspaceUpdateData,
    token: string
  ): Promise<WorkspaceResponse> => {
    const response = await instance.put(`/workspace/update/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
      },
    });
    return response.data;
  },

  // Delete workspace
  deleteWorkspace: async (
    id: string,
    token: string
  ): Promise<{ success: boolean; message: string }> => {
    const response = await instance.delete(`/workspace/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
      },
    });
    return response.data;
  },

  // Get all workspaces for an agency
  // Note: This endpoint returns full workspace data with ?details=true
  getAllWorkspacesOfAgency: async (
    agencyId: string,
    token: string
  ): Promise<WorkspacesResponse> => {
    console.log("📤 [WORKSPACE API] Getting all workspaces for agency...");
    console.log("🔐 [WORKSPACE API] Agency ID:", agencyId);

    const response = await instance
      .get(`/agency/getAllWorkspaceOfAgency/${agencyId}?details=true`, {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ Fixed: Add "Bearer " prefix
        },
      })
      .then((res) => {
        console.log("✅ [WORKSPACE API] Workspaces response received");
        console.log("📥 [WORKSPACE API] Response:", res.data);

        // Backend returns { success, length, details } but we need { success, data }
        // Transform the response to match our interface
        if (res.data.details) {
          return {
            ...res.data,
            data: res.data.details, // Map 'details' to 'data'
          };
        }

        return res.data;
      })
      .catch((error) => {
        console.error("❌ [WORKSPACE API] Failed to get workspaces");
        console.error("📥 [WORKSPACE API] Error:", error?.response?.data);
        console.error("📥 [WORKSPACE API] Status:", error?.response?.status);
        throw error;
      });

    return response;
  },
};
