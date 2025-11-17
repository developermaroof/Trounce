// Update your social-media-platforms.api.ts file

import instance from "@/lib/axios";

export const twitterAuthorization = () => instance.get(`/twitter/login`);

export const twitterCallback = (params: {
  oauth_token: string;
  oauth_verifier: string;
  workspaceId?: string;
  mode?: string;
}) => instance.post(`/twitter/callback`, params);

export const linkedInAuthorization = () => instance.post(`/linkedin/login`);

export const linkedInCallback = (params: {
  code?: string;
  workspaceId?: string;
}) => instance.post(`/linkedin/callback`, params);
