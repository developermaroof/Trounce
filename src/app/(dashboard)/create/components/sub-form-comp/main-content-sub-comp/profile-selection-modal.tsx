import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search } from "lucide-react";
import { SocialProfile, PlatformIconMap } from "../../../types/index";

interface ProfileSelectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connectedProfiles: SocialProfile[];
  selectedProfiles: string[];
  onProfileToggle: (profileId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  getPlatformIcon: (platform: string) => React.ReactNode;
  mediaFilesCount?: number;
}

const ProfileSelectionModal: React.FC<ProfileSelectionModalProps> = ({
  open,
  onOpenChange,
  connectedProfiles,
  selectedProfiles,
  onProfileToggle,
  searchQuery,
  onSearchChange,
  getPlatformIcon,
  mediaFilesCount = 0,
}) => {
  const filteredProfiles = connectedProfiles.filter(
    (profile) =>
      profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      profile.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (profile.username &&
        profile.username.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Profiles to publish to</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Select social profiles ({connectedProfiles.length} connected)
          </div>

          {/* LinkedIn restriction warning */}
          {mediaFilesCount > 1 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <p className="text-sm text-yellow-800 font-medium">
                  LinkedIn Restriction
                </p>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                LinkedIn only supports one image/video per post. You have{" "}
                {mediaFilesCount} media files selected.
              </p>
            </div>
          )}
          {connectedProfiles.length > 0 && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search profiles"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9"
              />
            </div>
          )}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredProfiles.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {connectedProfiles.length === 0
                  ? "No social profiles connected to this workspace"
                  : "No profiles match your search"}
              </div>
            ) : (
              filteredProfiles.map((profile) => {
                const isLinkedInWithMultipleMedia =
                  profile.platform === "LinkedIn" && mediaFilesCount > 1;
                const isSelected = selectedProfiles.includes(profile.id);

                return (
                  <div
                    key={profile.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg hover:bg-muted cursor-pointer ${
                      isLinkedInWithMultipleMedia && !isSelected
                        ? "opacity-60"
                        : ""
                    }`}
                    onClick={() => onProfileToggle(profile.id)}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => onProfileToggle(profile.id)}
                      className="data-[state=checked]:bg-primary"
                      disabled={isLinkedInWithMultipleMedia && !isSelected}
                    />
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={profile.avatar} alt={profile.name} />
                      <AvatarFallback>
                        {getPlatformIcon(profile.platform)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">
                          {profile.name}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {profile.platform}
                        </span>
                        {isLinkedInWithMultipleMedia && !isSelected && (
                          <span className="text-xs text-yellow-600 font-medium">
                            (Restricted)
                          </span>
                        )}
                      </div>
                      {profile.username && (
                        <p className="text-xs text-muted-foreground truncate">
                          @{profile.username}
                        </p>
                      )}
                      {isLinkedInWithMultipleMedia && !isSelected && (
                        <p className="text-xs text-yellow-600">
                          Multiple media files not supported
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileSelectionModal;
