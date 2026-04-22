"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { linkedInCallback } from "@/routes/social-media-platforms.api";
import AuthLoading from "@/app/(auth)/loading";

export default function LinkedInCallback() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(true);

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");
  const error_description = searchParams.get("error_description");

  useEffect(() => {
    const handleCallback = async () => {
      const workspaceId =
        localStorage.getItem("linkedin_auth_workspaceId") || undefined;

      if (error) {
        router.push("/accounts?error=linkedin_auth_failed");
        return;
      }
      if (!code) {
        router.push("/accounts?error=missing_code");
        return;
      }
      if (!workspaceId) {
        router.push("/accounts?error=missing_workspace");
        return;
      }

      try {
        await linkedInCallback({ code, workspaceId });
        queryClient.invalidateQueries({ queryKey: ["agency-social-accounts"] });
        queryClient.invalidateQueries({ queryKey: ["workspace-accounts"] });
        router.push("/accounts?success=linkedin_connected");
      } catch {
        router.push("/accounts?error=connection_failed");
      } finally {
        localStorage.removeItem("linkedin_auth_workspaceId");
        setIsProcessing(false);
      }
    };

    handleCallback();
  }, [code, state, error, error_description, router, queryClient]);

  return (
    <>
      <AuthLoading />
    </>
  );
}
