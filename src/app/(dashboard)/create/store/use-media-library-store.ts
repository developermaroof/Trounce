import { create } from "zustand";

interface MediaLibraryStore {
  isOpen: boolean;
  activeTab: string;
  searchQuery: string;
  selectedMedia: any[];
  setIsOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedMedia: (media: any[]) => void;
  addSelectedMedia: (media: any) => void;
  removeSelectedMedia: (mediaId: string) => void;
  clearSelectedMedia: () => void;
  clearSearchQuery: () => void;
  applySelection: () => Promise<void>;
}

export const useMediaLibraryStore = create<MediaLibraryStore>((set, get) => ({
  isOpen: false,
  activeTab: "openverse",
  searchQuery: "",
  selectedMedia: [],
  setIsOpen: (open) => set({ isOpen: open }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedMedia: (media) => set({ selectedMedia: media }),
  addSelectedMedia: (media) =>
    set((state) => ({
      selectedMedia: [...state.selectedMedia, media],
    })),
  removeSelectedMedia: (mediaId) =>
    set((state) => ({
      selectedMedia: state.selectedMedia.filter((m) => m.id !== mediaId),
    })),
  clearSelectedMedia: () => set({ selectedMedia: [] }),
  clearSearchQuery: () => set({ searchQuery: "" }),
  applySelection: async () => {
    const { selectedMedia } = get();

    if (selectedMedia.length === 0) {
      return;
    }

    try {
      // Separate images and videos
      const imageItems = selectedMedia.filter((item) => item.type === "image");
      const videoItems = selectedMedia.filter((item) => item.type === "video");

      const files: File[] = [];
      const videoUrls: any[] = [];

      // Process images (convert to File objects)
      for (const mediaItem of imageItems) {
        try {
          // Fetch the image from URL
          const response = await fetch(mediaItem.url || mediaItem.thumbnail);
          if (!response.ok) {
            continue;
          }

          const blob = await response.blob();

          // Create a File object from the blob
          const fileName = mediaItem.title
            ? `${mediaItem.title.replace(/[^a-zA-Z0-9]/g, "_")}.${
                blob.type.split("/")[1] || "jpg"
              }`
            : `media_${mediaItem.id}.${blob.type.split("/")[1] || "jpg"}`;

          const file = new File([blob], fileName, { type: blob.type });
          files.push(file);
        } catch (error) {
          // Skip failed image processing
        }
      }

      // Process videos (store URLs and metadata)
      for (const mediaItem of videoItems) {
        try {
          if (mediaItem.url) {
            // Attempt to download the remote video so we can upload it as a real file
            const response = await fetch(mediaItem.url);
            if (response.ok) {
              const blob = await response.blob();
              const extension =
                mediaItem.url.split(".").pop()?.split("?")[0] || "mp4";
              const fileName = mediaItem.title
                ? `${mediaItem.title.replace(
                    /[^a-zA-Z0-9]/g,
                    "_"
                  )}.${extension}`
                : `video_${mediaItem.id}.${extension}`;
              const fileType = blob.type || "video/mp4";
              const file = new File([blob], fileName, { type: fileType });
              files.push(file);
            }

            videoUrls.push({
              id: mediaItem.id,
              title: mediaItem.title,
              url: mediaItem.url,
              thumbnail: mediaItem.thumbnail,
              duration: mediaItem.duration,
              source: mediaItem.source,
              creator: mediaItem.creator,
              type: "video",
            });
          }
        } catch (error) {
          // Skip failed video processing
        }
      }

      // Import the post content store dynamically to avoid circular dependencies
      const { usePostContentStore } = await import("./use-post-content-store");
      const { addMediaFile, addVideoUrl } = usePostContentStore.getState();

      // Add image and video files to the post content
      files.forEach((file) => addMediaFile(file));

      // Add video URLs to the post content
      videoUrls.forEach((video) => {
        if (addVideoUrl) {
          addVideoUrl(video);
        }
      });

      // Clear the selected media and close the sheet
      set({ selectedMedia: [], isOpen: false });
    } catch (error) {
      // Handle selection application errors silently
    }
  },
}));
