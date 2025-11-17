"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Image as ImageIcon,
  Video,
  ExternalLink,
  Eye,
  Search,
  X,
  Check,
  Play,
} from "lucide-react";
import { useMediaLibraryStore } from "../../store/use-media-library-store";

interface PexelsMedia {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  photographer: string;
  photographerUrl: string;
  width: number;
  height: number;
  type: "image" | "video";
  tags: string[];
}

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='Segoe UI, Roboto, Arial' font-size='20'%3EMedia unavailable%3C/text%3E%3C/svg%3E";

// Mock data for when API is unavailable
const MOCK_MEDIA = [
  {
    id: "mock-1",
    title: "Mountain Landscape",
    thumbnail: "https://picsum.photos/400/400?random=30",
    url: "https://picsum.photos/800/600?random=30",
    photographer: "Picsum Photos",
    photographerUrl: "https://pexels.com/@picsum",
    width: 800,
    height: 600,
    type: "image" as const,
    tags: ["nature", "mountains", "landscape"],
  },
  {
    id: "mock-2",
    title: "City Street",
    thumbnail: "https://picsum.photos/400/400?random=31",
    url: "https://picsum.photos/800/600?random=31",
    photographer: "Picsum Photos",
    photographerUrl: "https://pexels.com/@picsum",
    width: 800,
    height: 600,
    type: "image" as const,
    tags: ["urban", "city", "street"],
  },
  {
    id: "mock-3",
    title: "Ocean Waves Video",
    thumbnail: "https://picsum.photos/400/400?random=32",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    photographer: "Video Creator",
    photographerUrl: "https://pexels.com/@videocreator",
    width: 1280,
    height: 720,
    type: "video" as const,
    tags: ["ocean", "waves", "nature", "video"],
  },
  {
    id: "mock-4",
    title: "Forest Walk Video",
    thumbnail: "https://picsum.photos/400/400?random=33",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
    photographer: "Nature Filmmaker",
    photographerUrl: "https://pexels.com/@naturefilmmaker",
    width: 1280,
    height: 720,
    type: "video" as const,
    tags: ["forest", "walk", "nature", "video"],
  },
  {
    id: "mock-5",
    title: "Abstract Art",
    thumbnail: "https://picsum.photos/400/400?random=34",
    url: "https://picsum.photos/800/600?random=34",
    photographer: "Picsum Photos",
    photographerUrl: "https://pexels.com/@picsum",
    width: 800,
    height: 600,
    type: "image" as const,
    tags: ["abstract", "art", "colorful"],
  },
  {
    id: "mock-6",
    title: "Sunset Video",
    thumbnail: "https://picsum.photos/400/400?random=35",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    photographer: "Sunset Creator",
    photographerUrl: "https://pexels.com/@sunsetcreator",
    width: 1280,
    height: 720,
    type: "video" as const,
    tags: ["sunset", "sky", "beautiful", "video"],
  },
];

