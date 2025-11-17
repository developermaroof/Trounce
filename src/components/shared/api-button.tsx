// "use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { ComponentProps } from "react";

interface ApiButtonProps extends ComponentProps<typeof Button> {
  loading?: boolean;
  children?: React.ReactNode;
}

export function ApiButton({
  loading,
  children,
  disabled,
  ...props
}: ApiButtonProps) {
  return (
    <Button
      {...props}
      disabled={disabled || loading}
      className={cn(
        props.className,
        loading && "cursor-not-allowed opacity-80"
      )}
    >
      {loading && <Loader2 className="animate-spin size-4" />}
      {children}
    </Button>
  );
}
