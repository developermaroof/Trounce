// components/post-preview.tsx
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { usePostContentStore } from "../../store/use-post-content-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useAgencyStore } from "@/app/(dashboard)/settings/store/use-agency-store";
import { agencyService } from "@/services/agency.service";
import { Twitter, Linkedin, VideoIcon, FileText } from "lucide-react";

const TwitterPreview: React.FC = () => {
  const { caption, mediaFiles, videoUrls, selectedProfileDetails } =
    usePostContentStore();
  const { user } = useUserAuthStore();
  const { agency } = useAgencyStore();
  const [imageError, setImageError] = React.useState(false);

  // Generate initials from user name for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Get agency image URL if available
  const getAgencyImageUrl = () => {
    if (agency && agency.images && agency.images.length > 0) {
      return agencyService.getLatestAgencyImage(agency);
    }
    return "";
  };

  const agencyImageUrl = getAgencyImageUrl();
  const twitterProfile = React.useMemo(
    () =>
      selectedProfileDetails.find(
        (profile) => profile.platform?.toLowerCase() === "twitter"
      ),
    [selectedProfileDetails]
  );

  const formatHandle = (handle?: string) => {
    if (!handle) return null;
    return handle.startsWith("@") ? handle : `@${handle}`;
  };

  const userFullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.fullName || "User";
  const twitterDisplayName = twitterProfile?.name || userFullName;
  const twitterAvatarSrc = imageError
    ? ""
    : twitterProfile?.avatar || agencyImageUrl;

  React.useEffect(() => {
    setImageError(false);
  }, [twitterProfile?.avatar, agencyImageUrl]);

  const handleImageError = () => {
    setImageError(true);
  };

  const getTwitterGridLayout = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count === 3) return "grid-cols-2";
    if (count === 4) return "grid-cols-2";
    return "grid-cols-2";
  };

  const getTwitterImageClass = (index: number, total: number) => {
    if (total === 1) return "aspect-video";
    if (total === 2) return "aspect-square";
    if (total === 3) {
      if (index === 0) return "aspect-video col-span-2";
      return "aspect-square";
    }
    if (total === 4) return "aspect-square";
    return "aspect-square";
  };

  return (
    <div className="bg-background text-foreground p-4 rounded-xl border space-y-4 shadow-sm max-w-md">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={twitterAvatarSrc}
            alt={twitterDisplayName}
            onError={handleImageError}
          />
          <AvatarFallback>{getInitials(twitterDisplayName)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-sm">{twitterDisplayName}</p>
          <p className="text-xs text-muted-foreground">
            {twitterProfile?.username
              ? `Twitter · ${formatHandle(twitterProfile.username)}`
              : "Twitter"}
          </p>
        </div>
      </div>
      {caption && (
        <div className="text-sm whitespace-pre-line text-foreground">
          {caption}
        </div>
      )}
      {(mediaFiles.length > 0 || videoUrls.length > 0) && (
        <div
          className={`grid gap-1 ${getTwitterGridLayout(
            mediaFiles.length + videoUrls.length
          )} rounded-xl overflow-hidden`}
        >
          {/* Display uploaded media files */}
          {mediaFiles.slice(0, 4).map((file, i) => (
            <div
              key={`file-${i}`}
              className={`relative bg-muted ${getTwitterImageClass(
                i,
                mediaFiles.length + videoUrls.length
              )} overflow-hidden`}
            >
              {file.type.startsWith("image/") ? (
                <img
                  src={URL.createObjectURL(file)}
                  className="w-full h-full object-cover"
                  alt={`Media ${i + 1}`}
                />
              ) : file.type.startsWith("video/") ? (
                <video
                  src={URL.createObjectURL(file)}
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <FileText className="w-8 h-8 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {/* Display video URLs from media library */}
          {videoUrls.slice(0, 4 - mediaFiles.length).map((video, i) => (
            <div
              key={`video-${video.id}`}
              className={`relative bg-muted ${getTwitterImageClass(
                mediaFiles.length + i,
                mediaFiles.length + videoUrls.length
              )} overflow-hidden`}
            >
              <video
                src={video.url}
                className="w-full h-full object-cover"
                controls
                preload="metadata"
                poster={video.thumbnail}
              >
                Your browser does not support the video tag.
              </video>
              {/* Video duration overlay */}
              {video.duration && (
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                  {Math.floor(video.duration / 60)}:
                  {(video.duration % 60).toString().padStart(2, "0")}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t">
        <span>10:30 AM · Mar 15, 2025</span>
        <span>🌐</span>
      </div>
    </div>
  );
};

const LinkedInPreview: React.FC = () => {
  const { caption, mediaFiles, videoUrls, selectedProfileDetails } =
    usePostContentStore();
  const { user } = useUserAuthStore();
  const { agency } = useAgencyStore();
  const [imageError, setImageError] = React.useState(false);

  // Generate initials from user name for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Get agency image URL if available
  const getAgencyImageUrl = () => {
    if (agency && agency.images && agency.images.length > 0) {
      return agencyService.getLatestAgencyImage(agency);
    }
    return "";
  };

  const agencyImageUrl = getAgencyImageUrl();
  const linkedInProfile = React.useMemo(
    () =>
      selectedProfileDetails.find(
        (profile) => profile.platform?.toLowerCase() === "linkedin"
      ),
    [selectedProfileDetails]
  );

  const userFullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.fullName || "User";
  const linkedInDisplayName = linkedInProfile?.name || userFullName;
  const linkedInAvatarSrc = imageError
    ? ""
    : linkedInProfile?.avatar || agencyImageUrl;

  React.useEffect(() => {
    setImageError(false);
  }, [linkedInProfile?.avatar, agencyImageUrl]);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="bg-background text-foreground p-4 rounded-xl border space-y-4 shadow-sm max-w-md">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={linkedInAvatarSrc}
            alt={linkedInDisplayName}
            onError={handleImageError}
          />
          <AvatarFallback>{getInitials(linkedInDisplayName)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-sm">{linkedInDisplayName}</p>
          <p className="text-xs text-muted-foreground">
            {linkedInProfile?.username
              ? `LinkedIn · ${linkedInProfile.username}`
              : "LinkedIn"}
          </p>
          <p className="text-xs text-muted-foreground">1h · 🌐</p>
        </div>
      </div>
      {caption && (
        <div className="text-sm whitespace-pre-line text-foreground">
          {caption}
        </div>
      )}
      {(mediaFiles.length > 0 || videoUrls.length > 0) && (
        <div className="space-y-2">
          {/* Show only the first media file for LinkedIn */}
          <div className="relative bg-muted rounded-lg overflow-hidden">
            {mediaFiles.length > 0 ? (
              // Show uploaded file
              mediaFiles[0].type.startsWith("image/") ? (
                <div className="relative w-full max-h-96 overflow-hidden">
                  <img
                    src={URL.createObjectURL(mediaFiles[0])}
                    className="w-full h-auto object-contain"
                    alt="LinkedIn post media"
                  />
                </div>
              ) : mediaFiles[0].type.startsWith("video/") ? (
                <video
                  src={URL.createObjectURL(mediaFiles[0])}
                  className="w-full max-h-60 object-cover"
                  controls
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="flex items-center justify-center h-40">
                  <FileText className="w-8 h-8 text-gray-500" />
                </div>
              )
            ) : videoUrls.length > 0 ? (
              // Show video URL
              <video
                src={videoUrls[0].url}
                className="w-full max-h-60 object-cover"
                controls
                preload="metadata"
                poster={videoUrls[0].thumbnail}
              >
                Your browser does not support the video tag.
              </video>
            ) : null}
          </div>

          {/* Show warning if there are multiple media files */}
          {mediaFiles.length + videoUrls.length > 1 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <p className="text-xs text-yellow-800 font-medium">
                  LinkedIn Restriction
                </p>
              </div>
              <p className="text-xs text-yellow-700 mt-1">
                LinkedIn only supports one image/video per post. Only the first
                media will be posted.
              </p>
              <p className="text-xs text-yellow-600 mt-1">
                {mediaFiles.length + videoUrls.length - 1} additional media
                file(s) will be ignored.
              </p>
            </div>
          )}
        </div>
      )}
      <div className="flex justify-between text-xs text-muted-foreground pt-2">
        <div className="flex gap-4">
          <span>Like</span>
          <span>Comment</span>
          <span>Repost</span>
          <span>Send</span>
        </div>
      </div>
    </div>
  );
};

const PostPreview: React.FC = () => {
  const { previewPlatform, selectedPlatforms, setPreviewPlatform } =
    usePostContentStore();
  const { caption, mediaFiles } = usePostContentStore();

  const hasContent = caption.trim() || mediaFiles.length > 0;
  const hasSelectedPlatforms = selectedPlatforms.length > 0;

  if (!hasContent && !hasSelectedPlatforms) {
    return (
      <div className="max-w-md mx-auto py-4 space-y-4">
        <div className="bg-card p-4 rounded-xl border space-y-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[90%]" />
          <Skeleton className="h-4 w-[85%]" />
          <Skeleton className="w-full h-48 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-md mx-auto py-4 space-y-4">
      {/* Floating Platform Toggle Buttons */}
      {hasSelectedPlatforms && (
        <div className="sticky top-4 z-10 mb-4">
          <div className="flex gap-2 justify-center bg-background/80 backdrop-blur-md rounded-full p-2 border shadow-lg">
            {selectedPlatforms.includes("Twitter") && (
              <button
                onClick={() => setPreviewPlatform("twitter")}
                className={`px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-all duration-200 font-medium ${
                  previewPlatform === "twitter"
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:scale-105"
                }`}
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </button>
            )}
            {selectedPlatforms.includes("LinkedIn") && (
              <button
                onClick={() => setPreviewPlatform("linkedin")}
                className={`px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-all duration-200 font-medium ${
                  previewPlatform === "linkedin"
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:scale-105"
                }`}
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </button>
            )}
          </div>
        </div>
      )}

      {/* Preview Content */}
      <div className="pt-2">
        {previewPlatform === "twitter" ? (
          <TwitterPreview />
        ) : (
          <LinkedInPreview />
        )}
      </div>
    </div>
  );
};

export default PostPreview;
