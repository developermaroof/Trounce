import instance from "@/lib/axios";

export interface RegisterTempUserData {
  token: string;
  firstName: string;
  lastName: string;
  password: string;
  agencyName: string;
  workspaceName: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  [key: string]: unknown;
}

interface SignUpData {
  email: string;
  browserName?: string;
  browserVersion?: string;
  osName?: string;
  osVersion?: string;
  deviceType?: string;
  userAgent?: string;
  screenResolution?: string;
  timezone?: string;
  language?: string;
  platform?: string;
  [key: string]: unknown;
}

interface LoginData {
  email: string;
  password: string;
  browserName?: string;
  browserVersion?: string;
  osName?: string;
  osVersion?: string;
  deviceType?: string;
  userAgent?: string;
  screenResolution?: string;
  timezone?: string;
  language?: string;
  platform?: string;
  [key: string]: unknown;
}

export interface SuperAdminLoginData {
  email: string;
  password: string;
  browserName: string;
  browserVersion: string;
  osName: string;
  osVersion: string;
  deviceType: string;
  userAgent: string;
  screenResolution: string;
  timezone: string;
  language: string;
  platform: string;
}

interface GoogleLoginData {
  token: string;
  [key: string]: unknown;
}

interface FacebookLoginData {
  token: string;
  [key: string]: unknown;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  [key: string]: unknown;
}

export interface UpdatePasswordData {
  password: string;
  [key: string]: unknown;
}

export const registerTempUser = (data: RegisterTempUserData) =>
  instance.post(`/tempuser/temptoken`, data);

export const tempUserSignUp = (data: SignUpData) =>
  instance.post(`/tempuser/signup`, data);

export const signUp = (data: SignUpData) =>
  instance.post("/users/signUpEmail", data);

export const login = (data: LoginData) => instance.post("/users/login", data);

export const googleLogin = (data: GoogleLoginData) =>
  instance.post("/users/google-login", data);

export const facebookLogin = (data: FacebookLoginData) =>
  instance.post("/users/facebook-login", data);

// Facebook Connect APIs for account login
export const facebookConnectLogin = () => instance.get("/facebook/login");

export const facebookConnectCallback = (code: string, state?: string) => {
  const params = new URLSearchParams({ code });
  if (state) params.append("state", state);
  return instance.get(`/facebook/callback?${params.toString()}`);
};

// Facebook Post API
export interface FacebookPostData {
  [key: string]: unknown;
}

export const facebookPost = (data: FacebookPostData) =>
  instance.post("/facebook/post", data);

export const updateUser = (userId: string, data: UpdateUserData) =>
  instance.put(`/users/updateUser/${userId}`, data);

export const updatePassword = (userId: string, data: UpdatePasswordData) =>
  instance.put(`/users/updatePassword/${userId}`, data);

export const getUserDetails = (token: string) =>
  instance.get(`/users/details-by-token`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getAllUserDetails = () => instance.get("/users/getAllUserDetails");

export const getAllWorkspaceByUserId = (userId: string) =>
  instance.get(`/users/getallworkspacebyuserid?userId=${userId}`);

export const getUserDetailsByToken = (token: string) =>
  instance.post(`/users/details-by-token`, { token });

export const logoutUser = (token: string) =>
  instance.post(`/users/logoutUser`, { token });

// SuperAdmin Login
export const superAdminLogin = (data: SuperAdminLoginData) =>
  instance.post("/superAdmin/loginAdmin", data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

// One-click demo login for portfolio visitors.
export const demoLogin = () => instance.post("/demo/login");

// One-click demo superadmin login.
export const demoSuperAdminLogin = () => instance.post("/demo/superadmin-login");
