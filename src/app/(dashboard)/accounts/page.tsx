"use client";
import React from "react";
import AccountCards from "./components/account-cards";
import { useWorkspaceAccounts } from "@/services/workspace-social-media-platforms.service";
import { useUserAuthStore } from "@/store/use-auth-user-store";

const Accounts = () => {
  const user = useUserAuthStore((state) => state.user);
  console.log("Authenticated user:", user);

  const workspaceId = user?.workspaceId ?? "";

  const {
    data: profiles,
    isLoading,
    error,
  } = useWorkspaceAccounts(workspaceId);
  console.log("Workspace accounts:", profiles);

  if (isLoading) return <p>Loading accounts...</p>;
  if (error) return <p>Error loading accounts.</p>;
  if (!profiles || profiles.length === 0)
    return <p>No accounts connected to this workspace.</p>;

  return (
    <>
      <AccountCards profiles={profiles?.data} />
    </>
  );
};

export default Accounts;
