"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useUserDetailsByToken } from "@/services/auth.service";
import DashboardLoading from "@/app/(dashboard)/loading";

export default function DashboardGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const token = useAuthTokenStore((state) => state.token);
  const initializeToken = useAuthTokenStore((state) => state.initializeToken);
  const setUser = useUserAuthStore((state) => state.setUser);
  const setToken = useAuthTokenStore((state) => state.setToken);

  const [tokenInitialized, setTokenInitialized] = useState(false);
  const [isUserVerified, setIsUserVerified] = useState(false);

  const {
    mutate: fetchUserDetailsByToken,
    data: userDetailsResponse,
    isSuccess,
    isPending,
    isError,
  } = useUserDetailsByToken();

  // Step 1: Load token from localStorage
  useEffect(() => {
    initializeToken();
    setTokenInitialized(true);
  }, []);

  // Step 2: Call API if token exists
  useEffect(() => {
    if (!tokenInitialized) return;

    if (token) {
      fetchUserDetailsByToken(token);
    } else {
      router.replace("/login");
    }
  }, [tokenInitialized, token]);

  const data = userDetailsResponse?.data?.data;

  // Step 3: Decide where to go
  useEffect(() => {
    if (isSuccess && data) {
      if (data.message === "Token is Verified") {
        if (data.token) {
          setToken(data.token);
        }

        setUser(data);

        if (!data.token) {
          router.replace("/login");
          return;
        }

        if (!data.isPaymentVerified) {
          router.replace("/billing");
        } else {
          setIsUserVerified(true);
        }
      } else {
        router.replace("/login");
      }
    }

    if (isError) {
      router.replace("/login");
    }
  }, [isSuccess, isError, data]);

  // Step 4: Show loading until everything is verified
  const isReady = tokenInitialized && token && isUserVerified;

  if (!isReady || isPending) return <DashboardLoading />;

  return <>{children}</>;
}
