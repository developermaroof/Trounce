"use client";

import * as React from "react";

import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  PenLine,
  SquareStack,
  Handshake,
  LogOut,
  ChevronsUpDown,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useSuperAdminLogout } from "@/services/agency.service";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/superadmin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Agencies",
      url: "/superadmin/agencies",
      icon: Building2,
    },
    {
      title: "Users",
      url: "/superadmin/users",
      icon: Users,
    },
    {
      title: "Agency Plans",
      url: "/superadmin/agency-plans",
      icon: CreditCard,
    },
    {
      title: "Clients",
      url: "/superadmin/clients",
      icon: Handshake,
    },
    {
      title: "FAQ",
      url: "/superadmin/faq",
      icon: PenLine,
    },
    {
      title: "PlatForms",
      url: "/superadmin/platforms",
      icon: SquareStack,
    },
  ],
};

export function SuperAdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter();
  const { isMobile } = useSidebar();
  const { token, clearToken } = useAuthTokenStore();
  const { clearAuth } = useUserAuthStore();
  const logoutMutation = useSuperAdminLogout();

  // Get app name from environment variable, fallback to "Trounce"
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "Trounce";

  // Get first letter of app name for collapsed state
  const appInitial = appName.charAt(0).toUpperCase();

  // Dummy data for superadmin
  const superAdminName = "Super Admin";
  const superAdminEmail = "admin@example.com";

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    try {
      if (token) {
        await logoutMutation.mutateAsync(token);
      }
    } catch {
      // Swallow logout errors — we still clear local state below.
    } finally {
      // Clear local state regardless of API call success
      clearToken();
      clearAuth();

      // Clear all auth-related localStorage items
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("superadmin_user_id");
        localStorage.removeItem("user-auth-storage");
        localStorage.removeItem("twitter_auth_mode");
        localStorage.removeItem("twitter_auth_workspaceId");
        localStorage.removeItem("facebook_auth_workspaceId");
        localStorage.removeItem("linkedin_auth_workspaceId");
      }

      router.push("/superadminlogin");
    }
  };

  return (
    <>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader className="border-b border-sidebar-border mb-2">
          <div className="flex items-center justify-center px-2 py-2">
            <span className="text-lg font-semibold tracking-tighter">
              <span className="group-data-[collapsible=icon]:hidden">
                {appName}
              </span>
              <span className="hidden group-data-[collapsible=icon]:inline-block group-data-[collapsible=icon]:text-xl">
                {appInitial}
              </span>
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <NavMain items={data.navMain} />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarFallback className="rounded-lg">
                        {getInitials(superAdminName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">
                        {superAdminName}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {superAdminEmail}
                      </span>
                    </div>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                  side={isMobile ? "bottom" : "right"}
                  align="end"
                  sideOffset={4}
                >
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                      <Avatar className="h-8 w-8 rounded-lg">
                        <AvatarFallback className="rounded-lg">
                          {getInitials(superAdminName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-medium">
                          {superAdminName}
                        </span>
                        <span className="truncate text-xs">
                          {superAdminEmail}
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    disabled={logoutMutation.isPending}
                  >
                    <LogOut />
                    {logoutMutation.isPending ? "Logging out..." : "Log out"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
