/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthLoading from "../loading";
import { useAuthTokenStore } from "@/store/use-auth-token-store";

export default function TokenGrapping() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  const setToken = useAuthTokenStore((state) => state.setToken);

  useEffect(() => {
    if (token) {
      setToken(token);
      router.replace("/token-verification");
    } else {
      router.replace("/login");
    }
  }, []);

  return <AuthLoading />;
}
