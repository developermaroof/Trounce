import PermRegisterForm from "@/components/auth/perm-register-form";
import { GalleryVerticalEnd } from "lucide-react";
import Link from "next/link";

export default function PermRegisterPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center md:justify-start mb-6">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            <span className="text-lg font-semibold">Trounce</span>
          </Link>
        </div>
        <PermRegisterForm />
      </div>
    </div>
  );
}
