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
      const workspaceId =
        localStorage.getItem("twitter_auth_workspaceId") || undefined;
      const mode = localStorage.getItem("twitter_auth_mode") || "connect";

      if (!oauth_token || !oauth_verifier) {
        router.push("/accounts?error=missing_code");
        return;
      }

      try {
        await twitterCallback({
          oauth_token,
          oauth_verifier,
          workspaceId,
          mode,
        });
        queryClient.invalidateQueries({ queryKey: ["agency-social-accounts"] });
        queryClient.invalidateQueries({ queryKey: ["workspace-accounts"] });
        router.push("/accounts?success=twitter_connected");
      } catch {
        router.push("/accounts?error=twitter_auth_failed");
      } finally {
        localStorage.removeItem("twitter_auth_workspaceId");
        localStorage.removeItem("twitter_auth_mode");
        setIsProcessing(false);
      }
    };

    handleCallback();
  }, [oauth_token, oauth_verifier, router, queryClient]);

  return (
    <>
      <AuthLoading />
    </>
  );
}
