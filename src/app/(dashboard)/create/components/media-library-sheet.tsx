"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMediaLibraryStore } from "../store/use-media-library-store";
import {
  OpenVerseContent,
  UnsplashContent,
  GiphyContent,
  PexelsContent,
  PixabayContent,
} from "./media-library";
import {
  Check,
  Image as ImageIcon,
  ImagePlus,
  GalleryVerticalEnd,
  Camera,
  Film,
  Globe,
} from "lucide-react";

type SidebarMenuItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
  description: string;
};

const sidebarMenuItems: SidebarMenuItem[] = [
  {
    key: "openverse",
    label: "Openverse",
    icon: <Globe className="h-5 w-5" />,
    description: "Free-to-use media with licenses",
  },
  {
    key: "unsplash",
    label: "Unsplash",
    icon: <ImagePlus className="h-5 w-5" />,
    description: "High-quality stock photos",
  },
  {
    key: "giphy",
    label: "Giphy",
    icon: <GalleryVerticalEnd className="h-5 w-5" />,
    description: "Animated GIFs and stickers",
  },
  {
    key: "pexels",
    label: "Pexels",
    icon: <Camera className="h-5 w-5" />,
    description: "Stock photos and videos",
  },
  {
    key: "pixabay",
    label: "Pixabay",
    icon: <Film className="h-5 w-5" />,
    description: "Free stock media",
  },
];

export default function MediaLibrarySheet() {
  const {
    isOpen,
    setIsOpen,
    activeTab,
    setActiveTab,
    selectedMedia,
    clearSelectedMedia,
    applySelection,
  } = useMediaLibraryStore();

  const handleClose = () => {
    setIsOpen(false);
  };

  const renderSidebarContent = (): React.ReactNode => {
    switch (activeTab) {
      case "openverse":
        return <OpenVerseContent />;
      case "unsplash":
        return <UnsplashContent />;
      case "giphy":
        return <GiphyContent />;
      case "pexels":
        return <PexelsContent />;
      case "pixabay":
        return <PixabayContent />;
      default:
        return <OpenVerseContent />;
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="left"
        className="w-full h-screen max-w-[90vw] lg:max-w-6xl xl:max-w-7xl p-0 gap-0 flex flex-col overflow-hidden"
      >
        <SheetHeader className="flex-shrink-0 border-b p-6 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-semibold">
              Media Library
            </SheetTitle>
            <div className="flex items-center gap-2">
              {selectedMedia.length > 0 && (
                <>
                  <span className="text-sm text-muted-foreground">
                    {selectedMedia.length} selected
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearSelectedMedia}
                    className="h-8 px-2 text-xs"
                  >
                    Clear
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={applySelection}
                    className="h-8 px-3 text-xs"
                  >
                    Apply Selection
                  </Button>
                </>
              )}
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-64 border-r bg-gradient-to-b from-muted/50 to-muted/30 flex flex-col">
            {/* Navigation Menu */}
            <ScrollArea className="flex-1 h-full">
              <nav className="p-2">
                {sidebarMenuItems.map((item) => (
                  <Button
                    key={item.key}
                    variant={activeTab === item.key ? "secondary" : "ghost"}
                    className={`w-full justify-start h-auto p-3 mb-1 transition-all duration-200 relative ${
                      activeTab === item.key
                        ? "bg-secondary text-secondary-foreground shadow-sm"
                        : "hover:bg-muted/80"
                    }`}
                    onClick={() => setActiveTab(item.key)}
                  >
                    {activeTab === item.key && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                    )}
                    <div className="flex items-start gap-3 text-left">
                      <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{item.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </Button>
                ))}
              </nav>
            </ScrollArea>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 h-full overflow-hidden">
              {renderSidebarContent()}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
