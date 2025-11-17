"use client";

import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useCreateSheetStore } from "@/app/(dashboard)/create/store/use-create-post-store";
import CreatePostHeader from "./create-post-header";
import CreatePostFooter from "./create-post-footer";
import CreatePostMain from "./create-post-main";
import MediaLibrarySheet from "./media-library-sheet";

export default function CreatePostSheet() {
  const { openCreatePostSheet, setOpenCreatePostSheet } = useCreateSheetStore();

  return (
    <Sheet open={openCreatePostSheet} onOpenChange={setOpenCreatePostSheet}>
      <SheetContent
        side="left"
        className="w-full h-screen max-w-[90vw] lg:max-w-6xl xl:max-w-7xl p-0 gap-0 flex flex-col overflow-hidden"
      >
        <SheetTitle></SheetTitle>

        {/* Header - Fixed */}
        <div className="flex-shrink-0">
          <CreatePostHeader />
        </div>

        {/* Main Content - Scrollable */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <CreatePostMain />
        </div>

        {/* Footer - Fixed */}
        <div className="flex-shrink-0">
          <CreatePostFooter />
        </div>
      </SheetContent>

      {/* Media Library Sheet */}
      <MediaLibrarySheet />
    </Sheet>
  );
}
