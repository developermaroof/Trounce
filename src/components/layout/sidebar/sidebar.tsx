"use client";

import * as React from "react";

import {
  LayoutDashboard,
  FileText,
  Users,
  CalendarClock,
  Settings2,
  Link,
  GalleryVerticalEnd,
  AudioWaveform,
  Command,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { TeamSwitcher } from "./team-switcher";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { useAuth } from "@/hooks/use-auth";
import { useAgencyStore } from "@/app/(dashboard)/settings/store/use-agency-store";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useEffect } from "react";

const data = {
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      title: "Create Post",
      url: "/create",
      icon: FileText,
    },
    {
      title: "Social Accounts",
      url: "/accounts",
      icon: Link,
    },
    {
      title: "Calendar",
      url: "/calendar",
      icon: CalendarClock,
    },
    {
      title: "Team",
      url: "/team",
      icon: Users,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings2,
    },
  ],
};

export function DashboardSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const { user, isAuthenticated } = useAuth();
  const { token } = useAuthTokenStore();
  const { fetchAgency } = useAgencyStore();

  // Fetch agency data when component mounts
  useEffect(() => {
    if (user?.agencyId && token) {
      fetchAgency(user.agencyId, token);
    }
  }, [user?.agencyId, token, fetchAgency]);

  // user data from auth store - only if user data is available
  const userData =
    user && user.email
      ? {
          name:
            user.fullName ||
            `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
            "User",
          email: user.email || "",
          avatar: "",
        }
      : {
          name: "shadcn",
          email: "m@example.com",
          avatar: "",
        };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
