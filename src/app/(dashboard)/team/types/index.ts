export type Role = "Admin" | "Manager" | "Client";

export interface TeamMember {
  name: string;
  email: string;
  role: Role;
}
