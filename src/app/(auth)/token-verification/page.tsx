/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthLoading from "../loading";
import { useUserDetailsByToken } from "@/services/auth.service";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore, UserData } from "@/store/use-auth-user-store";

export default function TokenVerification() {
  const router = useRouter();
  const token = useAuthTokenStore((state) => state.token);
  const setToken = useAuthTokenStore((state) => state.setToken);
  const setUser = useUserAuthStore((state) => state.setUser);

  const {
    mutate: fetchUserDetailsByToken,
    data: userDetailsResponse,
    isSuccess,
  } = useUserDetailsByToken();

  useEffect(() => {
    if (token) {
      fetchUserDetailsByToken(token);
    } else {
      router.replace("/login");
    }
  }, [token]);

  useEffect(() => {
    if (!isSuccess || !userDetailsResponse) return;

    const data = userDetailsResponse?.data?.data;

    // Log the API response to see what fields are available
    console.log("🔍 Full API Response:", userDetailsResponse);
    console.log("🔍 Response Data:", data);
    console.log("🔍 Available fields:", Object.keys(data || {}));

    if (
      !data ||
      data.message === "No record Found" ||
      data.message === "Token is Expired"
    ) {
      router.replace("/login");
      return;
    }

    const {
      userType,
      isPaymentVerified,
      userId = "", // Backend sends 'userId' (lowercase 'd')
      agencyId = "",
      agencyName = "",
      email = "",
      message = "",
      token: userToken = "",
      workspaceId = "",
      workspaceName = "",
      firstName = "",
      lastName = "",
      fullName = "",
      userRole = "",
    } = data;

    if (userToken) {
      setToken(userToken);
    }

    const completeUser: UserData = {
      userType,
      userID: userId, // Map backend 'userId' to frontend 'userID'
      userId, // Also store the original userId from backend
      agencyId,
      agencyName,
      email,
      message,
      token: userToken,
      workspaceId,
      workspaceName,
      firstName,
      lastName,
      fullName,
      isPaymentVerified,
      userRole,
    };

    setUser(completeUser);

    if (userType === "New user") {
      router.replace("/register-user");
    } else if (userType === "Existing user" && isPaymentVerified === false) {
      router.replace("/billing");
    } else if (userType === "Existing user" && isPaymentVerified === true) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [isSuccess]);

  return <AuthLoading />;
}
