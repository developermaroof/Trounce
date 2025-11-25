"use client";

import * as React from "react";

import { LayoutDashboard, Building2, Users, CreditCard,PenLine,SquareStack,Handshake } from "lucide-react";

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
import { NavMain } from "./nav-main";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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
      icon: PenLine ,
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
              <SidebarMenuButton size="lg" className="cursor-default">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg">
                    {getInitials(superAdminName)}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{superAdminName}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {superAdminEmail}
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
