"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useFacebookCallback } from "@/services/social-media-platforms.service";

export default function FacebookCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(true);

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");
  const error_description = searchParams.get("error_description");

  const facebookCallbackMutation = useFacebookCallback();

  useEffect(() => {
    const handleCallback = async () => {
      const workspaceId =
        localStorage.getItem("facebook_auth_workspaceId") || undefined;

      if (error) {
        router.push("/accounts?error=facebook_auth_failed");
        return;
      }
      if (!code) {
        router.push("/accounts?error=missing_code");
        return;
      }

      facebookCallbackMutation.mutate(
        { code, state: state || undefined, workspaceId },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ["agency-social-accounts"],
            });
            queryClient.invalidateQueries({ queryKey: ["workspace-accounts"] });
            localStorage.removeItem("facebook_auth_workspaceId");
            router.push("/accounts?success=facebook_connected");
          },
          onError: () => {
            localStorage.removeItem("facebook_auth_workspaceId");
            router.push("/accounts?error=connection_failed");
          },
        }
      );
    };

    handleCallback();
  }, [
    code,
    state,
    error,
    error_description,
    router,
    facebookCallbackMutation,
    queryClient,
  ]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Connecting to Facebook...
          </h2>
          <p className="text-gray-600">
            Please wait while we complete the connection.
          </p>
        </div>
      </div>
    </div>
  );
}
