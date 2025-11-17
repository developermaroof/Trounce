import instance from "@/lib/axios";

export interface DeleteWorkspaceAccountPayload {
  id: string;
  platform: string;
}

export type CreateWorkspaceData = {
  name: string;
  userId: string;
  agencyId: string;
  image: File;
};

// Response for workspace users count
export interface WorkspaceUsersCountResponse {
  length: number;
}

// Response for workspace connected accounts breakdown
export interface WorkspaceConnectedAccountsResponse {
  success: boolean;
  counts: {
    twitter: number;
    linkedin: number;
    facebook: number;
    instagram: number;
  };
}

export const getWorkspaceAccounts = (workspaceId: string) =>
  instance.get(`/workspace/getworkspaceaccounts/${workspaceId}`);

export const deleteWorkspaceAccount = (data: DeleteWorkspaceAccountPayload) =>
  instance.post(`/workspace/deleteworkspaceaccount`, data);

export const createWorkspace = (data: CreateWorkspaceData) =>
  instance.post(`workspace/create`, data);

// Get workspace users count (dashboard stats)
export const getWorkspaceUsersCount = (workspaceId: string) =>
  instance.get<WorkspaceUsersCountResponse>(
    `/workspace/getAllWorkspacesUser/${workspaceId}`
  );

// Get workspace connected accounts breakdown by platform (dashboard stats)
export const getWorkspaceConnectedAccounts = (workspaceId: string) =>
  instance.get<WorkspaceConnectedAccountsResponse>(
    `/workspace/getAllConnectedAccountOfWorkspace/${workspaceId}`
  );
