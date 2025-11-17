// OpenVerseContent.updated.tsx
"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Image as ImageIcon, Eye, Search, X, Check } from "lucide-react";
import { useMediaLibraryStore } from "../../store/use-media-library-store";

interface OpenverseMedia {
  id: string;
  title: string | null;
  thumbnail: string | null;
  url: string;
  foreign_landing_url: string;
  license: string;
  creator: string | null;
  tags: string[];
  type: "image";
}

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='Segoe UI, Roboto, Arial' font-size='20'%3EImage unavailable%3C/text%3E%3C/svg%3E";

// Mock data for when API is unavailable
const MOCK_IMAGES = [
  {
    id: "mock-1",
    title: "Beautiful Landscape",
    thumbnail: "https://picsum.photos/400/400?random=1",
    url: "https://picsum.photos/800/600?random=1",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["landscape", "nature", "beautiful"],
    type: "image" as const,
  },
  {
    id: "mock-2",
    title: "Abstract Art",
    thumbnail: "https://picsum.photos/400/400?random=2",
    url: "https://picsum.photos/800/600?random=2",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["abstract", "art", "colorful"],
    type: "image" as const,
  },
  {
    id: "mock-3",
    title: "City Architecture",
    thumbnail: "https://picsum.photos/400/400?random=3",
    url: "https://picsum.photos/800/600?random=3",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["city", "architecture", "urban"],
    type: "image" as const,
  },
  {
    id: "mock-4",
    title: "Ocean Waves",
    thumbnail: "https://picsum.photos/400/400?random=4",
    url: "https://picsum.photos/800/600?random=4",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["ocean", "waves", "blue"],
    type: "image" as const,
  },
  {
    id: "mock-5",
    title: "Mountain View",
    thumbnail: "https://picsum.photos/400/400?random=5",
    url: "https://picsum.photos/800/600?random=5",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["mountain", "view", "scenic"],
    type: "image" as const,
  },
  {
    id: "mock-6",
    title: "Forest Path",
    thumbnail: "https://picsum.photos/400/400?random=6",
    url: "https://picsum.photos/800/600?random=6",
    foreign_landing_url: "https://picsum.photos",
    license: "CC0",
    creator: "Picsum Photos",
    tags: ["forest", "path", "green"],
    type: "image" as const,
  },
];

