"use client";

import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useAuth = () => {
  const token = useAuthTokenStore((state) => state.token);
  const clearToken = useAuthTokenStore((state) => state.clearToken);
  const initializeToken = useAuthTokenStore((state) => state.initializeToken);

  const user = useUserAuthStore((state) => state.user);
  const clearAuth = useUserAuthStore((state) => state.clearAuth);

  const router = useRouter();

  useEffect(() => {
    initializeToken();
  }, [initializeToken]);

  const isAuthenticated = !!token && !!user;
  const isPaymentVerified = user?.isPaymentVerified ?? false;

  const logout = () => {
    clearToken();
    clearAuth();
    router.replace("/login");
  };

  const hasPermission = (requiredUserTypes: string[] = []) => {
    if (!user) return false;
    if (requiredUserTypes.length === 0) return true;
    return requiredUserTypes.includes(user.userType);
  };

  return {
    token,
    user,
    isAuthenticated,
    isPaymentVerified,
    logout,
    hasPermission,
  };
};
