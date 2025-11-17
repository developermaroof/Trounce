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
import { useSignUpTempUser } from "@/services/auth.service";
import { ApiButton } from "../shared/api-button";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ConfirmationCard } from "./confirmation-card";
import { GoogleButton, TwitterButton } from "./social-platform-buttons";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";

const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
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
      email: "",
    },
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
      ...browserInfo, // Include browser info in the signup request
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
      },
    });
  }

  if (isSubmitted) {
    return <ConfirmationCard email={submittedEmail} />;
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("flex flex-col gap-6", className)}
        {...props}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Register to your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to register to your account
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
                <FormDescription>Enter your email.</FormDescription>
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

          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              Or continue with
            </span>
          </div>
          <GoogleButton />
          <TwitterButton />
        </div>
        <div className="text-center text-sm">
          Have an account?{" "}
          <Link href={"/login"} className="underline underline-offset-4">
            Login
          </Link>
        </div>
      </form>
    </Form>
  );
}
