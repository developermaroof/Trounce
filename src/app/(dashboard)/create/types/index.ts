import { LucideIcon } from "lucide-react";
import type { Post } from "@/routes/posts.api";

// For sheet actions
export type PostStatus = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
};

export type ApprovalType = "client" | "internal";

export type ApprovalOption = {
  id: string;
  label: string;
  icon: LucideIcon;
  sheetKey?: ApprovalType;
  description: string;
  disabled?: boolean;
};

export type DrawerField = {
  title: string;
  subject: string;
  message: string;
};

// For content section
export interface SocialProfile {
  id: string;
  name: string;
  platform: string;
  connected: boolean;
  avatar: string;
  username?: string;
  verified?: boolean;
}

export interface ContentData {
  profiles: SocialProfile[];
}

// Additional types for Content component
export interface User {
  workspaceId: string;
  agencyId: string;
}

export interface UserDetails {
  workspaceId: string;
  userId: string;
}

export interface ConnectedAccount {
  id: string;
  name?: string;
  platform: string;
  imageUrl?: string;
  username?: string;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PostPlatform {
  accountId: string;
  platform: string;
}

export interface PostData {
  text: string;
  labels: string;
  notes: string;
  boostBudget: number;
  platforms: PostPlatform[];
  userId: string;
  workspaceId: string;
}

export interface PostResultData {
  platform: string;
  message: string;
  postId?: string;
  success?: boolean;
}

export interface PostResult {
  success: boolean;
  data?: PostResultData[];
  error?: string;
}

export interface MediaFile {
  // Media file interface for posts
  url?: string;
  type?: string;
  mimetype?: string;
  filename?: string;
  file?: File; // Optional File object if needed
}

// Component state types
export interface ContentComponentState {
  connectedProfiles: SocialProfile[];
  selectedProfiles: string[];
  caption: string;
  mediaFiles: File[];
  searchQuery: string;
  isModalOpen: boolean;
  isPosting: boolean;
  postResult: PostResult | null;
  loading: boolean;
}

// Platform icon mapping type
export type PlatformIconMap = {
  [key: string]: React.ReactNode;
};

// Event handler types
export type ProfileToggleHandler = (profileId: string) => void;
export type MediaUploadHandler = (
  event: React.ChangeEvent<HTMLInputElement>
) => void;
export type PostHandler = () => Promise<void>;
export type SearchHandler = (query: string) => void;

// ✅ NEW: EmojiPicker related types
export interface EmojiPickerProps {
  onInsertEmoji: (emojiChar: string) => void;
  smileBtnRef: React.RefObject<HTMLButtonElement>;
  onClose: () => void;
}

export type EmojiCategory = {
  name: string;
  emojis: string[];
};

export type EmojiData = {
  [category: string]: string[];
};

// ✅ NEW: CaptionInput related types
export interface CaptionInputProps {
  caption: string;
  onCaptionChange: (caption: string) => void;
  onGenerateAICaption: () => void;
  onGenerateHashtags: () => void;
  onStartRecording: () => void;
  onAudioUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteAudio: () => void;
  onGenerateTranscript: () => void;
  isGeneratingCaption: boolean;
  isGeneratingHashtags: boolean;
  isTranscribing: boolean;
  audioFile: File | null;
  audioSrc: string | null;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  fileInputRef: React.RefObject<HTMLInputElement>;
  showEmojiPicker: boolean;
  onToggleEmojiPicker: () => void;
  onInsertEmoji: (emojiChar: string) => void;
}

// ✅ NEW: Audio related types
export interface AudioRecordingState {
  isRecording: boolean;
  mediaRecorder: MediaRecorder | null;
  audioChunks: Blob[];
  recordingTime: number;
}

export type AudioUploadHandler = (
  event: React.ChangeEvent<HTMLInputElement>
) => void;
export type AudioDeleteHandler = () => void;
export type TranscriptGenerateHandler = () => void;

// ✅ NEW: Post management types
export interface PostManagementState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  selectedMonth: number;
  selectedYear: number;
}

export interface PostFilters {
  month: number;
  year: number;
  platform?: string;
  status?: string;
}
