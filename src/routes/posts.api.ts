import instance from "@/lib/axios";

// Constants
export const UPLOADS_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace("/api", "");

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token");
  }
  return null;
};

// Types
export interface PostData {
  text: string;
  labels: string;
  notes: string;
  boostBudget: number;
  platforms: Array<{
    accountId: string;
    platform: string;
  }>;
  userId: string;
  workspaceId: string;
}

export interface PostResultData {
  platform: string;
  message: string;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface MonthlyPostsRequest {
  workspaceId: string;
  month: number; // 1-12
  year: number;
}

export interface MediaFile {
  url: string;
  type: string;
  mimetype: string;
  filename: string;
}

export interface PostMedia {
  _id: string;
  postId: string;
  socialMedia?: Record<string, unknown>;
  files: MediaFile[];
}

export interface SocialMediaAccount {
  _id: string;
  platform: string;
  username: string;
}

export interface Post {
  _id: string;
  planning: string;
  postDate: string;
  platform: string;
  platformId: string;
  caption: string;
  labels: string;
  notes: string;
  boostBudget: number;
  workspaceId: string;
  postMedia: string[];
  approvalStatus: string;
  createdAt: string;
  userId: string;
  media: PostMedia[];
  socialMediaAccount?: SocialMediaAccount;
}

export interface MonthlyPostsResponse {
  success: boolean;
  data: Post[];
  error?: string;
}

// API Functions
export const createPost = (formData: FormData) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Authentication token not found. Please log in again.");
  }

  return instance.post<ApiResponse<PostResultData[]>>(
    "/posts/posting",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
      },
    }
  );
};

export const getWorkspaceMonthlyPosts = (data: MonthlyPostsRequest) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Authentication token not found. Please log in again.");
  }

  // The actual API returns posts array directly, not wrapped in MonthlyPostsResponse
  return instance.post<Post[]>("/posts/getworkspacemonthlyposts", data, {
    headers: {
      Authorization: `Bearer ${token}`,  // ✅ Fixed: Add "Bearer " prefix
    },
  });
};

// Helper function to get upload URL
export const getUploadUrl = (filename: string) =>
  `${UPLOADS_BASE_URL}/uploads/${filename}`;
