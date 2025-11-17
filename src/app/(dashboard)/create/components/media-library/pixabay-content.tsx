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

interface PixabayMedia {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  artist: string;
  artistUrl: string;
  likes: number;
  downloads: number;
  type: "image" | "video";
  tags: string[];
}

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='Segoe UI, Roboto, Arial' font-size='20'%3EMedia unavailable%3C/text%3E%3C/svg%3E";

// Mock data for when API is unavailable
const MOCK_MEDIA = [
  {
    id: "mock-1",
    title: "Abstract Art",
    thumbnail: "https://picsum.photos/400/400?random=40",
    url: "https://picsum.photos/800/600?random=40",
    artist: "Art Creator",
    artistUrl: "https://pixabay.com/users/artcreator",
    likes: 567,
    downloads: 1234,
    type: "image" as const,
    tags: ["abstract", "art", "design"],
  },
  {
    id: "mock-2",
    title: "Nature Scene",
    thumbnail: "https://picsum.photos/400/400?random=41",
    url: "https://picsum.photos/800/600?random=41",
    artist: "Nature Lover",
    artistUrl: "https://pixabay.com/users/naturelover",
    likes: 890,
    downloads: 2100,
    type: "image" as const,
    tags: ["nature", "landscape", "outdoors"],
  },
  {
    id: "mock-3",
    title: "Ocean Waves Video",
    thumbnail: "https://picsum.photos/400/400?random=42",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    artist: "Video Creator",
    artistUrl: "https://pixabay.com/users/videocreator",
    likes: 1200,
    downloads: 3500,
    type: "video" as const,
    tags: ["ocean", "waves", "nature", "video"],
  },
  {
    id: "mock-4",
    title: "City Traffic Video",
    thumbnail: "https://picsum.photos/400/400?random=43",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
    artist: "Urban Filmmaker",
    artistUrl: "https://pixabay.com/users/urbanfilmmaker",
    likes: 800,
    downloads: 2100,
    type: "video" as const,
    tags: ["city", "traffic", "urban", "video"],
  },
  {
    id: "mock-5",
    title: "Mountain View",
    thumbnail: "https://picsum.photos/400/400?random=44",
    url: "https://picsum.photos/800/600?random=44",
    artist: "Mountain Photographer",
    artistUrl: "https://pixabay.com/users/mountainphotographer",
    likes: 1200,
    downloads: 2800,
    type: "image" as const,
    tags: ["mountain", "view", "scenic"],
  },
  {
    id: "mock-6",
    title: "Forest Walk Video",
    thumbnail: "https://picsum.photos/400/400?random=45",
    url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    artist: "Nature Walker",
    artistUrl: "https://pixabay.com/users/naturewalker",
    likes: 950,
    downloads: 1800,
    type: "video" as const,
    tags: ["forest", "walk", "nature", "video"],
  },
];

const PixabayContent: React.FC = () => {
  const { selectedMedia, addSelectedMedia, removeSelectedMedia } =
    useMediaLibraryStore();
  const [media, setMedia] = useState<PixabayMedia[]>([]);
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
  const [preview, setPreview] = useState<PixabayMedia | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // debounce timer
  const debounceRef = useRef<number | null>(null);

  // API configuration
  const PIXABAY_API_KEY = process.env.NEXT_PUBLIC_PIXABAY_API_KEY;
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

        if (!PIXABAY_API_KEY) {
          console.warn(
            "[Pixabay] No API key configured, switching to mock data"
          );
          setUseMockData(true);
          setError(null);
          return fetchMedia(query, pageNum, 0);
        }

        // Use different endpoints for images vs videos
        const apiUrl =
          mediaType === "videos"
            ? "https://pixabay.com/api/videos/"
            : "https://pixabay.com/api/";

        const response = await axios.get(apiUrl, {
          params: {
            key: PIXABAY_API_KEY,
            q: query,
            per_page: perPage,
            page: pageNum,
            // For images endpoint
            ...(mediaType === "images" && { image_type: "photo" }),
            // For videos endpoint
            ...(mediaType === "videos" && { video_type: "all" }),
            // For "all" type, use images endpoint with no type filter
            orientation: "all",
            category: "all",
            min_width: 0,
            min_height: 0,
            colors: "all",
            editors_choice: false,
            safesearch: true,
            order: "popular",
          },
          timeout: 15000,
        });

        const results = response.data.hits || [];
        console.log(
          `[Pixabay] Fetched ${results.length} results for type: ${mediaType} from ${apiUrl}`
        );
        console.log(`[Pixabay] Sample result:`, results[0]);

        const formattedResults: PixabayMedia[] = results.map((item: any) => {
          if (mediaType === "videos") {
            // Handle video response structure
            return {
              id: item.id.toString(),
              title: item.tags || `Video by ${item.user}`,
              thumbnail:
                item.videos?.large?.thumbnail ||
                item.videos?.medium?.thumbnail ||
                item.videos?.small?.thumbnail,
              url:
                item.videos?.large?.url ||
                item.videos?.medium?.url ||
                item.videos?.small?.url,
              artist: item.user,
              artistUrl: `https://pixabay.com/users/${item.user}-${item.user_id}/`,
              likes: item.likes,
              downloads: item.downloads,
              type: "video" as const,
              tags: item.tags ? item.tags.split(", ") : [],
            };
          } else {
            // Handle image response structure
            return {
              id: item.id.toString(),
              title: item.tags || `Image by ${item.user}`,
              thumbnail: item.webformatURL,
              url: item.largeImageURL || item.webformatURL,
              artist: item.user,
              artistUrl: `https://pixabay.com/users/${item.user}-${item.user_id}/`,
              likes: item.likes,
              downloads: item.downloads,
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
        console.error("[Pixabay] fetchMedia error:", err);

        if (err?.response) {
          if (err.response.status === 400) {
            setError(
              "Invalid Pixabay API key. Please check your configuration."
            );
          } else if (err.response.status === 403) {
            setError(
              "Pixabay API access forbidden. Rate limit may be exceeded."
            );
          } else if (err.response.status >= 500) {
            setError("Pixabay API server error. Please try again later.");
          } else {
            setError(`Pixabay API error: ${err.response.status}`);
          }
        } else if (err?.request) {
          console.warn("[Pixabay] Network error, switching to mock data");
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
    [PIXABAY_API_KEY, perPage, useMockData, mediaType]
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

  const handleMediaSelect = (mediaItem: PixabayMedia) => {
    const isSelected = selectedMedia.some((m) => m.id === mediaItem.id);
    if (isSelected) {
      removeSelectedMedia(mediaItem.id);
    } else {
      addSelectedMedia({
        ...mediaItem,
        source: "pixabay",
        license: "Pixabay License",
        creator: mediaItem.artist,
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
            <h3 className="text-lg font-semibold">Pixabay Media</h3>
            <p className="text-xs text-muted-foreground">
              Free stock photos and videos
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
          aria-label="Pixabay search form"
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
              <Input
                placeholder="Search for media..."
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                className="pl-7 pr-7 h-8 text-sm"
                aria-label="Search Pixabay"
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
                          alt="Pixabay media"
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
                : "Search for free media to get started."}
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

export default PixabayContent;
