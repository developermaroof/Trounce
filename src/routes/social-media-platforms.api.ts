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

// Facebook Connect APIs for accounts
export const facebookAuthorization = () =>
  instance.get(`/facebook/login`, {
    // The API returns the OAuth URL as a plain string
    responseType: "text",
    transformResponse: [
      (data) => {
        // If it's a string (the OAuth URL), return it as-is
        // Axios will wrap it in response.data
        return data;
      },
    ],
  });

export const facebookCallback = (params: {
  code: string;
  state?: string;
  workspaceId?: string;
}) => {
  const queryParams = new URLSearchParams({ code: params.code });
  if (params.state) queryParams.append("state", params.state);
  if (params.workspaceId) queryParams.append("workspaceId", params.workspaceId);
  return instance.get(`/facebook/callback?${queryParams.toString()}`);
};
