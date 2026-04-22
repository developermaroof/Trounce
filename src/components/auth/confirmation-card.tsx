import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function ConfirmationCard({
  email,
  token,
  className,
}: {
  email: string;
  token?: string;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "max-w-lg mx-auto !rounded-[var(--radius-lg)] !shadow-[var(--shadow-lg)] !bg-[var(--color-card)] !text-[var(--color-card-foreground)] ",
        className
      )}
    >
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          You&apos;re almost there
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-[var(--color-muted-foreground)] text-base">
          Normally we&apos;d email a magic link to{" "}
          <span className="font-medium text-[var(--color-foreground)]">
            {email}
          </span>
          . This is a demo portfolio build with no mail service, so just click
          the button below to continue setting up your account.
        </p>
        {token && (
          <Button asChild className="w-full">
            <Link href="/register-user">Continue registration</Link>
          </Button>
        )}
      </CardContent>

      <CardFooter className="justify-center text-sm text-[var(--color-muted-foreground)]">
        Demo mode — no email is actually sent.
      </CardFooter>
    </Card>
  );
}
