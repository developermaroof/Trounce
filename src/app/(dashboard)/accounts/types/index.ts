export interface SocialPlatform {
  name: string;
  type: "Social" | "Community" | string;
  icon: string;
}

export interface AccountProfile {
  id: string;
  name: string;
  image: string;
  timeAgo: string;
  platform: string;
}
