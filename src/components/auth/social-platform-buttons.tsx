import { Button } from "../ui/button";
import { useGoogleLogin } from "@/services/auth.service";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useState, useEffect } from "react";
import instance from "@/lib/axios";

export function GoogleButton() {
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const router = useRouter();
  const setToken = useAuthTokenStore((state) => state.setToken);
  const setUser = useUserAuthStore((state) => state.setUser);
  const googleLoginMutation = useGoogleLogin();

  // Capture browser info on component mount
  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      const info = captureBrowserInfo();
      setBrowserInfo(info);
    }
  }, []);

  const handleGoogleLogin = () => {
    // For now, we'll use a mock token. In a real implementation, you'd integrate with Google OAuth
    const mockGoogleToken = "mock-google-token-" + Date.now();

    const loginData = {
      token: mockGoogleToken,
      ...browserInfo, // Include browser info
    };

    googleLoginMutation.mutate(loginData, {
      onSuccess: (response) => {
        // Process successful Google login
        const data = response?.data?.data;
        if (data && data.token) {
          setToken(data.token);

          const userData = {
            userType: data.userType || "Existing user",
            userID: data.userID || "",
            userId: data.userID || "", // Map userID to userId for compatibility
            agencyId: data.agencyId || "",
            agencyName: data.agencyName || "",
            email: data.email || "",
            message: data.message || "",
            token: data.token,
            workspaceId: data.workspaceId || "",
            workspaceName: data.workspaceName || "",
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            fullName: data.fullName || "",
            isPaymentVerified: data.isPaymentVerified || false,
            userRole: data.userRole || "",
          };

          setUser(userData);

          if (data.userType === "New user") {
            router.replace("/register-user");
          } else if (
            data.userType === "Existing user" &&
            !data.isPaymentVerified
          ) {
            router.replace("/billing");
          } else if (
            data.userType === "Existing user" &&
            data.isPaymentVerified
          ) {
            router.replace("/dashboard");
          } else {
            router.replace("/dashboard");
          }
        }
      },
      onError: (error) => {
        // Handle Google login errors silently
      },
    });
  };

  return (
    <Button
      variant="outline"
      className="w-full"
      onClick={handleGoogleLogin}
      disabled={googleLoginMutation.isPending}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 262"
        fill="currentColor"
      >
        <path d="M255.9 133.5c0-11.2-.9-19.3-2.8-27.7H130v52.6h71.8c-1.5 12.1-9.7 30.4-27.9 42.7l-.3 2.2 40.5 31.5 2.8.3c25.7-23.8 40.6-58.9 40.6-101.6z" />
        <path d="M130 261.6c36.7 0 67.4-11.8 89.8-32.1l-43.4-33.7c-11.7 8.1-27.5 13.8-46.3 13.8-35.5 0-65.7-23.9-76.5-56.4l-2.1.2-44.1 34.2-.6 2c22.1 44.3 67.9 72 123.2 72z" />
        <path d="M53.5 152.6c-2.7-8.1-4.2-16.7-4.2-25.6s1.5-17.5 4.1-25.6l-.1-1.7-44.6-34.7-1.5.7c-9.7 19.3-15.2 40.9-15.2 61.3s5.4 42 15.2 61.3l47.6-35.7z" />
        <path d="M130 50.7c25.5 0 42.7 11 52.5 20.2l38.4-37.4C198.9 12.3 166.7 0 130 0 74.7 0 28.9 27.7 6.8 72l47.6 35.6C64.2 74.6 94.5 50.7 130 50.7z" />
      </svg>
      {googleLoginMutation.isPending ? "Signing in..." : "Login with Google"}
    </Button>
  );
}

export function FacebookButton() {
  const router = useRouter();

  const handleFacebookLogin = () => {
    // Get the base URL from axios instance
    const baseURL = instance.defaults.baseURL || "";
    // Construct the Facebook login URL
    const loginURL = `${baseURL}/facebook/login`;

    // Redirect to Facebook login endpoint (which will redirect to Facebook OAuth)
    window.location.href = loginURL;
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleFacebookLogin}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 mr-2"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
      Login with Facebook
    </Button>
  );
}

export function TwitterButton() {
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const router = useRouter();
  const setToken = useAuthTokenStore((state) => state.setToken);
  const setUser = useUserAuthStore((state) => state.setUser);

  // Capture browser info on component mount
  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      const info = captureBrowserInfo();
      setBrowserInfo(info);
    }
  }, []);

  const handleTwitterLogin = () => {
    // For now, we'll use a mock token. In a real implementation, you'd integrate with Twitter OAuth
    const mockTwitterToken = "mock-twitter-token-" + Date.now();

    const loginData = {
      token: mockTwitterToken,
      ...browserInfo, // Include browser info
    };

    // Twitter login integration coming soon
    alert("Twitter login integration coming soon!");
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleTwitterLogin}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.15 9.15 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.5 0c-2.5 0-4.5 2.2-4.5 4.9 0 .39.04.77.12 1.13-3.74-.2-7.06-2.06-9.28-4.9a5 5 0 0 0-.6 2.5c0 1.72.83 3.24 2.1 4.14A4.38 4.38 0 0 1 2 7.1v.06c0 2.4 1.63 4.4 3.8 4.86-.4.12-.8.18-1.22.18-.3 0-.6-.03-.88-.08.6 2 2.3 3.45 4.3 3.5A9.06 9.06 0 0 1 1 19.54a12.7 12.7 0 0 0 6.29 1.85c7.55 0 11.68-6.6 11.68-12.33v-.56A8.68 8.68 0 0 0 23 3z" />
      </svg>
      Login with Twitter
    </Button>
  );
}
