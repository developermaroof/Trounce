/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ApiButton } from "../shared/api-button";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLogin } from "@/services/auth.service";
import { GoogleButton, TwitterButton } from "./social-platform-buttons";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";
import { useRouter } from "next/navigation";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";

const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const router = useRouter();
  const setToken = useAuthTokenStore((state) => state.setToken);
  const setUser = useUserAuthStore((state) => state.setUser);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useLogin();

  // Capture browser information for security and analytics
  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      const info = captureBrowserInfo();
      setBrowserInfo(info);
    }
  }, []);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const loginData = {
      ...values,
      ...browserInfo, // Include browser info in the login request
    };

    loginMutation.mutate(loginData, {
      onSuccess: (response) => {
        // Process successful login response
        const data = response?.data?.data;
        if (data && data.token) {
          // Store authentication token
          setToken(data.token);

          // Store user profile data
          const userData = {
            userType: data.userType || "Existing user",
            userID: data.userID || "",
            userId: data.userID || "", // Map userID to userId for compatibility
            agencyId: data.agencyId || "",
            agencyName: data.agencyName || "",
            email: data.email || values.email,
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

          // Navigate user based on account status and payment verification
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
        } else {
          form.setError("email", {
            type: "manual",
            message: "Login failed. Please check your credentials.",
          });
        }
      },
      onError: (error: any) => {
        // Handle login errors and display user-friendly messages
        const errorMessage =
          error?.response?.data?.message || "Login failed. Please try again.";
        form.setError("email", { type: "manual", message: errorMessage });
      },
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("flex flex-col gap-6", className)}
        {...props}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email and password to login to your account
          </p>
        </div>

        <div className="grid gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="me@example.com" type="email" {...field} />
                </FormControl>
                <FormDescription>Enter your registered email.</FormDescription>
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
                    placeholder="Enter your password"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Enter your account password.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <ApiButton
            type="submit"
            loading={loginMutation.isPending}
            className="w-full"
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </ApiButton>

          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              Or continue with
            </span>
          </div>
          <GoogleButton />
          <TwitterButton />
        </div>

        <div className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="underline underline-offset-4">
            Sign up
          </Link>
        </div>
      </form>
    </Form>
  );
}
