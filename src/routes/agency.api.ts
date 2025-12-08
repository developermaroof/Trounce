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

// SuperAdmin Workspace interfaces
export interface SuperAdminWorkspace {
  _id: string;
  createdAt: string;
  name: string;
  userId: string;
  agencyId: string;
  isActive: boolean;
  __v: number;
}

export interface CreateWorkspacePayload {
  name: string;
  userId: string;
  agencyId: string;
}

export interface UpdateWorkspaceStatusPayload {
  isActive: boolean;
}

export interface UpdateWorkspacePayload {
  name: string;
}

// SuperAdmin User interfaces (for workspace users)
export interface SuperAdminUser {
  _id: string;
  profileImageUrl: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  isActive: boolean;
  failedLoginAttempts: number;
  isBlocked: boolean;
  userRoleId?: string;
  createdAt?: string;
  __v: number;
}

// SuperAdmin Admin User interfaces (for SuperAdmin panel users)
export interface SuperAdminAdminUser {
  _id: string;
  profileImageUrl: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  failedLoginAttempts: number;
  isActive?: boolean;
  isBlocked?: boolean;
  userRoleId?: string;
  __v: number;
}

export interface CreateSuperAdminUserPayload {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface UpdateSuperAdminUserPayload {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Payment Plan interfaces
export interface PaymentPlanDetails {
  _id: string;
  socialProfiles: number;
  AiCredits: number;
  automationRuns: number;
  products: number;
  postingCount: number;
  workspaceCount: number;
  userCount: number;
  description?: string;
  daysLimitations?: number;
  paymentPlanId: string;
  __v: number;
}

export interface PaymentPlan {
  _id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  __v: number;
  details?: PaymentPlanDetails;
}

export interface CreatePaymentPlanPayload {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  daysLimitations: number;
  socialProfiles: number;
  AiCredits: number;
  automationRuns: number;
  products: number;
  postingCount: number;
  workspaceCount: number;
  userCount: number;
  description?: string;
}

export interface UpdatePaymentPlanPayload {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  daysLimitations: number;
  socialProfiles: number;
  AiCredits: number;
  automationRuns: number;
  products: number;
  postingCount: number;
  workspaceCount: number;
  userCount: number;
  description?: string;
}

export interface CreateWorkspaceUserPayload {
  workspaceId: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  roleId: string;
  isPrimary: boolean;
}

export interface UpdateWorkspaceUserPayload {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  roleId: string;
  isPrimary: boolean;
}

export interface UpdateUserStatusPayload {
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

export interface SuperAdminLogoutPayload {
  token: string;
}

export const agencyApi = {
  // Get agency by ID
  getAgencyById: async (id: string, token: string): Promise<Agency> => {
    console.log("📤 [AGENCY API] Getting agency by ID...");
    console.log("🔐 [AGENCY API] Agency ID:", id);
    console.log("🔐 [AGENCY API] Token:", token?.substring(0, 20) + "...");
    
    const response = await instance.get(`/agency/getagency/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
      },
    }).then((res) => {
      console.log("✅ [AGENCY API] Agency data received:", res.data);
      return res;
    }).catch((error) => {
      console.error("❌ [AGENCY API] Failed to get agency");
      console.error("📥 [AGENCY API] Error:", error?.response?.data);
      console.error("📥 [AGENCY API] Status:", error?.response?.status);
      throw error;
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
          Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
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
          Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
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
          Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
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
          Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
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

  // SuperAdmin Workspace APIs (No token required)
  // Get all workspaces by agency ID
  getAllWorkspacesByAgencyId: async (
    agencyId: string
  ): Promise<SuperAdminWorkspace[]> => {
    const response = await instance.get(
      `/superAdmin/getAllworkspaceByAgencyId/${agencyId}`
    );
    return response.data;
  },

  // Create workspace
  createWorkspace: async (
    data: CreateWorkspacePayload
  ): Promise<{ message: string; workspace: SuperAdminWorkspace }> => {
    const response = await instance.post("/superAdmin/createWorkspace", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  // Delete workspace
  deleteWorkspace: async (
    id: string
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminWorkspace;
  }> => {
    const response = await instance.delete(`/superAdmin/deleteWorkspace/${id}`);
    return response.data;
  },

  // Update workspace
  updateWorkspace: async (
    id: string,
    data: UpdateWorkspacePayload
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminWorkspace;
  }> => {
    const response = await instance.put(
      `/superAdmin/updateworkspace/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Update workspace status
  updateWorkspaceStatus: async (
    id: string,
    data: UpdateWorkspaceStatusPayload
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminWorkspace;
  }> => {
    const response = await instance.put(
      `/superAdmin/updateWorkspaceStatus/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // SuperAdmin User APIs (No token required)
  // Get all users by workspace ID
  getWorkspaceAllUsers: async (
    workspaceId: string
  ): Promise<SuperAdminUser[]> => {
    const response = await instance.get(
      `/superAdmin/getWorkspaceAllUsers/${workspaceId}`
    );
    return response.data;
  },

  // Create workspace user
  createWorkspaceUser: async (
    data: CreateWorkspaceUserPayload
  ): Promise<{
    success: boolean;
    message: string;
    data: {
      user: SuperAdminUser;
      workspaceUser: {
        _id: string;
        workspaceId: string;
        userId: string;
        isPrimary: boolean;
        __v: number;
      };
    };
  }> => {
    const response = await instance.post("/superAdmin/workspaceUser", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  // Update workspace user data
  updateWorkspaceUserData: async (
    workspaceId: string,
    data: UpdateWorkspaceUserPayload
  ): Promise<{ success: boolean; message?: string }> => {
    const response = await instance.put(
      `/superAdmin/updateWorkspaceUserData/${workspaceId}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Update user status
  updateUserStatus: async (
    userId: string,
    data: UpdateUserStatusPayload
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminUser;
  }> => {
    const response = await instance.put(
      `/superAdmin/updateUserStatus/${userId}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Delete workspace user
  deleteWorkspaceUser: async (
    userId: string
  ): Promise<{
    message: string;
    user: SuperAdminUser;
    workspaceUsersDeleted: {
      acknowledged: boolean;
      deletedCount: number;
    };
  }> => {
    const response = await instance.delete(
      `/superAdmin/deleteWorkspaceUser/${userId}`
    );
    return response.data;
  },

  // SuperAdmin Admin User APIs
  // Get all SuperAdmin users
  getAllSuperAdminUsers: async (): Promise<{
    success: boolean;
    count: number;
    data: SuperAdminAdminUser[];
  }> => {
    const response = await instance.get("/superAdmin/getAllSuperAdmin");
    return response.data;
  },

  // Create SuperAdmin user
  createSuperAdminUser: async (
    data: CreateSuperAdminUserPayload,
    token: string
  ): Promise<{
    message: string;
    createAdmin: SuperAdminAdminUser;
    userRole: {
      _id: string;
      createdAt: string;
      role: string;
      roleType: string;
      description: string;
      userId: string;
      __v: number;
    };
  }> => {
    const response = await instance.post("/superAdmin/createAdmin", data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Update SuperAdmin user
  updateSuperAdminUser: async (
    id: string,
    data: UpdateSuperAdminUserPayload
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminAdminUser;
  }> => {
    const response = await instance.put(
      `/superAdmin/updateSuperAdmin/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Delete SuperAdmin user
  deleteSuperAdminUser: async (
    id: string
  ): Promise<{
    success: boolean;
    message: string;
    data: SuperAdminAdminUser;
  }> => {
    const response = await instance.delete(
      `/superAdmin/deleteSuperAdmin/${id}`
    );
    return response.data;
  },

  // Get SuperAdmin by ID
  superAdminGetById: async (userId: string): Promise<{
    userType: string;
    message: string;
    result: {
      success: boolean;
      data: {
        _id: string;
        firstName: string;
        lastName: string;
        email: string;
        [key: string]: any;
      };
    };
  }> => {
    const response = await instance.get(`/superAdmin/superAdminGetById/${userId}`);
    return response.data;
  },

  // SuperAdmin Logout
  superAdminLogout: async (
    data: SuperAdminLogoutPayload
  ): Promise<{
    message: string;
  }> => {
    const response = await instance.post("/superAdmin/superAdminLogout", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  // Payment Plan APIs
  // Create payment plan
  insertPaymentPlan: async (
    data: CreatePaymentPlanPayload
  ): Promise<{
    message: string;
    plan: PaymentPlan;
    details: PaymentPlanDetails;
  }> => {
    const response = await instance.post("/superAdmin/insertPaymentPlan", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  // Update payment plan
  updatePaymentPlan: async (
    id: string,
    data: UpdatePaymentPlanPayload
  ): Promise<{
    message: string;
    plan: PaymentPlan;
    details: PaymentPlanDetails;
  }> => {
    const response = await instance.put(
      `/superAdmin/updatePaymentPlan/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  },

  // Get all payment plans
  getAllPaymentPlan: async (): Promise<{
    message: string;
    plans: PaymentPlan[];
  }> => {
    const response = await instance.get("/superAdmin/getAllPaymentPlan");
    return response.data;
  },

  // Delete payment plan
  deletePaymentPlan: async (
    id: string
  ): Promise<{
    message: string;
    deletedPlan: PaymentPlan;
    deletedDetails: PaymentPlanDetails;
  }> => {
    const response = await instance.delete(
      `/superAdmin/deletePaymentPlan/${id}`
    );
    return response.data;
  },
};
