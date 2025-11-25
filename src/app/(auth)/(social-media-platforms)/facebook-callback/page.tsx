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
      if (error) {
        console.error("Facebook OAuth error:", error, error_description);
        router.push("/accounts?error=facebook_auth_failed");
        return;
      }

      if (!code) {
        console.error("Missing Facebook authorization code");
        router.push("/accounts?error=missing_code");
        return;
      }

      try {
        console.log("Processing Facebook callback...");
        console.log("code:", code);
        console.log("state:", state);

        // Get workspaceId from localStorage
        const storedWorkspaceId = localStorage.getItem(
          "facebook_auth_workspaceId"
        );
        console.log(
          "Retrieved workspaceId from localStorage:",
          storedWorkspaceId
        );

        facebookCallbackMutation.mutate(
          {
            code,
            state: state || undefined,
            workspaceId: storedWorkspaceId || undefined,
          },
          {
            onSuccess: (response) => {
              console.log("Facebook callback response:", response.data);

              if (response.data?.message === "Facebook account connected!") {
                console.log("Facebook account connected successfully!");

                if (response.data.userDetails) {
                  console.log(
                    "Connected Facebook user:",
                    response.data.userDetails
                  );
                }

                // Invalidate React Query caches to refresh data
                queryClient.invalidateQueries({
                  queryKey: ["agency-social-accounts"],
                });
                queryClient.invalidateQueries({
                  queryKey: ["workspace-accounts"],
                });

                // Clean up localStorage after successful connection
                localStorage.removeItem("facebook_auth_workspaceId");

                // Redirect to accounts page
                router.push("/accounts?success=facebook_connected");
              } else {
                throw new Error("Unexpected response from server");
              }
            },
            onError: (error: any) => {
              console.error("Facebook callback error:", error);
              router.push(
                `/accounts?error=${
                  error?.response?.data?.message || "callback_failed"
                }`
              );
            },
          }
        );
      } catch (error: any) {
        console.error("Facebook callback error:", error);
        router.push("/accounts?error=callback_failed");
      }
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
