"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical, Trash2 } from "lucide-react";
import Image from "next/image";
import { useDeleteWorkspaceAccount } from "@/services/workspace-social-media-platforms.service";

import facebook from "@/assets/facebook.svg";
import instagram from "@/assets/instagram.svg";
import twitter from "@/assets/twitter.svg";
import linkedin from "@/assets/linkedin.svg";

const platformIcons: Record<string, string> = {
  facebook,
  instagram,
  twitter,
  linkedin,
};

type Profile = {
  id: string;
  imageUrl: string;
  name: string;
  platform: string;
  timeAgo?: string;
};

export default function AccountCards({ profiles }: { profiles: Profile[] }) {
  const deleteWorkspaceAccountMutation = useDeleteWorkspaceAccount();

  const handleDisconnect = async (id: string, platform: string) => {
    console.log(id, platform);
    const payload = { id, platform };

    deleteWorkspaceAccountMutation.mutate(payload, {
      onSuccess: (data) => {
        console.log(data);
      },
    });
  };
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {profiles.map((profile) => (
          <Card
            key={profile.id}
            className="relative bg-muted p-4 rounded-xl shadow-sm dark:bg-background"
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="absolute top-3 right-3 hover:bg-accent hover:text-accent-foreground p-1 rounded-sm transition-colors">
                  <EllipsisVertical className="h-5 w-5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem
                  onClick={() => handleDisconnect(profile.id, profile.platform)}
                  disabled={deleteWorkspaceAccountMutation.isPending}
                  className="text-destructive focus:text-destructive cursor-pointer"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  {deleteWorkspaceAccountMutation.isPending
                    ? "Disconnecting..."
                    : "Disconnect"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <CardContent className="flex flex-col items-center gap-2 p-0">
              {profile.imageUrl ? (
                <Image
                  src={profile.imageUrl}
                  alt={profile.name || "Profile picture"}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
              ) : (
                <div className="flex w-16 h-16 items-center justify-center rounded-full bg-background dark:bg-muted">
                  {platformIcons[profile.platform] && (
                    // Decorative: the platform name is written below.
                    <Image
                      src={platformIcons[profile.platform]}
                      alt=""
                      width={36}
                      height={36}
                    />
                  )}
                </div>
              )}

              <span className="text-sm text-muted-foreground">
                {profile.platform}
              </span>

              <span className="font-medium text-center">{profile.name}</span>

              {profile.timeAgo && (
                <span className="text-sm text-muted-foreground">
                  {profile.timeAgo}
                </span>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
