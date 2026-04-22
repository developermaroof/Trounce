"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { MathCaptcha } from "@/components/auth/math-captcha";
import {
  useSuperAdminLogin,
  useDemoSuperAdminLogin,
} from "@/services/auth.service";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { Loader2, ShieldCheck } from "lucide-react";

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [error, setError] = useState("");
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const [isCheckingIP, setIsCheckingIP] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const setToken = useAuthTokenStore((state) => state.setToken);
  const clearToken = useAuthTokenStore((state) => state.clearToken);
  const clearAuth = useUserAuthStore((state) => state.clearAuth);
  const loginMutation = useSuperAdminLogin();
  const demoSuperLoginMutation = useDemoSuperAdminLogin();

  const handleDemoSuperAdminLogin = async () => {
    setError("");
    try {
      const response = await demoSuperLoginMutation.mutateAsync();
      const token = response?.data?.userToken?.token;
      const userId =
        response?.data?.user?._id || response?.data?.userToken?.userId;
      if (token && userId) {
        setToken(token);
        localStorage.setItem("superadmin_user_id", userId);
        setTimeout(() => router.push("/superadmin/dashboard"), 100);
      } else {
        setError("Couldn't start demo superadmin session.");
      }
    } catch {
      setError("Couldn't start demo superadmin session.");
    }
  };

  // Clear all authentication data when login page loads
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Clear token store
      clearToken();

      // Clear user auth store (this also clears the persisted localStorage)
      clearAuth();

      // Clear any remaining auth-related localStorage items
      localStorage.removeItem("auth_token");
      localStorage.removeItem("superadmin_user_id");
      localStorage.removeItem("user-auth-storage");
      localStorage.removeItem("twitter_auth_mode");
      localStorage.removeItem("twitter_auth_workspaceId");
      localStorage.removeItem("facebook_auth_workspaceId");
      localStorage.removeItem("linkedin_auth_workspaceId");

      // Note: We keep 'theme' as it's a user preference, not auth-related
    }
  }, [clearToken, clearAuth]);

  // Check IP on component mount
  useEffect(() => {
    const checkIPAccess = async () => {
      try {
        const response = await fetch("/api/check-ip");
        const data = await response.json();

        if (!data.allowed) {
          // IP not allowed, show unauthorized message
          setIsAuthorized(false);
          setIsCheckingIP(false);
          return;
        }

        // IP is allowed
        setIsAuthorized(true);
        setIsCheckingIP(false);
      } catch (error) {
        // On error, show unauthorized message for security
        setIsAuthorized(false);
        setIsCheckingIP(false);
      }
    };

    checkIPAccess();
  }, [router]);

  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      setBrowserInfo(captureBrowserInfo());
    }
  }, []);

  const handleCaptchaVerify = (isValid: boolean) => {
    setIsCaptchaValid(isValid);
    if (isValid) {
      setError(""); // Clear error when captcha is solved
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isCaptchaValid) {
      setError("Please solve the captcha to continue");
      return;
    }

    if (!browserInfo) {
      setError(
        "Unable to capture browser information. Please refresh the page."
      );
      return;
    }

    const loginData = {
      email,
      password,
      ...browserInfo,
    };

    try {
      const response = await loginMutation.mutateAsync(loginData);
      const responseData = response?.data;

      // Handle successful login
      const token = responseData?.userToken?.token;
      const userId = responseData?.user?._id || responseData?.userToken?.userId;

      if (token && userId) {
        setToken(token);
        localStorage.setItem("superadmin_user_id", userId);

        // Small delay to ensure token is persisted
        setTimeout(() => {
          router.push("/superadmin/dashboard");
        }, 100);
      } else {
        setError("Login failed. Authentication data not received from server.");
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed. Please try again.";
      setError(errorMessage);
    }
  };

  const appName = process.env.NEXT_PUBLIC_APP_NAME || "Trounce";

  // Show loading while checking IP
  if (isCheckingIP) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Show unauthorized message if IP is not allowed
  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold text-center text-destructive">
                Access Denied
              </CardTitle>
              <CardDescription className="text-center">
                You are not authorized to access this page
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push("/")}
                className="w-full"
                variant="default"
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">
              SuperAdmin Login
            </CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access the SuperAdmin panel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <MathCaptcha onVerify={handleCaptchaVerify} />
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                  {error}
                </div>
              )}
              <Button
                type="submit"
                className="w-full"
                disabled={
                  loginMutation.isPending ||
                  !email ||
                  !password ||
                  !isCaptchaValid ||
                  !browserInfo
                }
              >
                {loginMutation.isPending ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="after:border-border relative my-6 text-center text-sm after:absolute after:inset-0 after:top-1/2 after:-z-0 after:flex after:items-center after:border-t">
              <span className="bg-card text-muted-foreground relative z-10 px-2">
                Portfolio demo
              </span>
            </div>

            <Button
              type="button"
              onClick={handleDemoSuperAdminLogin}
              disabled={demoSuperLoginMutation.isPending}
              variant="outline"
              className="w-full"
            >
              <ShieldCheck className="h-4 w-4 mr-2" />
              {demoSuperLoginMutation.isPending
                ? "Loading demo…"
                : "Explore as demo superadmin"}
            </Button>
            <p className="mt-2 text-xs text-muted-foreground text-center">
              No password or captcha required — signs you in with a throwaway
              demo account so you can try the admin features.
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
