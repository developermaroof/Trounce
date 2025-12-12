"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building2,
  Users,
  Share2,
  Plus,
  Calendar,
  Activity,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useWorkspaceStore } from "@/store/use-workspace-store";
import { useCreateSheetStore } from "@/app/(dashboard)/create/store/use-create-post-store";
import {
  useAgencyWorkspaces,
  useAgencyUsers,
  useAgencySocialAccounts,
} from "@/services/agency.service";
import {
  useWorkspaceUsersCount,
  useWorkspaceConnectedAccounts,
} from "@/services/workspace-social-media-platforms.service";

export default function Home() {
  const user = useUserAuthStore((state) => state.user);
  const { setWorkspaceDialogOpen } = useWorkspaceStore();
  const { setOpenCreatePostSheet } = useCreateSheetStore();
  const agencyId = user?.agencyId || "";
  const token = user?.token || "";
  const workspaceId = user?.workspaceId || "";

  // Fetch counts from backend APIs
  const {
    data: workspacesCount,
    isLoading: workspacesLoading,
    error: workspacesError,
  } = useAgencyWorkspaces(agencyId, token);

  const {
    data: usersCount,
    isLoading: usersLoading,
    error: usersError,
  } = useAgencyUsers(agencyId, token);

  const {
    data: socialAccountsCount,
    isLoading: socialAccountsLoading,
    error: socialAccountsError,
  } = useAgencySocialAccounts(agencyId, token);

  const {
    data: workspaceUsersCount,
    isLoading: workspaceUsersLoading,
    error: workspaceUsersError,
  } = useWorkspaceUsersCount(workspaceId);

  const {
    data: connectedAccounts,
    isLoading: connectedAccountsLoading,
    error: connectedAccountsError,
  } = useWorkspaceConnectedAccounts(workspaceId);

  // Calculate stats from backend counts
  const stats: Array<{
    title: string;
    value: string;
    icon: typeof Building2;
    description: string;
  }> = [
    {
      title: "Total Workspaces",
      value: workspacesCount?.length?.toString() || "0",
      icon: Building2,
      description: "Active workspaces",
    },
    {
      title: "Team Members",
      value: usersCount?.totalCount?.toString() || "0",
      icon: Users,
      description: "Across all workspaces",
    },
    {
      title: "Workspace Team",
      value: workspaceUsersCount?.length?.toString() || "0",
      icon: UserCheck,
      description: `In ${user?.workspaceName || "current workspace"}`,
    },
    {
      title: "Social Accounts",
      value: socialAccountsCount?.totalConnectedAccounts?.toString() || "0",
      icon: Share2,
      description: "Connected platforms",
    },
  ];

  // Check if any data is loading
  const isLoading =
    workspacesLoading ||
    usersLoading ||
    socialAccountsLoading ||
    workspaceUsersLoading;

  // Check for errors
  const hasError =
    workspacesError || usersError || socialAccountsError || workspaceUsersError;

  // Show error state
  if (hasError) {
    return (
      <div className="flex flex-1 flex-col gap-6 p-6">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="text-center">
              <Activity className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                Error Loading Dashboard Data
              </h3>
              <p className="text-sm text-muted-foreground">
                Unable to fetch agency information. Please try again later.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Agency Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with{" "}
            {user?.agencyName || "your agency"}.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/calendar">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              View Calendar
            </Button>
          </Link>
          <Button size="sm" onClick={() => setOpenCreatePostSheet(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Post
          </Button>
        </div>
      </div>

      {/* Stats Grid - Small Boxes */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <>
                    <Skeleton className="h-8 w-16 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </>
                ) : (
                  <>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.description}
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Platform Breakdown Card */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Platforms</CardTitle>
          <CardDescription>
            Social media accounts connected to{" "}
            {user?.workspaceName || "workspace"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {connectedAccountsLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : connectedAccountsError ? (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">
                Failed to load platform data
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Share2 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">Twitter</span>
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {connectedAccounts?.counts?.twitter || 0}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Share2 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">LinkedIn</span>
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {connectedAccounts?.counts?.linkedin || 0}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Share2 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">Facebook</span>
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {connectedAccounts?.counts?.facebook || 0}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Share2 className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <span className="font-medium text-foreground">Instagram</span>
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {connectedAccounts?.counts?.instagram || 0}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Total Connected
                  </span>
                  <span className="text-xl font-bold">
                    {(connectedAccounts?.counts?.twitter || 0) +
                      (connectedAccounts?.counts?.linkedin || 0) +
                      (connectedAccounts?.counts?.facebook || 0) +
                      (connectedAccounts?.counts?.instagram || 0)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Graph Section - Big Box */}
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Post Performance Overview</CardTitle>
          <CardDescription>
            Your post engagement and reach metrics over the last 30 days
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Placeholder for Chart - Replace with actual chart library when ready */}
          <div className="h-[400px] flex items-center justify-center border border-dashed rounded-lg">
            <div className="text-center">
              <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                Analytics Chart Coming Soon
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                This area will display your post performance metrics, engagement
                trends, and platform analytics. You can integrate libraries like
                Recharts, Chart.js, or Victory for beautiful data visualization.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Banner */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <h3 className="text-lg font-semibold mb-1">
              Ready to grow your agency?
            </h3>
            <p className="text-sm opacity-90">
              Add more workspaces, invite team members, or create your next post
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setWorkspaceDialogOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Workspace
            </Button>
            <Link href="/team">
              <Button variant="secondary" size="sm">
                <Users className="mr-2 h-4 w-4" />
                Invite Team
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
