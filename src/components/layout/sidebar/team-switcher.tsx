"use client";

import * as React from "react";
import { ChevronsUpDown, Plus, Building2, Loader2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useWorkspaceStore } from "@/store/use-workspace-store";
import { useAgencyWorkspacesData } from "@/services/workspace.service";

export function TeamSwitcher() {
  const { isMobile } = useSidebar();
  const user = useUserAuthStore((state) => state.user);
  const { setUser } = useUserAuthStore();
  const { setWorkspaceDialogOpen } = useWorkspaceStore();

  const token = user?.token || "";
  const agencyId = user?.agencyId || "";
  const currentWorkspaceId = user?.workspaceId || "";

  // Fetch workspaces for this agency from API
  const { data: workspacesData, isLoading } = useAgencyWorkspacesData(
    agencyId,
    token
  );
  const workspaces = workspacesData?.data || [];

  // Find current active workspace
  const activeWorkspace = workspaces.find(
    (ws) => ws._id === currentWorkspaceId
  );

  const handleWorkspaceSwitch = (
    workspaceId: string,
    workspaceName: string
  ) => {
    if (user) {
      setUser({
        ...user,
        workspaceId,
        workspaceName,
      });
    }
  };

  const handleAddWorkspace = () => {
    setWorkspaceDialogOpen(true);
  };

  if (isLoading) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" disabled>
            <Loader2 className="size-4 animate-spin" />
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">Loading...</span>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <Building2 className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeWorkspace?.name ||
                    user?.workspaceName ||
                    "No Workspace"}
                </span>
                <span className="truncate text-xs">
                  {user?.agencyName || "Agency"}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Workspaces
            </DropdownMenuLabel>
            {workspaces.length > 0 ? (
              workspaces.map((workspace, index) => (
                <DropdownMenuItem
                  key={workspace._id}
                  onClick={() =>
                    handleWorkspaceSwitch(workspace._id, workspace.name)
                  }
                  className="gap-2 p-2"
                >
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <Building2 className="size-3.5 shrink-0" />
                  </div>
                  {workspace.name}
                  {index < 9 && (
                    <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                  )}
                </DropdownMenuItem>
              ))
            ) : (
              <div className="px-2 py-3 text-sm text-muted-foreground text-center">
                No workspaces found
              </div>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2 p-2"
              onClick={handleAddWorkspace}
            >
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">
                Add Workspace
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
