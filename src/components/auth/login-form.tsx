"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { ApiButton } from "../shared/api-button";
import Link from "next/link";
import { GoogleButton, TwitterButton } from "./social-platform-buttons";
import { useLogin, useDemoLogin } from "@/services/auth.service";
import { Sparkles } from "lucide-react";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { SignupForm } from "./signup";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [activeTab, setActiveTab] = useState<"login" | "magic">("login");
  const [browserInfo, setBrowserInfo] = useState<any>(null);

  const router = useRouter();
  const setToken = useAuthTokenStore((state) => state.setToken);
  const setUser = useUserAuthStore((state) => state.setUser);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useLogin();
  const demoLoginMutation = useDemoLogin();

  function onDemoLogin() {
    demoLoginMutation.mutate(undefined, {
      onSuccess: (response) => {
        const data = response?.data?.data;
        if (data?.token) {
          setToken(data.token);
          setUser({
            userType: "Existing user",
            userID: data.userID,
            userId: data.userId,
            agencyId: data.agencyId,
            agencyName: data.agencyName,
            email: data.email,
            message: data.message,
            token: data.token,
            workspaceId: data.workspaceId,
            workspaceName: data.workspaceName,
            firstName: data.firstName,
            lastName: data.lastName,
            fullName: data.fullName,
            isPaymentVerified: true,
            userRole: data.userRole,
          });
          router.replace("/dashboard");
        }
      },
    });
  }

  useEffect(() => {
    if (canCaptureBrowserInfo()) setBrowserInfo(captureBrowserInfo());
  }, []);

  function onSubmit(values: z.infer<typeof loginSchema>) {
    const payload = { ...values, ...browserInfo };

    loginMutation.mutate(payload, {
      onSuccess: (response) => {
        const data = response?.data?.data;
        if (data?.token) {
          setToken(data.token);
          setUser({
            userType: data.userType ?? "Existing user",
            userID: data.userID ?? "",
            userId: data.userID ?? "",
            agencyId: data.agencyId ?? "",
            agencyName: data.agencyName ?? "",
            email: data.email ?? values.email,
            message: data.message ?? "",
            token: data.token,
            workspaceId: data.workspaceId ?? "",
            workspaceName: data.workspaceName ?? "",
            firstName: data.firstName ?? "",
            lastName: data.lastName ?? "",
            fullName: data.fullName ?? "",
            isPaymentVerified: data.isPaymentVerified ?? false,
            userRole: data.userRole ?? "",
          });

          if (data.userType === "New user") router.replace("/register-user");
          else if (!data.isPaymentVerified) router.replace("/billing");
          else router.replace("/dashboard");
        } else {
          form.setError("email", { type: "manual", message: "Login failed" });
        }
      },
      onError: (err: any) =>
        form.setError("email", {
          type: "manual",
          message: err?.response?.data?.message || "Login failed",
        }),
    });
  }

  return (
    <Form {...form}>
      <div
        className={cn(
          "flex flex-col gap-6 relative w-full max-w-md mx-auto",
          className
        )}
      >
        {/* TAB SWITCHER */}
        <div className="flex border border-border rounded-full overflow-hidden">
          <button
            type="button"
            onClick={() => setActiveTab("login")}
            className={cn(
              "flex-1 py-2 font-medium transition-colors",
              activeTab === "login"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            Use Password
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("magic")}
            className={cn(
              "flex-1 py-2 font-medium transition-colors",
              activeTab === "magic"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            Use Magic Link
          </button>
        </div>

        {/* SLIDING CONTAINER */}
        <div className="relative w-full h-auto overflow-hidden">
          <div
            className={cn(
              "flex transition-transform duration-500",
              activeTab === "magic" ? "-translate-x-full" : "translate-x-0"
            )}
          >
            {/* LOGIN FORM */}
            <div className="flex-shrink-0 w-full pr-0">
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col gap-4 w-65 ml-4"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="me@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter your password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <ApiButton
                  type="submit"
                  className="w-full"
                  loading={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </ApiButton>
              </form>
            </div>

            {/* MAGIC LINK FORM */}
            <div className="flex-shrink-0 w-65 ml-4 pl-0">
              <SignupForm className="flex flex-col gap-4 w-full" />
            </div>
          </div>
        </div>

        {/* DEMO LOGIN — portfolio visitors can skip straight in */}
        <button
          type="button"
          onClick={onDemoLogin}
          disabled={demoLoginMutation.isPending}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-md border border-primary/30 bg-primary/5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-60",
          )}
        >
          <Sparkles className="h-4 w-4" />
          {demoLoginMutation.isPending
            ? "Loading demo…"
            : "Explore as demo user"}
        </button>
        {demoLoginMutation.isError && (
          <p role="alert" className="-mt-3 text-center text-sm text-destructive">
            The demo is waking up. Please try again in a minute.
          </p>
        )}

        {/* BOTTOM AREA */}
        <div className="after:border-border relative text-center text-sm my-4 after:absolute after:inset-0 after:top-1/2 after:-z-0 after:flex after:items-center after:border-t">
          <span className="bg-background text-muted-foreground relative z-10 px-2">
            Or continue with
          </span>
        </div>

        <GoogleButton />
        <TwitterButton />

        <div className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/register" className="underline underline-offset-4">
            Sign up
          </Link>
        </div>
      </div>
    </Form>
  );
}
