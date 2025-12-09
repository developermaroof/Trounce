"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import "../globals.css";
import Header from "@/components/layout/header";
import { SuperAdminSidebar } from "@/components/layout/sidebar/superadmin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { agencyApi } from "@/routes/agency.api";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const verifyAccess = async () => {
      try {
        // Initialize token from localStorage
        useAuthTokenStore.getState().initializeToken();

        // Get token and userId from localStorage
        const token = localStorage.getItem("auth_token");
        const userId = localStorage.getItem("superadmin_user_id");

        // If no token or userId, redirect to superadmin login
        if (!token || !userId) {
          router.push("/superadminlogin");
          return;
        }

        // Verify user is a superadmin by calling the API
        const response = await agencyApi.superAdminGetById(userId);

        // Check if user has superadmin role
        if (response?.userType === "superadmin") {
          setIsAuthorized(true);
        } else {
          // Not a superadmin, clear credentials and redirect
          localStorage.removeItem("auth_token");
          localStorage.removeItem("superadmin_user_id");
          useAuthTokenStore.getState().clearToken();
          router.push("/login");
        }
      } catch (error) {
        console.error("[SuperAdminLayout] Authorization failed:", error);
        // If verification fails, clear credentials and redirect
        localStorage.removeItem("auth_token");
        localStorage.removeItem("superadmin_user_id");
        useAuthTokenStore.getState().clearToken();
        router.push("/superadminlogin");
      }
    };

    verifyAccess();
  }, [router]);

  // Inactivity timeout: Auto-logout after 15 minutes of inactivity
  useEffect(() => {
    if (!isAuthorized) return;

    const INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 15 minutes in milliseconds
    let inactivityTimer: NodeJS.Timeout;

    const handleLogout = () => {
      // Show notification
      toast.error("Session expired due to inactivity", {
        description: "You have been logged out after 15 minutes of inactivity.",
        duration: 5000,
      });

      // Small delay to show the toast before redirect
      setTimeout(() => {
        // Clear all authentication data
        localStorage.removeItem("auth_token");
        localStorage.removeItem("superadmin_user_id");
        useAuthTokenStore.getState().clearToken();
        
        // Redirect to login
        router.push("/superadminlogin");
      }, 1000);
    };

    const resetTimer = () => {
      // Clear existing timer
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
      }

      // Set new timer
      inactivityTimer = setTimeout(() => {
        handleLogout();
      }, INACTIVITY_TIMEOUT);
    };

    // Activity events to track
    const activityEvents = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "click",
    ];

    // Add event listeners for all activity events
    activityEvents.forEach((event) => {
      document.addEventListener(event, resetTimer);
    });

    // Initialize timer
    resetTimer();

    // Cleanup
    return () => {
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
      }
      activityEvents.forEach((event) => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, [isAuthorized, router]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {!isAuthorized ? (
              // Show loading/verifying state
              <div className="flex h-screen items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Verifying access...</p>
                </div>
              </div>
            ) : (
              // Show SuperAdmin UI
              <SidebarProvider>
                <SuperAdminSidebar />
                <SidebarInset>
                  <Header />
                  {children}
                </SidebarInset>
              </SidebarProvider>
            )}
            <Toaster />
          </ThemeProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
