"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  PenLine,
  SquareStack,
  Handshake,
  LogOut,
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
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NavMain } from "./nav-main";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import instance from "@/lib/axios";
import { useSuperAdminLogout } from "@/services/agency.service";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { toast } from "sonner";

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

interface SuperAdminData {
  firstName: string;
  lastName: string;
  email: string;
}

export function SuperAdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter();
  const logoutMutation = useSuperAdminLogout();
  const { token, clearToken } = useAuthTokenStore();

  // Get app name from environment variable, fallback to "Trounce"
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "Trounce";

  // Get first letter of app name for collapsed state
  const appInitial = appName.charAt(0).toUpperCase();

  // State for superadmin data
  const [superAdminData, setSuperAdminData] = useState<SuperAdminData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  // Fetch SuperAdmin data on component mount
  useEffect(() => {
    const fetchSuperAdminData = async () => {
      try {
        const userId = localStorage.getItem("superadmin_user_id");

        if (!userId) {
          setIsLoading(false);
          return;
        }

        const response = await instance.get(
          `/superAdmin/superAdminGetById/${userId}`
        );

        const userData = response.data?.result?.data;

        if (userData) {
          setSuperAdminData({
            firstName: userData.firstName || "",
            lastName: userData.lastName || "",
            email: userData.email || "",
          });
        }
      } catch (error) {
        // Silently fail - will show default "Super Admin" name
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuperAdminData();
  }, []);

  // Get full name
  const superAdminName = superAdminData
    ? `${superAdminData.firstName} ${superAdminData.lastName}`.trim() ||
      "Super Admin"
    : "Super Admin";

  const superAdminEmail = superAdminData?.email || "Loading...";

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      if (token) {
        await logoutMutation.mutateAsync(token);
      }

      // Clear local storage and token
      clearToken();
      localStorage.removeItem("superadmin_user_id");

      toast.success("Logged out successfully");
      router.push("/superadminlogin");
    } catch (error) {
      // Even if API fails, clear local data and redirect
      clearToken();
      localStorage.removeItem("superadmin_user_id");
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
                  <SidebarMenuButton size="lg" className="cursor-pointer">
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
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  align="end"
                  className="w-[--radix-popper-anchor-width]"
                >
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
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
