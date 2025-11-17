import instance from "@/lib/axios";

export interface Member {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "client" | "member";
  workspaceId: string;
  createdAt: string;
}

export interface CreateMemberData {
  name: string;
  email: string;
  workspaceId: string;
  role: "admin" | "manager" | "client" | "member";
}

export const getAllMembers = (workspaceId: string) =>
  instance.get<Member[]>(`/members/getallmember/${workspaceId}`);

export const createMember = (data: CreateMemberData) =>
  instance.post(`/members/createmember`, data);

export const updateMember = (id: string, data: Partial<CreateMemberData>) =>
  instance.put(`/members/updatemember/${id}`, data);

export const deleteMember = (id: string) =>
  instance.delete(`/members/deletemember/${id}`);
