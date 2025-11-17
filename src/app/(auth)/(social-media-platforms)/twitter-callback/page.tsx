"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { twitterCallback } from "@/routes/social-media-platforms.api";
import AuthLoading from "@/app/(auth)/loading";

export default function TwitterCallback() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(true);

  const oauth_token = searchParams.get("oauth_token");
  const oauth_verifier = searchParams.get("oauth_verifier");

  useEffect(() => {
    const handleCallback = async () => {
      if (!oauth_token || !oauth_verifier) {
        console.error("Missing Twitter authorization parameters");
        router.push("/accounts");
        return;
      }

      try {
        console.log("Processing Twitter callback...");
        console.log("oauth_token:", oauth_token);
        console.log("oauth_verifier:", oauth_verifier);

        // Get workspaceId and mode from localStorage
        const storedWorkspaceId = localStorage.getItem(
          "twitter_auth_workspaceId"
        );
        const storedMode = localStorage.getItem("twitter_auth_mode");
        console.log(
          "Retrieved workspaceId from localStorage:",
          storedWorkspaceId
        );
        console.log("Retrieved mode from localStorage:", storedMode);

        const response = await twitterCallback({
          oauth_token,
          oauth_verifier,
          workspaceId: storedWorkspaceId || undefined,
          mode: storedMode || "connect", // Default to 'connect' if not found
        });

        console.log("Twitter callback response:", response.data);

        if (response.data?.message === "Twitter account connected!") {
          console.log("Twitter account connected successfully!");

          if (response.data.userDetails) {
            console.log("Connected Twitter user:", response.data.userDetails);
          }

          // Invalidate React Query caches to refresh data
          queryClient.invalidateQueries({
            queryKey: ["agency-social-accounts"],
          });
          queryClient.invalidateQueries({ queryKey: ["workspace-accounts"] });

          // Clean up localStorage after successful connection
          localStorage.removeItem("twitter_auth_workspaceId");
          localStorage.removeItem("twitter_auth_mode");

          // Redirect to accounts page
          router.push("/accounts");
        } else {
          throw new Error("Unexpected response from server");
        }
      } catch (error) {
        console.error("Twitter callback error:", error);

        // Clean up localStorage on error as well
        localStorage.removeItem("twitter_auth_workspaceId");
        localStorage.removeItem("twitter_auth_mode");

        router.push("/accounts");
      } finally {
        setIsProcessing(false);
      }
    };

    handleCallback();
  }, [oauth_token, oauth_verifier, router]);

  return (
    <>
      <AuthLoading />
    </>
  );
}
