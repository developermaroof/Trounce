"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCreateSheetStore } from "@/app/(dashboard)/create/store/use-create-post-store";
import { useAccountsSheetStore } from "@/app/(dashboard)/accounts/store/use-accounts-store";
import { useCalendarStore } from "@/app/(dashboard)/calendar/store/use-calender-store";

function Header() {
  const pathname = usePathname();
  const { setOpenCreatePostSheet } = useCreateSheetStore();
  const { setOpenAccountsSheet } = useAccountsSheetStore();
  const { selectedDate, goToNextMonth, goToPreviousMonth, goToToday } =
    useCalendarStore();

  const getPageTitle = () => {
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
  };

  const monthLabel = selectedDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const buttonConfig: Record<string, { label: string; onClick: () => void }> = {
    "/create": {
      label: "Create",
      onClick: () => setOpenCreatePostSheet(true),
    },
    "/accounts": {
      label: "Connect",
      onClick: () => setOpenAccountsSheet(true),
    },
    "/calendar": {
      label: "New",
      onClick: () => setOpenCreatePostSheet(true),
    },
  };

  const actionButton = buttonConfig[pathname];

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4 w-full justify-between">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">{getPageTitle()}</h1>
        </div>

        <div className="flex items-center gap-2">
          {pathname === "/calendar" && (
            // Hidden on phones: the calendar page has its own month controls.
            <div className="hidden md:flex items-center gap-2">
              <div className="bg-muted text-sm px-4 py-2 rounded-md">
                {monthLabel}
              </div>
              <ChevronLeft
                onClick={goToPreviousMonth}
                className="cursor-pointer rounded-md hover:bg-muted p-1 w-8 h-8"
              />
              <ChevronRight
                onClick={goToNextMonth}
                className="cursor-pointer rounded-md hover:bg-muted p-1 w-8 h-8"
              />
              <button
                onClick={goToToday}
                className="text-sm px-4 py-2 rounded-md bg-muted hover:bg-muted/70 transition"
              >
                Today
              </button>
            </div>
          )}
          {actionButton && (
            <Button onClick={actionButton.onClick}>{actionButton.label}</Button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
