"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import ".././globals.css";
import Header from "@/components/layout/header";
import { DashboardSidebar } from "@/components/layout/sidebar/sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import CreatePostSheet from "./create/components/create-post-sheet";
import AccountsSheet from "./accounts/components/accounts-sheet";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import DashboardGuard from "@/components/dashboard/dashboard-guard";
import DemoModeBanner from "@/components/shared/demo-mode-banner";
import { Toaster } from "sonner";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());
  const initializeToken = useAuthTokenStore((state) => state.initializeToken);

  useEffect(() => {
    initializeToken();
  }, []);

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
              <DashboardGuard>
                <SidebarProvider>
                  <DashboardSidebar />
                  <SidebarInset>
                    <Header />
                    <DemoModeBanner />
                    <CreatePostSheet />
                    <AccountsSheet />
                    {children}
                  </SidebarInset>
                </SidebarProvider>
                <Toaster position="top-right" richColors closeButton />
              </DashboardGuard>
            </ThemeProvider>
          </QueryClientProvider>
        </body>
      </html>
    </>
  );
}
