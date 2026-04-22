/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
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
import { ConfirmationCard } from "./confirmation-card";
import { captureBrowserInfo, canCaptureBrowserInfo } from "@/lib/browser-info";
import { useAuthTokenStore } from "@/store/use-auth-token-store";

const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address")
});

export function SignupForm({ className, ...props }: React.ComponentProps<"form">) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [issuedToken, setIssuedToken] = useState<string | undefined>(undefined);
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const setAuthToken = useAuthTokenStore((state) => state.setToken);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" }
  });

  const signUpMutation = useSignUpTempUser();

  useEffect(() => {
    if (canCaptureBrowserInfo()) {
      setBrowserInfo(captureBrowserInfo());
    }
  }, []);

  function onSubmit(values: z.infer<typeof formSchema>) {
    signUpMutation.mutate(
      { ...values, ...browserInfo },
      {
        onSuccess: (response) => {
          const tempToken = response?.data?.data?.token;
          if (tempToken) {
            // In demo mode there is no mail service — stash the temp token
            // so /register-user can pick it up when the user continues.
            setAuthToken(tempToken);
            setIssuedToken(tempToken);
          }
          setSubmittedEmail(values.email);
          setIsSubmitted(true);
        },
        onError: (error: any) =>
          form.setError("email", {
            type: "manual",
            message: error?.response?.data?.message || "Something went wrong"
          })
      }
    );
  }

  if (isSubmitted)
    return <ConfirmationCard email={submittedEmail} token={issuedToken} />;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("flex flex-col gap-4 w-50  pl-2 pr-6 sm:px-0", className)}
        {...props}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input className="w-full" placeholder="me@example.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <ApiButton className="w-full" type="submit" loading={signUpMutation.isPending}>
          {signUpMutation.isPending ? "Sending..." : "Send magic link"}
        </ApiButton>
      </form>
    </Form>
  );
}
