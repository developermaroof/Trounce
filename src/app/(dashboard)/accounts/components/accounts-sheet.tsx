"use client";

import type { SocialPlatform } from "../types/index";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useAccountsSheetStore } from "../store/use-accounts-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  useTwitterAuthorization,
  useLinkedInAuthorization,
  useFacebookAuthorization,
} from "@/services/social-media-platforms.service";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import instance from "@/lib/axios";

import facebook from "@/assets/facebook.svg";
import instagram from "@/assets/instagram.svg";
import twitter from "@/assets/twitter.svg";
import linkedin from "@/assets/linkedin.svg";
import pinterest from "@/assets/pinterest.svg";

const platforms: SocialPlatform[] = [
  {
    name: "Facebook Page",
    type: "Social",
    icon: facebook,
  },
  {
    name: "Instagram Business",
    type: "Social",
    icon: instagram,
  },
  {
    name: "Twitter",
    type: "Social",
    icon: twitter,
  },
  {
    name: "LinkedIn",
    type: "Social",
    icon: linkedin,
  },
  {
    name: "Pinterest",
    type: "Social",
    icon: pinterest,
  },
];

export default function AccountsSheet() {
  const { openAccountsSheet, setOpenAccountsSheet } = useAccountsSheetStore();
  const twitterAuthMutation = useTwitterAuthorization();
  const linkedInAuthMutation = useLinkedInAuthorization();
  const facebookAuthMutation = useFacebookAuthorization();
  const searchParams = useSearchParams();

  // Get user data to access workspaceId
  const user = useUserAuthStore((state) => state.user);

  useEffect(() => {
    const success = searchParams.get("success");
    const error = searchParams.get("error");

    if (success === "linkedin_connected") {
      console.log("LinkedIn account connected successfully!");
    } else if (success === "twitter_connected") {
      console.log("Twitter account connected successfully!");
    } else if (success === "facebook_connected") {
      console.log("Facebook account connected successfully!");
    }

    if (error === "linkedin_auth_failed") {
      console.error("LinkedIn authentication failed. Please try again.");
    } else if (error === "twitter_auth_failed") {
      console.error("Twitter authentication failed. Please try again.");
    } else if (error === "facebook_auth_failed") {
      console.error("Facebook authentication failed. Please try again.");
    } else if (error === "missing_code") {
      console.error("Authentication failed. Missing authorization code.");
    } else if (error === "connection_failed") {
      console.error("Failed to connect account. Please try again.");
    } else if (error === "missing_workspace") {
      console.error("Missing workspace information. Please try again.");
    }
  }, [searchParams]);

  const handlePlatformConnect = async (platformName: string) => {
    if (platformName === "Twitter") {
      try {
        // Store workspaceId and mode in localStorage before redirect
        if (user?.workspaceId) {
          localStorage.setItem("twitter_auth_workspaceId", user.workspaceId);
          localStorage.setItem("twitter_auth_mode", "connect");
          console.log(
            "Stored Twitter workspaceId and mode in localStorage:",
            user.workspaceId,
            "connect"
          );
        } else {
          console.warn("No workspaceId found in user data");
        }

        const response = await twitterAuthMutation.mutateAsync();

        if (response.data?.authorizeUrl) {
          window.location.href = response.data.authorizeUrl;
        } else {
          console.error("Failed to get Twitter authorization URL");
        }
      } catch (error) {
        console.error("Twitter authorization error:", error);
      }
    } else if (platformName === "LinkedIn") {
      try {
        // Store workspaceId for LinkedIn as well
        if (user?.workspaceId) {
          localStorage.setItem("linkedin_auth_workspaceId", user.workspaceId);
          console.log(
            "Stored LinkedIn workspaceId in localStorage:",
            user.workspaceId
          );
        } else {
          console.warn("No workspaceId found in user data");
          return; // Don't proceed without workspaceId
        }

        const response = await linkedInAuthMutation.mutateAsync();

        if (response.data?.authURL) {
          window.location.href = response.data.authURL;
        } else {
          console.error("Failed to get LinkedIn authorization URL");
        }
      } catch (error) {
        console.error("LinkedIn authorization error:", error);
      }
    } else if (platformName === "Facebook Page") {
      try {
        // Store workspaceId for Facebook
        if (user?.workspaceId) {
          localStorage.setItem("facebook_auth_workspaceId", user.workspaceId);
          console.log(
            "Stored Facebook workspaceId in localStorage:",
            user.workspaceId
          );
        } else {
          console.warn("No workspaceId found in user data");
          return; // Don't proceed without workspaceId
        }

        // Make GET request to get the Facebook OAuth URL
        const response = await facebookAuthMutation.mutateAsync();

        // The API returns the OAuth URL as a string (either in data or as the response itself)
        let oauthUrl: string;

        if (typeof response.data === "string") {
          // The API returns the OAuth URL as a JSON string (with quotes)
          // Try to parse it as JSON first to remove quotes
          try {
            const parsed = JSON.parse(response.data);
            oauthUrl =
              typeof parsed === "string"
                ? parsed
                : parsed.url || parsed.authURL || parsed.redirectUrl;
          } catch {
            // If parsing fails, it's already a plain string URL
            // Remove any surrounding quotes that might be present
            oauthUrl = response.data.replace(/^["']|["']$/g, "").trim();
          }
        } else if (
          response.data?.authURL ||
          response.data?.redirectUrl ||
          response.data?.url
        ) {
          // If the URL is nested in the response object
          oauthUrl =
            response.data.authURL ||
            response.data.redirectUrl ||
            response.data.url;
        } else {
          console.error(
            "Failed to get Facebook authorization URL from response:",
            response
          );
          return;
        }

        // Ensure we have a valid URL (starts with http)
        if (!oauthUrl || !oauthUrl.startsWith("http")) {
          console.error("Invalid OAuth URL:", oauthUrl);
          return;
        }

        // Redirect to Facebook OAuth URL
        window.location.href = oauthUrl;
      } catch (error) {
        console.error("Facebook authorization error:", error);
      }
    } else {
      console.log(`${platformName} connection coming soon!`);
    }
  };

  const isLoading = (platformName: string) => {
    if (platformName === "Twitter") return twitterAuthMutation.isPending;
    if (platformName === "LinkedIn") return linkedInAuthMutation.isPending;
    if (platformName === "Facebook Page") return facebookAuthMutation.isPending;
    return false;
  };

  return (
    <Sheet open={openAccountsSheet} onOpenChange={setOpenAccountsSheet}>
      <SheetContent
        side="right"
        className="w-full h-full sm:max-w-md md:max-w-lg px-6 py-6 flex flex-col !gap-0"
      >
        <div className="space-y-2 mb-6">
          <SheetTitle>Connect profiles</SheetTitle>
          <p className="text-sm text-muted-foreground">
            Connect social media profiles by clicking below.
          </p>
        </div>

        <ScrollArea className="flex-1 pr-2">
          <div className="space-y-2">
            {platforms.map(({ name, type, icon }) => (
              <Button
                key={name}
                variant="outline"
                className="w-full justify-between px-4 py-5 border border-border bg-muted hover:bg-muted/70 rounded-xl text-left"
                onClick={() => handlePlatformConnect(name)}
                disabled={isLoading(name)}
              >
                <div className="flex items-center gap-3">
                  <Image src={icon} alt={name} width={24} height={24} />
                  <div className="flex flex-col items-start">
                    <p className="text-sm font-medium">{name}</p>
                    <p className="text-xs text-muted-foreground">{type}</p>
                  </div>
                </div>
                {isLoading(name) ? (
                  <div className="w-4 h-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                )}
              </Button>
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