const OpenVerseContent: React.FC = () => {
  const { selectedMedia, addSelectedMedia, removeSelectedMedia } =
    useMediaLibraryStore();
  const [media, setMedia] = useState<OpenverseMedia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [localSearchQuery, setLocalSearchQuery] = useState("");
  const [searchInputValue, setSearchInputValue] = useState("");

  const [totalResults, setTotalResults] = useState<number | null>(null);
  const [useMockData, setUseMockData] = useState(false);

  // preview modal
  const [preview, setPreview] = useState<OpenverseMedia | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // debounce timer
  const debounceRef = useRef<number | null>(null);

  // load more functionality

  // API configuration
  const perPage = 15;

  const fetchMedia = useCallback(
    async (query: string, pageNum: number, retryCount = 0): Promise<void> => {
      try {
        setError(null);
        setLoading(true);

        // If we're using mock data, return mock results
        if (useMockData) {
          const mockResults = MOCK_IMAGES.slice(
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
          setHasMore(pageNum * perPage < MOCK_IMAGES.length);
          setTotalResults(MOCK_IMAGES.length);
          setLoading(false);
          return;
        }

        // Use a more reliable Openverse API endpoint
        let baseUrl =
          process.env.NEXT_PUBLIC_OPENVERSE_API ||
          (typeof window !== "undefined" &&
            (window as any).NEXT_PUBLIC_OPENVERSE_API) ||
          (process.env.VITE_OPENVERSE_API as string) ||
          "";

        // fallback to working Openverse endpoints
        if (!baseUrl) {
          // Try the main Openverse API endpoint
          baseUrl = "https://api.openverse.engineering/v1";
          console.warn(
            "[Openverse] Using fallback official endpoint:",
            baseUrl
          );
        }

        // Use alternative endpoint on retry
        if (retryCount > 0) {
          baseUrl = "https://api.openverse.engineering/v1";
          console.warn(
            "[Openverse] Retrying with alternative endpoint:",
            baseUrl
          );
        }

        // validate baseUrl is absolute
        try {
          // URL constructor will throw if not absolute
          new URL(baseUrl);
        } catch {
          setError(
            "Configured OPENVERSE API base URL is invalid. Check your environment variable (NEXT_PUBLIC_OPENVERSE_API or VITE_OPENVERSE_API)."
          );
          setLoading(false);
          console.error("Invalid OPENVERSE API URL:", baseUrl);
          return;
        }

        // Normalize endpoint to ensure it ends with /images
        let apiEndpoint = baseUrl;
        if (/\/v1\/?$/i.test(baseUrl)) {
          apiEndpoint = `${baseUrl}images`;
        } else if (!/\/images\/?$/i.test(baseUrl)) {
          apiEndpoint = `${baseUrl.replace(/\/$/, "")}/images`;
        } else {
          apiEndpoint = baseUrl;
        }

        // Build final URL with safe params
        const urlObj = new URL(apiEndpoint);
        const params = new URLSearchParams({
          q: query,
          page: String(pageNum),
          page_size: String(perPage),
          license_type: "all",
        });

        // hints: if Openverse ignores unknown parameters, these are fine;
        // remove them if your endpoint rejects unknown params.
        params.set("size", "medium");
        params.set("aspect_ratio", "square");

        urlObj.search = params.toString();
        const finalUrl = urlObj.toString();

        console.debug("[Openverse] Requesting:", finalUrl);

        // perform request with proper headers
        const response = await axios.get(finalUrl, {
          // Provide a short timeout to catch unreachable endpoints quickly
          timeout: 15000,
          headers: {
            Accept: "application/json",
            "User-Agent": "TrounceApp/1.0",
          },
        });

        // parse results robustly
        const results = response.data?.results || [];
        const total = response.data?.count ?? response.data?.total ?? null;

        const formattedResults: OpenverseMedia[] = results.map((item: any) => ({
          id: String(item.id),
          title: item.title || null,
          thumbnail: item.thumbnail || item.thumbnail_url || null,
          url: item.url || item.source_url || "",
          foreign_landing_url: item.foreign_landing_url || item.url || "",
          license: item.license || "Unknown",
          creator: item.creator || null,
          tags: Array.isArray(item.tags)
            ? item.tags
                .map((t: any) => (typeof t === "string" ? t : t.name || ""))
                .filter(Boolean)
            : [],
          type: "image" as const,
        }));

        setMedia((prev) => {
          if (pageNum === 1) {
            return formattedResults;
          }
          // Filter out duplicates based on ID to prevent duplicate keys
          const existingIds = new Set(prev.map((item) => item.id));
          const newItems = formattedResults.filter(
            (item) => !existingIds.has(item.id)
          );
          return [...prev, ...newItems];
        });
        setPage(pageNum);
        setHasMore(results.length === perPage);
        setTotalResults(typeof total === "number" ? total : null);
      } catch (err: any) {
        console.error("[Openverse] fetchMedia error:", err);

        if (err?.response) {
          // server responded with status code outside 2xx
          console.error("Response status:", err.response.status);
          console.error("Response data:", err.response.data);

          if (err.response.status === 401) {
            // Try alternative endpoint on 401, but only once
            if (retryCount === 0) {
              console.warn(
                "[Openverse] 401 error, trying alternative endpoint..."
              );
              return fetchMedia(query, pageNum, 1);
            }
            // If retry also failed, switch to mock data
            console.warn("[Openverse] API unavailable, switching to mock data");
            setUseMockData(true);
            setError(null);
            // Retry with mock data
            return fetchMedia(query, pageNum, 0);
          } else if (err.response.status === 403) {
            setError(
              "Access forbidden. The Openverse API may have rate limiting or access restrictions."
            );
          } else if (err.response.status === 404) {
            setError(
              "Openverse API endpoint not found. The API may have changed or be temporarily unavailable."
            );
          } else if (err.response.status >= 500) {
            setError(
              "Openverse API server error. Please try again later or check if the service is available."
            );
          } else {
            setError(
              `Openverse API error: ${err.response.status} ${
                err.response.statusText || ""
              }`
            );
          }
        } else if (err?.request) {
          // request made but no response - switch to mock data
          console.error("No response (request):", err.request);
          console.warn("[Openverse] Network error, switching to mock data");
          setUseMockData(true);
          setError(null);
          // Retry with mock data
          return fetchMedia(query, pageNum, 0);
        } else {
          setError(`Error: ${err.message || "Unknown error occurred"}`);
        }

        // If this is a retry and still failing, show a helpful message
        if (retryCount > 0) {
          setError(
            "Openverse API is currently unavailable. Please try again later or check your internet connection."
          );
        }

        setMedia([]);
        setHasMore(false);
        setTotalResults(null);
      } finally {
        setLoading(false);
      }
    },
    [perPage, useMockData]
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
  }, [localSearchQuery]);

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

  const handleMediaSelect = (mediaItem: OpenverseMedia) => {
    const isSelected = selectedMedia.some((m) => m.id === mediaItem.id);
    if (isSelected) {
      removeSelectedMedia(mediaItem.id);
    } else {
      addSelectedMedia({
        ...mediaItem,
        source: "openverse",
        license: mediaItem.license,
        creator: mediaItem.creator,
      });
    }
  };

  const isMediaSelected = (mediaId: string) =>
    selectedMedia.some((m) => m.id === mediaId);

  const getMediaIcon = () => {
    return <ImageIcon className="h-4 w-4" />;
  };

  const getLicenseColor = (license: string) => {
    if (license.includes("CC0"))
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    if (license.includes("CC BY-SA"))
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    if (license.includes("CC BY"))
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
  };

  const clearAllSelections = () => {
    selectedMedia.forEach((m) => removeSelectedMedia(m.id));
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
            <h3 className="text-lg font-semibold">Openverse Media</h3>
            <p className="text-xs text-muted-foreground">Free-to-use images</p>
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

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="space-y-2"
          aria-label="Openverse search form"
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
              <Input
                placeholder="Search for images..."
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                className="pl-7 pr-7 h-8 text-sm"
                aria-label="Search Openverse"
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
          {totalResults ? ` (${totalResults} total)` : ""}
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
                          alt="Openverse image"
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
                          aria-label="Preview image"
                        >
                          <Eye className="h-3 w-3" />
                        </button>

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
              <div className="text-sm font-medium truncate">Image Preview</div>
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
              <img
                src={preview.thumbnail || preview.url || PLACEHOLDER}
                alt="Image preview"
                className="max-w-full max-h-full object-contain rounded-md"
                style={{ maxHeight: "calc(90vh - 120px)" }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OpenVerseContent;
