"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import ".././globals.css";
import Navbar from "@/components/layout/navbar";
import { navbarFeatures, navbarResources } from "@/content/web/navbar-content";
import Footer from "@/components/layout/footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function WebLayout({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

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
            <Navbar features={navbarFeatures} resources={navbarResources} />
            {children}
            <Footer />
          </ThemeProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