const PexelsContent: React.FC = () => {
  const { selectedMedia, addSelectedMedia, removeSelectedMedia } =
    useMediaLibraryStore();
  const [media, setMedia] = useState<PexelsMedia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [localSearchQuery, setLocalSearchQuery] = useState("");
  const [searchInputValue, setSearchInputValue] = useState("");
  const [useMockData, setUseMockData] = useState(false);
  const [mediaType, setMediaType] = useState<"all" | "images" | "videos">(
    "all"
  );

  // preview modal
  const [preview, setPreview] = useState<PexelsMedia | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // debounce timer
  const debounceRef = useRef<number | null>(null);

  // API configuration
  const PEXELS_API_KEY = process.env.NEXT_PUBLIC_PEXELS_API_KEY;
  const perPage = 15;

  const fetchMedia = useCallback(
    async (query: string, pageNum: number, retryCount = 0): Promise<void> => {
      try {
        setError(null);
        setLoading(true);

        // If we're using mock data, return mock results
        if (useMockData) {
          const mockResults = MOCK_MEDIA.slice(
            (pageNum - 1) * perPage,
            pageNum * perPage
          );
          setMedia((prev) => {
            if (pageNum === 1) {
              return mockResults;
            }
            const existingIds = new Set(prev.map((item) => item.id));
            const newItems = mockResults.filter(
              (item) => !existingIds.has(item.id)
            );
            return [...prev, ...newItems];
          });
          setPage(pageNum);
          setHasMore(pageNum * perPage < MOCK_MEDIA.length);
          setLoading(false);
          return;
        }

        if (!PEXELS_API_KEY) {
          console.warn(
            "[Pexels] No API key configured, switching to mock data"
          );
          setUseMockData(true);
          setError(null);
          return fetchMedia(query, pageNum, 0);
        }

        // Use different endpoints for images vs videos
        const apiUrl =
          mediaType === "videos"
            ? "https://api.pexels.com/videos/search"
            : "https://api.pexels.com/v1/search";

        const response = await axios.get(apiUrl, {
          headers: {
            Authorization: PEXELS_API_KEY,
          },
          params: {
            query,
            per_page: perPage,
            page: pageNum,
          },
          timeout: 15000,
        });

        const results =
          mediaType === "videos"
            ? response.data.videos || []
            : response.data.photos || [];

        const formattedResults: PexelsMedia[] = results.map((item: any) => {
          if (mediaType === "videos") {
            return {
              id: item.id.toString(),
              title: item.user?.name ? `Video by ${item.user.name}` : "Video",
              thumbnail: item.video_pictures?.[0]?.picture || item.image,
              url: item.video_files?.[0]?.link || item.url,
              photographer: item.user?.name || "Unknown",
              photographerUrl: item.user?.url || "#",
              width: item.width || 1920,
              height: item.height || 1080,
              type: "video" as const,
              tags: item.tags ? item.tags.map((tag: any) => tag.name) : [],
            };
          } else {
            return {
              id: item.id.toString(),
              title: item.alt || `Photo by ${item.photographer}`,
              thumbnail: item.src.medium,
              url: item.src.large2x || item.src.large,
              photographer: item.photographer,
              photographerUrl: item.photographer_url,
              width: item.width,
              height: item.height,
              type: "image" as const,
              tags: item.tags ? item.tags.split(", ") : [],
            };
          }
        });

        setMedia((prev) => {
          if (pageNum === 1) {
            return formattedResults;
          }
          const existingIds = new Set(prev.map((item) => item.id));
          const newItems = formattedResults.filter(
            (item) => !existingIds.has(item.id)
          );
          return [...prev, ...newItems];
        });
        setPage(pageNum);
        setHasMore(results.length === perPage);
      } catch (err: any) {
        console.error("[Pexels] fetchMedia error:", err);

        if (err?.response) {
          if (err.response.status === 401) {
            setError(
              "Invalid Pexels API key. Please check your configuration."
            );
          } else if (err.response.status === 403) {
            setError(
              "Pexels API access forbidden. Rate limit may be exceeded."
            );
          } else if (err.response.status >= 500) {
            setError("Pexels API server error. Please try again later.");
          } else {
            setError(`Pexels API error: ${err.response.status}`);
          }
        } else if (err?.request) {
          console.warn("[Pexels] Network error, switching to mock data");
          setUseMockData(true);
          setError(null);
          return fetchMedia(query, pageNum, 0);
        } else {
          setError(`Error: ${err.message || "Unknown error occurred"}`);
        }

        setMedia([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [PEXELS_API_KEY, perPage, useMockData, mediaType]
  );

  // initial load and when query changes
  useEffect(() => {
    // Reset media array when search query changes
    setMedia([]);
    setPage(1);
    setHasMore(true);
    setUseMockData(false); // Reset mock data flag

    if (localSearchQuery) {
      fetchMedia(localSearchQuery, 1);
    } else {
      fetchMedia("nature", 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localSearchQuery, mediaType]);

  // Debounce search input (keeps form submit behavior intact)
  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    if (!searchInputValue) return;
    debounceRef.current = window.setTimeout(() => {
      setLocalSearchQuery(searchInputValue.trim());
      setPage(1);
    }, 550);

    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [searchInputValue]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInputValue.trim()) {
      setLocalSearchQuery(searchInputValue.trim());
      setPage(1);
    }
  };

  const clearSearch = () => {
    setSearchInputValue("");
    setLocalSearchQuery("");
    setPage(1);
  };

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      if (localSearchQuery) {
        fetchMedia(localSearchQuery, page + 1);
      } else {
        fetchMedia("nature", page + 1);
      }
    }
  }, [hasMore, loading, localSearchQuery, page, fetchMedia]);

  const handleMediaSelect = (mediaItem: PexelsMedia) => {
    const isSelected = selectedMedia.some((m) => m.id === mediaItem.id);
    if (isSelected) {
      removeSelectedMedia(mediaItem.id);
    } else {
      addSelectedMedia({
        ...mediaItem,
        source: "pexels",
        license: "Pexels License",
        creator: mediaItem.photographer,
      });
    }
  };

  const isMediaSelected = (mediaId: string) =>
    selectedMedia.some((m) => m.id === mediaId);

  const clearAllSelections = () => {
    selectedMedia.forEach((m) => removeSelectedMedia(m.id));
  };

  const handleMediaTypeChange = (type: "all" | "images" | "videos") => {
    setMediaType(type);
    setMedia([]);
    setPage(1);
    setHasMore(true);
  };

  // keyboard close for modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="h-full flex flex-col p-4 space-y-4 bg-background overflow-hidden">
      {/* Header */}
      <div className="space-y-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Pexels Media</h3>
            <p className="text-xs text-muted-foreground">
              High-quality stock photos and videos
            </p>
          </div>

          {/* selection controls */}
          <div className="flex items-center gap-2">
            {selectedMedia.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllSelections}
                className="h-7 px-2 text-xs"
              >
                Clear ({selectedMedia.length})
              </Button>
            )}
            {useMockData && (
              <div className="text-xs text-amber-600 dark:text-amber-400">
                Demo Mode
              </div>
            )}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <Button
            variant={mediaType === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => handleMediaTypeChange("all")}
            disabled={loading}
            className="h-7 px-2 text-xs"
          >
            All
          </Button>
          <Button
            variant={mediaType === "images" ? "default" : "outline"}
            size="sm"
            onClick={() => handleMediaTypeChange("images")}
            disabled={loading}
            className="h-7 px-2 text-xs"
          >
            <ImageIcon className="h-3 w-3 mr-1" />
            Images
          </Button>
          <Button
            variant={mediaType === "videos" ? "default" : "outline"}
            size="sm"
            onClick={() => handleMediaTypeChange("videos")}
            disabled={loading}
            className="h-7 px-2 text-xs"
          >
            <Video className="h-3 w-3 mr-1" />
            Videos
          </Button>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="space-y-2"
          aria-label="Pexels search form"
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
              <Input
                placeholder="Search for media..."
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                className="pl-7 pr-7 h-8 text-sm"
                aria-label="Search Pexels"
              />
              {searchInputValue && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-muted"
                  aria-label="Clear search"
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Search Results Info */}
      {localSearchQuery && (
        <div className="text-xs text-muted-foreground flex-shrink-0">
          Results for &quot;{localSearchQuery}&quot;
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="p-2 bg-destructive/10 border border-destructive/20 rounded-md flex-shrink-0">
          <p className="text-xs text-destructive">{error}</p>
        </div>
      )}

      {/* Media Grid */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full bg-background" aria-live="polite">
          <div className="space-y-4 bg-background p-1">
            {loading ? (
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 15 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-2">
                      <Skeleton className="w-full aspect-square mb-2" />
                      <Skeleton className="h-3 w-3/4" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-5 gap-2">
                {media.map((mediaItem, index) => (
                  <Card
                    key={`${mediaItem.id}-${index}`}
                    className={`relative cursor-pointer transition-all hover:shadow-md ${
                      isMediaSelected(mediaItem.id)
                        ? "ring-2 ring-primary ring-offset-1"
                        : ""
                    }`}
                    onClick={() => handleMediaSelect(mediaItem)}
                    role="button"
                    aria-pressed={isMediaSelected(mediaItem.id)}
                    tabIndex={0}
                    onDoubleClick={() => setPreview(mediaItem)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        handleMediaSelect(mediaItem);
                      if (e.key === "p") setPreview(mediaItem);
                    }}
                  >
                    <CardContent className="p-2">
                      <div className="relative aspect-square mb-2 bg-surface">
                        <img
                          src={
                            mediaItem.thumbnail || mediaItem.url || PLACEHOLDER
                          }
                          alt="Pexels media"
                          className="w-full h-full object-cover rounded-md"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = PLACEHOLDER;
                          }}
                        />

                        {/* preview button */}
                        <button
                          type="button"
                          onClick={(ev) => {
                            ev.stopPropagation();
                            setPreview(mediaItem);
                          }}
                          title="Preview"
                          className="absolute top-1 right-1 bg-white/90 dark:bg-black/70 p-1 rounded shadow-sm opacity-100"
                          aria-label="Preview media"
                        >
                          <Eye className="h-3 w-3" />
                        </button>

                        {/* media type badge */}
                        <div className="absolute bottom-1 left-1">
                          <Badge
                            variant="secondary"
                            className="text-xs px-1 py-0.5"
                          >
                            {mediaItem.type === "video" ? (
                              <>
                                <Play className="h-2 w-2 mr-1" />
                                Video
                              </>
                            ) : (
                              <>
                                <ImageIcon className="h-2 w-2 mr-1" />
                                Image
                              </>
                            )}
                          </Badge>
                        </div>

                        {isMediaSelected(mediaItem.id) && (
                          <div className="absolute top-1 left-1 bg-primary text-primary-foreground rounded-full p-0.5">
                            <Check className="h-2 w-2" />
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Load More Button - appears at bottom of content */}
            {hasMore && media.length > 0 && (
              <div className="flex justify-center pt-4 pb-4">
                <Button
                  variant="outline"
                  onClick={loadMore}
                  disabled={loading}
                  className="px-6"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                      Loading...
                    </div>
                  ) : (
                    "Load More"
                  )}
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {!loading && media.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-center flex-shrink-0">
          <div className="space-y-2">
            <Search className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">
              {localSearchQuery
                ? "No media found matching your search."
                : "Search for beautiful media to get started."}
            </p>
          </div>
        </div>
      )}

      {/* Preview modal (simple, lightweight) */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Media preview"
          onClick={() => setPreview(null)}
        >
          <div
            className="max-w-4xl max-h-[90vh] w-full bg-background rounded-md overflow-hidden shadow-lg flex flex-col"
            onClick={(e) => e.stopPropagation()}
            ref={modalRef}
          >
            <div className="flex items-center justify-between p-3 border-b flex-shrink-0">
              <div className="text-sm font-medium truncate">Media Preview</div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-auto p-4 flex items-center justify-center">
              {preview.type === "video" ? (
                <video
                  src={preview.url || PLACEHOLDER}
                  controls
                  className="max-w-full max-h-full object-contain rounded-md"
                  style={{ maxHeight: "calc(90vh - 120px)" }}
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={preview.thumbnail || preview.url || PLACEHOLDER}
                  alt="Media preview"
                  className="max-w-full max-h-full object-contain rounded-md"
                  style={{ maxHeight: "calc(90vh - 120px)" }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PexelsContent;
