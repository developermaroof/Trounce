import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ConfirmationCard({
  email,
  className,
}: {
  email: string;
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
        <CardTitle className="text-2xl font-bold">Check your inbox</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        <p className="text-[var(--color-muted-foreground)] text-base">
          We’ve sent a magic link to{" "}
          <span className="font-medium text-[var(--color-foreground)]">
            {email}
          </span>
          .
        </p>
        <p className="text-sm text-[var(--color-muted-foreground)]">
          Follow the link in your email to verify your address and complete your
          registration. If you don’t see the email, check your spam or junk
          folder.
        </p>
      </CardContent>

      <CardFooter className="justify-center text-sm text-[var(--color-muted-foreground)]">
        Didn’t receive it? Try again in a few minutes.
      </CardFooter>
    </Card>
  );
}
