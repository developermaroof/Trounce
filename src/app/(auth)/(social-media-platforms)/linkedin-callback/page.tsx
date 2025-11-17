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
      if (error) {
        console.error("LinkedIn OAuth error:", error, error_description);
        router.push("/accounts?error=linkedin_auth_failed");
        return;
      }

      if (!code) {
        console.error("Missing LinkedIn authorization code");
        router.push("/accounts?error=missing_code");
        return;
      }

      try {
        console.log("Processing LinkedIn callback...");
        console.log("Authorization code:", code);
        console.log("State:", state);

        // Get workspaceId from localStorage like Twitter does
        const storedWorkspaceId = localStorage.getItem(
          "linkedin_auth_workspaceId"
        );
        console.log(
          "Retrieved workspaceId from localStorage:",
          storedWorkspaceId
        );

        if (!storedWorkspaceId) {
          console.error("No workspaceId found in localStorage");
          router.push("/accounts?error=missing_workspace");
          return;
        }

        const response = await linkedInCallback({
          code,
          workspaceId: storedWorkspaceId,
        });

        console.log("LinkedIn callback response:", response.data);

        if (response.data) {
          console.log("LinkedIn account connected successfully!");

          if (response.data.sub) {
            console.log(
              "Connected LinkedIn user:",
              response.data.fullName || response.data.email
            );
          }

          // Invalidate React Query caches to refresh data
          queryClient.invalidateQueries({ queryKey: ["agency-social-accounts"] });
          queryClient.invalidateQueries({ queryKey: ["workspace-accounts"] });

          // Clean up localStorage after successful connection
          localStorage.removeItem("linkedin_auth_workspaceId");

          router.push("/accounts?success=linkedin_connected");
        } else {
          throw new Error("Unexpected response from server");
        }
      } catch (error: any) {
        console.error("LinkedIn callback error:", error);
        const errorMessage = error.response?.data?.error || "connection_failed";

        // Clean up localStorage on error as well
        localStorage.removeItem("linkedin_auth_workspaceId");

        router.push(`/accounts?error=${errorMessage}`);
      } finally {
        setIsProcessing(false);
      }
    };

    handleCallback();
  }, [code, state, error, error_description, router]);

  return (
    <>
      <AuthLoading />
    </>
  );
}
