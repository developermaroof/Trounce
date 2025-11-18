"use client";

import React, { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search, Check, Calendar } from "lucide-react";
import { useCreateSheetStore } from "@/app/(dashboard)/create/store/use-create-post-store";
import MediaLibrarySheet from "./components/media-library-sheet";
import { UPLOADS_BASE_URL } from "@/routes/posts.api";
import { useGetWorkspaceMonthlyPosts } from "@/services/posts.service";
import type { Post } from "@/routes/posts.api";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useAuthTokenStore } from "@/store/use-auth-token-store";

const postPageContent = {
  header: "Create your first post",
  subtext:
    "Easy to get followers when they are most engaged! Design posts and schedule when to post.",
  features: [
    "Choose from different post variations, including general",
    "Determine posting schedule according to you",
    "Use pre-designed templates to get started quickly",
  ],
};

export default function CreatePostsPage() {
  const { setOpenCreatePostSheet } = useCreateSheetStore();
  const { user } = useUserAuthStore();
  const { initializeToken } = useAuthTokenStore();

  // Initialize token from localStorage on component mount
  useEffect(() => {
    initializeToken();
  }, [initializeToken]);

  // Dynamic date calculation - get last 30 days
  const getLast30DaysData = () => {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    return {
      displayText: "Last 30 Days",
      startDate: thirtyDaysAgo,
      endDate: now,
    };
  };

  const last30DaysData = getLast30DaysData();
  const workspaceId = user?.workspaceId;

  // Get current month posts using TanStack Query
  const now = React.useMemo(() => new Date(), []);
  const currentMonth = React.useMemo(() => now.getMonth() + 1, [now]); // 1-12
  const currentYear = React.useMemo(() => now.getFullYear(), [now]);

  const {
    data: postsResponse,
    isLoading: loading,
    error: queryError,
    refetch: fetchPosts,
  } = useGetWorkspaceMonthlyPosts(
    workspaceId || "",
    currentMonth,
    currentYear,
    !!workspaceId
  );

  // Filter posts to last 30 days
  const posts = React.useMemo(() => {
    // The API returns posts array directly in postsResponse.data
    if (!postsResponse?.data) {
      return [];
    }

    // The API returns posts directly in postsResponse.data
    const allPosts = postsResponse.data;

    // Filter to only include posts from the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const filteredPosts = allPosts.filter((post: Post) => {
      const postDate = new Date(post.postDate);
      return postDate >= thirtyDaysAgo && postDate <= now;
    });

    return filteredPosts;
  }, [postsResponse, now]);

  const error = queryError?.message || null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Helper function to check if file is a video
  const isVideoFile = (filename: string) => {
    return /\.(mp4|avi|mov|wmv|flv|webm|mkv|m4v)$/i.test(filename);
  };

  // Helper function to check if file is an image
  const isImageFile = (filename: string) => {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(filename);
  };

  // Helper function to render media item (image or video)
  const renderMediaItem = (filename: string, index: number) => {
    const mediaUrl = `${UPLOADS_BASE_URL}/uploads/${filename}`;
    const isVideo = isVideoFile(filename);
    const isImage = isImageFile(filename);

    if (isVideo) {
      return (
        <div key={index} className="w-full h-full relative">
          <video
            src={mediaUrl}
            className="w-full h-full object-cover"
            controls
            preload="metadata"
            onError={(e) => {
              const target = e.target as HTMLVideoElement;
              target.style.display = "none";
            }}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      );
    } else if (isImage) {
      return (
        <div key={index} className="w-full h-full">
          <img
            src={mediaUrl}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
      );
    }
    return null;
  };

  const renderPostCard = (post: Post) => (
    <Card
      key={post._id}
      className="mb-6 hover:shadow-lg transition-all duration-300 border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
    >
      <CardContent className="p-0">
        {/* Top Section: Content, Platform, Date - Compact */}
        <div className="p-4 pb-3">
          {/* Header with platform badge */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0 pr-3">
              <h3 className="font-semibold text-sm leading-relaxed text-foreground line-clamp-2 mb-2">
                {post.caption.length > 120
                  ? `${post.caption.substring(0, 120)}...`
                  : post.caption}
              </h3>
            </div>
            <div className="flex-shrink-0">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                {post.platform}
              </span>
            </div>
          </div>

          {/* Date and time */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(post.postDate)}</span>
          </div>
        </div>

        {/* Bottom Section: Post Media - Fixed height container (50% of card) */}
        {post.postMedia && post.postMedia.length > 0 && (
          <div className="h-48 bg-muted/20">
            {post.postMedia.length === 1 ? (
              <div className="w-full h-full">
                {renderMediaItem(post.postMedia[0], 0)}
              </div>
            ) : post.postMedia.length === 2 ? (
              <div className="grid grid-cols-2 h-full gap-1">
                {post.postMedia
                  .slice(0, 2)
                  .map((filename, index) => renderMediaItem(filename, index))}
              </div>
            ) : (
              <div className="grid grid-cols-3 h-full gap-1">
                {post.postMedia
                  .slice(0, 3)
                  .map((filename, index) => renderMediaItem(filename, index))}
              </div>
            )}
          </div>
        )}

        {/* Fallback: Media from detailed collection if postMedia is empty */}
        {(!post.postMedia || post.postMedia.length === 0) &&
          post.media &&
          post.media.length > 0 && (
            <div className="h-48 bg-muted/20">
              {post.media.flatMap(
                (mediaItem) =>
                  mediaItem.files
                    ?.slice(0, 3)
                    .map((file, fileIndex) => {
                      const isImage = file.type === "image";
                      const isVideo = file.type === "video";
                      const mediaUrl = `${UPLOADS_BASE_URL}${file.url}`;

                      if (isVideo) {
                        return (
                          <div
                            key={`${mediaItem._id}-${fileIndex}`}
                            className="w-full h-full relative"
                          >
                            <video
                              src={mediaUrl}
                              className="w-full h-full object-cover"
                              controls
                              preload="metadata"
                              onError={(e) => {
                                const target = e.target as HTMLVideoElement;
                                target.style.display = "none";
                              }}
                            >
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        );
                      } else if (isImage) {
                        return (
                          <div
                            key={`${mediaItem._id}-${fileIndex}`}
                            className="w-full h-full"
                          >
                            <img
                              src={mediaUrl}
                              alt=""
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                              }}
                            />
                          </div>
                        );
                      }
                      return null;
                    })
                    .filter(Boolean) || []
              )}
            </div>
          )}

        {/* No Media Fallback */}
        {(!post.postMedia || post.postMedia.length === 0) &&
          (!post.media || post.media.length === 0) && (
            <div className="h-48 bg-muted/20 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-muted flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-xs">No media</p>
              </div>
            </div>
          )}
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search"
            className="pl-9 pr-4 py-2 h-8 text-sm bg-muted border border-border focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="whitespace-nowrap">
            {loading
              ? "Loading..."
              : `${posts.length} post(s) from ${last30DaysData.displayText}`}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => fetchPosts()}
            disabled={loading}
            className="h-8 w-8"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="rounded-lg border bg-background p-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="rounded-lg border bg-background p-8">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error: {error}</p>
            <Button onClick={() => fetchPosts()} variant="outline">
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* No Posts - Show Create Content */}
      {!loading && !error && posts.length === 0 && (
        <ResizablePanelGroup
          direction="horizontal"
          className="rounded-lg border bg-background p-4 gap-4"
        >
          <ResizablePanel defaultSize={40} minSize={20} maxSize={60}>
            <Card className="h-full overflow-hidden">
              <CardContent className="p-0 flex items-center justify-center h-full relative">
                <Image
                  src="https://images.unsplash.com/photo-1683721003111-070bcc053d8b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyZWF0ZXBvc3QlMjBzb2NpYWwlMjBtZWRpYXxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Social Media Content Creation"
                  className="rounded-md object-cover"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </CardContent>
            </Card>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize={60}>
            <div className="flex flex-col justify-center gap-4 h-full p-2 md:p-4">
              <h2 className="text-xl font-semibold">
                {postPageContent.header}
              </h2>
              <p className="text-sm text-muted-foreground">
                {postPageContent.subtext}
              </p>
              <ul className="pl-1 text-sm text-muted-foreground space-y-2">
                {postPageContent.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Button onClick={() => setOpenCreatePostSheet(true)}>
                  Create
                </Button>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      )}

      {/* Has Posts - Show Posts Grid */}
      {!loading && !error && posts.length > 0 && (
        <div className="rounded-lg border bg-background p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-semibold">
                {last30DaysData.displayText} Posts
              </h2>
              <p className="text-sm text-muted-foreground">
                {posts.length} post(s) created in the last 30 days
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(renderPostCard)}
          </div>
        </div>
      )}

      {/* Media Library Sheet */}
      <MediaLibrarySheet />
    </div>
  );
}
