"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import "../globals.css";
import Header from "@/components/layout/header";
import { SuperAdminSidebar } from "@/components/layout/sidebar/superadmin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { Loader2 } from "lucide-react";
import instance from "@/lib/axios";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());
  const [isVerifying, setIsVerifying] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();
  const token = useAuthTokenStore((state) => state.token);

  useEffect(() => {
    const verifySuperAdminAccess = async () => {
      // Initialize token from localStorage first
      const initializeToken = useAuthTokenStore.getState().initializeToken;
      initializeToken();

      // Wait a bit for state to update
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Get fresh token after initialization
      const currentToken = useAuthTokenStore.getState().token;
      const localStorageToken =
        typeof window !== "undefined"
          ? localStorage.getItem("auth_token")
          : null;

      // Use the token from store or localStorage (prefer localStorage as source of truth)
      const tokenToUse = localStorageToken || currentToken || token;

      try {
        // Check if token exists
        if (!tokenToUse) {
          router.push("/superadminlogin");
          return;
        }

        // Get userId from localStorage (saved during login)
        const userId = localStorage.getItem("superadmin_user_id");

        if (!userId) {
          router.push("/superadminlogin");
          return;
        }

        try {
          // Call backend endpoint to get user details
          const response = await instance.get(
            `/superAdmin/superAdminGetById/${userId}`
          );

          // Extract userType from response
          const userType = response.data?.userType;

          // Check if userType is "superadmin"
          const isSuperAdmin = userType === "superadmin";

          if (isSuperAdmin) {
            setIsAuthorized(true);
          } else {
            // Clear token and userId since not authorized
            localStorage.removeItem("auth_token");
            localStorage.removeItem("superadmin_user_id");
            router.push("/login");
            return;
          }
        } catch (apiError: any) {
          // On error, clear credentials and redirect to login
          localStorage.removeItem("auth_token");
          localStorage.removeItem("superadmin_user_id");
          router.push("/superadminlogin");
          return;
        }
      } catch (error: any) {
        // On error, redirect to superadmin login
        router.push("/superadminlogin");
        return;
      } finally {
        setIsVerifying(false);
      }
    };

    verifySuperAdminAccess();
  }, [token, router]);

  // Show loading while verifying
  if (isVerifying) {
    return (
      <html lang="en" suppressHydrationWarning>
        <body>
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">
                Verifying access...
              </p>
            </div>
          </div>
        </body>
      </html>
    );
  }

  // Don't render anything if not authorized (redirect is in progress)
  if (!isAuthorized) {
    return null;
  }

  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <body>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <SidebarProvider>
                <SuperAdminSidebar />
                <SidebarInset>
                  <Header />
                  {children}
                </SidebarInset>
              </SidebarProvider>
              <Toaster />
            </ThemeProvider>
          </QueryClientProvider>
        </body>
      </html>
    </>
  );
}
