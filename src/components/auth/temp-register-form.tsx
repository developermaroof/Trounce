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
  FormMessage
} from "../ui/form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSignUpTempUser } from "@/services/auth.service";
import { ApiButton } from "../shared/api-button";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ConfirmationCard } from "./confirmation-card";
import { GoogleButton, TwitterButton } from "./social-platform-buttons";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";

const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address")
});

export function TempRegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [browserInfo, setBrowserInfo] = useState<any>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: ""
    }
  });

  const signUpMutation = useSignUpTempUser();

  // Capture browser information for security and analytics
  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      const info = captureBrowserInfo();
      setBrowserInfo(info);
    }
  }, []);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const signupData = {
      ...values,
      ...browserInfo // Include browser info in the signup request
    };

    signUpMutation.mutate(signupData, {
      onSuccess: (data) => {
        // Handle successful registration
        setSubmittedEmail(values.email);
        setIsSubmitted(true);
      },
      onError: (error: any) => {
        // Handle registration errors
        const errorMessage =
          error?.response?.data?.message || "Something went wrong";
        form.setError("email", { type: "manual", message: errorMessage });
      }
    });
  }

  if (isSubmitted) {
    return <ConfirmationCard email={submittedEmail} />;
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn(
          "flex flex-col gap-6 w-full max-w-md mx-auto px-4 sm:px-6",
          className
        )}
        {...props}
      >
        {/* Heading */}
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Register to your account</h1>
          {/* <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to register to your account
          </p> */}
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-4 w-full">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    className="w-full"
                    placeholder="me@example.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <ApiButton
            type="submit"
            loading={signUpMutation.isPending}
            className="w-full"
          >
            {signUpMutation.isPending ? "Sending..." : "Send magic link"}
          </ApiButton>
        </div>

        {/* Divider */}
        <div className="relative text-center text-sm w-full my-2">
          <span className="bg-background text-muted-foreground relative z-10 px-2">
            Or continue with
          </span>
          <div className="absolute inset-0 top-1/2 border-t border-border z-0"></div>
        </div>

        {/* Social Buttons */}
        <div className="flex flex-col gap-2 w-full">
          <GoogleButton />
          <TwitterButton />
        </div>

        {/* Login Link */}
        <div className="text-center text-sm mt-2">
          Have an account?{" "}
          <Link href={"/login"} className="underline underline-offset-4">
            Login
          </Link>
        </div>
      </form>
    </Form>
  );
}
