"use client";
import React from "react";
import { X, Calendar, Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Post } from "@/routes/posts.api";
import { getUploadUrl } from "@/routes/posts.api";

interface PostDetailsModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PostDetailsModal: React.FC<PostDetailsModalProps> = ({
  post,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !post) return null;

  // Debug: Log the post structure to see what data we have
  console.log("Post data:", post);
  console.log("postMedia:", post.postMedia);
  console.log("media:", post.media);

  const postDate = new Date(post.postDate);
  const formattedDate = postDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] mx-4 bg-background border border-border rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold capitalize">
                {post.platform}
              </h2>
              <p className="text-sm text-muted-foreground">Social Media Post</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <ScrollArea className="max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Date and Platform */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate}</span>
                <span>•</span>
                <span>{formatTime(postDate)}</span>
              </div>
              <Badge variant="secondary" className="capitalize">
                {post.platform}
              </Badge>
            </div>

            {/* Caption */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                Caption
              </h3>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {post.caption}
                </p>
              </div>
            </div>

            {/* Media */}
            {post.media && post.media.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Media
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {post.media.map((mediaItem, index) => (
                    <div key={index} className="space-y-2">
                      {mediaItem.files.map((file, fileIndex) => (
                        <div key={fileIndex} className="relative">
                          {file.mimetype.startsWith("image/") ? (
                            <img
                              src={getUploadUrl(file.filename)}
                              alt={`Post media ${index + 1}`}
                              className="w-full h-48 object-cover rounded-lg border border-border"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                              }}
                            />
                          ) : file.mimetype.startsWith("video/") ? (
                            <video
                              src={getUploadUrl(file.filename)}
                              controls
                              className="w-full h-48 object-cover rounded-lg border border-border"
                              onError={(e) => {
                                const target = e.target as HTMLVideoElement;
                                target.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="w-full h-48 bg-muted rounded-lg border border-border flex items-center justify-center">
                              <p className="text-sm text-muted-foreground">
                                Unsupported media type
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Fallback: If no media array but postMedia exists, show basic file list */}
            {(!post.media || post.media.length === 0) &&
              post.postMedia &&
              post.postMedia.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    Media Files
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {post.postMedia.map((filename, index) => (
                      <div key={index} className="relative">
                        <img
                          src={getUploadUrl(filename)}
                          alt={`Post media ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg border border-border"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            // Try as video if image fails
                            const video = document.createElement("video");
                            video.src = getUploadUrl(filename);
                            video.controls = true;
                            video.className =
                              "w-full h-48 object-cover rounded-lg border border-border";
                            target.parentNode?.replaceChild(video, target);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};
