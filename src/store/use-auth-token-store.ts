import { create } from "zustand";

interface AuthTokenStoreData {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
  initializeToken: () => void;
}

export const useAuthTokenStore = create<AuthTokenStoreData>((set) => ({
  token: null,

  setToken: (token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token);
    }
    set({ token });
  },

  clearToken: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("superadmin_user_id");
    }
    set({ token: null });
  },

  initializeToken: () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      set({ token }); // If null, it'll still reset Zustand correctly
    }
  },
}));
