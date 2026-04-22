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
import { toast } from "sonner";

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

    const successMessages: Record<string, string> = {
      linkedin_connected: "LinkedIn account connected",
      twitter_connected: "Twitter account connected",
      facebook_connected: "Facebook account connected",
    };
    const errorMessages: Record<string, string> = {
      linkedin_auth_failed: "LinkedIn authentication failed. Please try again.",
      twitter_auth_failed: "Twitter authentication failed. Please try again.",
      facebook_auth_failed: "Facebook authentication failed. Please try again.",
      missing_code: "Authentication failed. Missing authorization code.",
      connection_failed: "Failed to connect account. Please try again.",
      missing_workspace: "Select a workspace first, then try again.",
    };

    if (success && successMessages[success]) toast.success(successMessages[success]);
    if (error && errorMessages[error]) toast.error(errorMessages[error]);
  }, [searchParams]);

  const handlePlatformConnect = async (platformName: string) => {
    if (!user?.workspaceId) {
      toast.error("Select a workspace first, then try again.");
      return;
    }

    const remember = (prefix: string, extra?: Record<string, string>) => {
      localStorage.setItem(`${prefix}_auth_workspaceId`, user.workspaceId);
      if (extra) {
        for (const [k, v] of Object.entries(extra)) {
          localStorage.setItem(`${prefix}_auth_${k}`, v);
        }
      }
    };

    const extractUrl = (data: unknown): string | null => {
      if (!data) return null;
      if (typeof data === "string") {
        try {
          const parsed = JSON.parse(data);
          if (typeof parsed === "string") return parsed;
          if (parsed && typeof parsed === "object") {
            const p = parsed as Record<string, unknown>;
            return (
              (p.authorizeUrl as string | undefined) ||
              (p.authURL as string | undefined) ||
              (p.url as string | undefined) ||
              (p.redirectUrl as string | undefined) ||
              null
            );
          }
        } catch {
          return data.replace(/^["']|["']$/g, "").trim();
        }
      }
      if (typeof data === "object") {
        const p = data as Record<string, unknown>;
        return (
          (p.authorizeUrl as string | undefined) ||
          (p.authURL as string | undefined) ||
          (p.url as string | undefined) ||
          (p.redirectUrl as string | undefined) ||
          null
        );
      }
      return null;
    };

    try {
      let response: { data: unknown } | null = null;
      if (platformName === "Twitter") {
        remember("twitter", { mode: "connect" });
        response = await twitterAuthMutation.mutateAsync();
      } else if (platformName === "LinkedIn") {
        remember("linkedin");
        response = await linkedInAuthMutation.mutateAsync();
      } else if (platformName === "Facebook Page") {
        remember("facebook");
        response = await facebookAuthMutation.mutateAsync();
      } else {
        toast.info(`${platformName} connection coming soon.`);
        return;
      }

      const target = extractUrl(response?.data);
      if (!target) {
        toast.error(`Couldn't start ${platformName} connection. Please try again.`);
        return;
      }
      window.location.href = target;
    } catch {
      toast.error(`Couldn't connect ${platformName}. Please try again.`);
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
