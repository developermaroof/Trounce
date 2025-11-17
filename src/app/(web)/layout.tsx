import { ThemeProvider } from "@/components/providers/theme-provider";
import ".././globals.css";
import Navbar from "@/components/layout/navbar";
import { navbarFeatures, navbarResources } from "@/content/web/navbar-content";
import Footer from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trounce App - AI meets Social Media",
  description:
    "We believe in creating lasting partnerships with our clients, focusing on long-term success through collaborative innovation and dedicated support.",
  openGraph: {
    url: "https://trounceapp.vercel.app/",
    title: "Trounce App",
    description:
      "We believe in creating lasting partnerships with our clients, focusing on long-term success through collaborative innovation and dedicated support.",
    images: [
      {
        url: "https://trounceapp.vercel.app/_next/static/media/placeholder.300ac90c.svg",
        alt: "Social media calendar interface",
      },
    ],
  },
};

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
      </body>
    </html>
  );
}
