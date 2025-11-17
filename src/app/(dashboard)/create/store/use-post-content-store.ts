// store/use-post-content-store.ts
import { create } from "zustand";
import type { SocialProfile } from "../types";

interface VideoUrl {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration?: number;
  source: string;
  creator: string;
  type: "video";
}

interface PostContentStore {
  caption: string;
  mediaFiles: File[];
  videoUrls: VideoUrl[];
  selectedPlatforms: string[];
  previewPlatform: string;
  selectedProfileDetails: SocialProfile[];
  setCaption: (caption: string) => void;
  setMediaFiles: (files: File[]) => void;
  setVideoUrls: (urls: VideoUrl[]) => void;
  setSelectedPlatforms: (platforms: string[]) => void;
  setPreviewPlatform: (platform: string) => void;
  setSelectedProfileDetails: (profiles: SocialProfile[]) => void;
  addMediaFile: (file: File) => void;
  removeMediaFile: (index: number) => void;
  addVideoUrl: (video: VideoUrl) => void;
  removeVideoUrl: (index: number) => void;
  clearContent: () => void;
}

export const usePostContentStore = create<PostContentStore>((set) => ({
  caption: "",
  mediaFiles: [],
  videoUrls: [],
  selectedPlatforms: [],
  previewPlatform: "twitter",
  selectedProfileDetails: [],

  setCaption: (caption) => set({ caption }),
  setMediaFiles: (mediaFiles) => set({ mediaFiles }),
  setVideoUrls: (videoUrls) => set({ videoUrls }),
  setSelectedPlatforms: (selectedPlatforms) => set({ selectedPlatforms }),
  setPreviewPlatform: (previewPlatform) => set({ previewPlatform }),
  setSelectedProfileDetails: (selectedProfileDetails) =>
    set({ selectedProfileDetails }),
  addMediaFile: (file) =>
    set((state) => ({ mediaFiles: [...state.mediaFiles, file] })),
  removeMediaFile: (index) =>
    set((state) => ({
      mediaFiles: state.mediaFiles.filter((_, i) => i !== index),
    })),
  addVideoUrl: (video) =>
    set((state) => ({ videoUrls: [...state.videoUrls, video] })),
  removeVideoUrl: (index) =>
    set((state) => ({
      videoUrls: state.videoUrls.filter((_, i) => i !== index),
    })),
  clearContent: () =>
    set({
      caption: "",
      mediaFiles: [],
      videoUrls: [],
      selectedProfileDetails: [],
    }),
}));
