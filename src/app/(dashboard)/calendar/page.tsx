"use client";
import React, { useMemo, useEffect } from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { CalendarDay, CalendarProps } from "./types/index";
import { cn } from "@/lib/utils";
import { useCalendarStore } from "@/app/(dashboard)/calendar/store/use-calender-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useCreateSheetStore } from "@/app/(dashboard)/create/store/use-create-post-store";
import {
  useCalendarPosts,
  getPostsForDate,
} from "./services/calendar-posts.service";
import { PostDetailsModal } from "./components/PostDetailsModal";
import { Post } from "@/routes/posts.api";

const Calendar: React.FC<CalendarProps> = ({ onDateClick, onAddEvent }) => {
  const { selectedDate } = useCalendarStore();
  const user = useUserAuthStore((state) => state.user);
  const { setOpenCreatePostSheet } = useCreateSheetStore();
  const [selectedPost, setSelectedPost] = React.useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Fetch posts for the current month
  const { data: posts = [], isLoading: postsLoading } = useCalendarPosts({
    workspaceId: user?.workspaceId || "",
    month: selectedDate.getMonth(),
    year: selectedDate.getFullYear(),
    enabled: !!user?.workspaceId,
  });

  // Update posts in store when they change
  useEffect(() => {
    if (posts.length > 0) {
    }
  }, [posts]);

  const dayNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const { calendarDays, startingDayOfWeek } = useMemo(() => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = (firstDay.getDay() + 6) % 7;

    const days: CalendarDay[] = [];
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const currentDate = new Date(year, month, day);
      currentDate.setHours(0, 0, 0, 0);
      const isToday = currentDate.getTime() === today.getTime();

      // Get posts for this specific date
      const dayPosts = getPostsForDate(posts, currentDate);

      days.push({
        date: day,
        fullDate: new Date(currentDate),
        isToday,
        events: isToday ? [] : undefined,
        posts: dayPosts,
      });
    }

    return { calendarDays: days, startingDayOfWeek: startingDay };
  }, [selectedDate, posts]);

  const handleDateClick = (day: CalendarDay) => {
    onDateClick?.(day.fullDate);
  };

  const handleAddEvent = (day: CalendarDay, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenCreatePostSheet(true);
    onAddEvent?.(day.fullDate);
  };

  const handlePostClick = (post: Post, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
  };

  const handleOpenCreatePost = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenCreatePostSheet(true);
  };

  const gridLayout = useMemo(() => {
    const totalCells = calendarDays.length + startingDayOfWeek;
    const weeks = Math.ceil(totalCells / 7);
    return { weeks, totalCells };
  }, [calendarDays.length, startingDayOfWeek]);

  const renderGridCell = (weekIndex: number, dayIndex: number) => {
    const cellIndex = weekIndex * 7 + dayIndex;
    const dayDataIndex = cellIndex - startingDayOfWeek;

    if (cellIndex < startingDayOfWeek || dayDataIndex >= calendarDays.length) {
      return (
        <div
          key={`empty-${cellIndex}`}
          className="min-h-20 sm:min-h-0 sm:aspect-square border-r border-b border-border/50 last:border-r-0 bg-background"
        />
      );
    }

    const day = calendarDays[dayDataIndex];
    const dayOfWeek = day.fullDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    return (
      <div
        key={`day-${day.date}`}
        className={cn(
          "relative min-h-20 sm:min-h-0 sm:aspect-square border-r border-b border-border/50 last:border-r-0 cursor-pointer transition-all duration-200 group bg-background",
          day.posts && day.posts.length > 0 ? "" : "hover:bg-muted/30"
        )}
        onClick={() => handleDateClick(day)}
      >
        <div className="flex justify-between items-start p-1 sm:p-2">
          <span
            className={cn(
              "text-sm font-medium",
              day.isToday && "text-destructive font-bold",
              !day.isToday && isWeekend && "text-destructive",
              !day.isToday && !isWeekend && "text-foreground"
            )}
          >
            {day.date}
          </span>

          <button
            className="p-1 hover:bg-muted rounded transition-colors duration-200"
            onClick={(e) => handleAddEvent(day, e)}
          >
            <Plus className="h-4 w-4 text-muted-foreground hover:text-foreground" />
          </button>
        </div>

        {/* Display posts for this day */}
        {day.posts && day.posts.length > 0 && (
          <div className="px-1 pb-1 sm:px-2 sm:pb-2 max-h-20 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
            <div className="space-y-1">
              {day.posts.map((post, index) => (
                <div
                  key={post._id}
                  className="text-xs bg-primary/10 text-foreground rounded px-1 sm:px-1.5 py-0.5 truncate cursor-pointer hover:bg-primary/20 transition-colors"
                  title={post.caption}
                  onClick={(e) => handlePostClick(post as Post, e)}
                >
                  {post.caption.length > 20
                    ? `${post.caption.substring(0, 20)}...`
                    : post.caption}
                </div>
              ))}
            </div>
          </div>
        )}

        {day.isToday && (
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-destructive rounded-full"></div>
        )}

        {/* Visual indicator for days with posts */}
        {day.posts && day.posts.length > 0 && !day.isToday && (
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full"></div>
        )}

        {/* If today has posts, show both indicators */}
        {day.isToday && day.posts && day.posts.length > 0 && (
          <div className="absolute top-1.5 right-3.5 w-1.5 h-1.5 bg-primary rounded-full"></div>
        )}

        {(!day.posts || day.posts.length === 0) && (
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-card/95 border border-border rounded-sm m-0.5 p-2 backdrop-blur-sm cursor-pointer"
            onClick={handleOpenCreatePost}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-medium text-destructive">
                {day.date}{" "}
                {selectedDate.toLocaleDateString("en-US", { month: "short" })}
              </span>
              <Plus className="h-3 w-3 text-muted-foreground" />
            </div>

            {day.posts && day.posts.length > 0 ? (
              <div className="space-y-2">
                <div className="text-xs font-medium text-foreground">
                  {day.posts.length} post{day.posts.length > 1 ? "s" : ""}
                </div>
                <div className="max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                  <div className="space-y-2">
                    {day.posts.map((post) => (
                      <div
                        key={post._id}
                        className="text-xs cursor-pointer hover:bg-muted/50 rounded p-2 transition-colors"
                        onClick={(e) => handlePostClick(post as Post, e)}
                      >
                        <div className="font-medium text-primary mb-1">
                          {post.platform}
                        </div>
                        <div className="text-muted-foreground line-clamp-2">
                          {post.caption}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 pointer-events-none">
                <div className="mb-2">
                  <Skeleton className="h-6 w-6 rounded-full bg-neutral-500" />
                </div>

                <div className="space-y-1 mb-2">
                  <Skeleton className="h-1.5 w-full bg-neutral-500" />
                  <Skeleton className="h-1.5 w-3/4 bg-neutral-500" />
                  <Skeleton className="h-1.5 w-1/2 bg-neutral-500" />
                </div>

                <Skeleton className="h-6 w-full bg-neutral-500 mb-2" />

                <div className="absolute bottom-2 left-2 right-2 pointer-events-auto">
                  <div className="flex items-center space-x-1.5 p-1.5 rounded bg-muted/40 border border-border/50 hover:bg-muted/60 transition-colors">
                    <Plus className="h-2.5 w-2.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      New post
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="w-full bg-background text-foreground">
        <div className="grid grid-cols-7 border border-border/50 w-full">
          {dayNames.map((dayName, index) => (
            <div
              key={`header-${index}`}
              className="px-1 py-2 text-center text-xs sm:px-4 sm:py-3 sm:text-left sm:text-sm font-medium text-muted-foreground bg-muted/30 border-r border-border/50 last:border-r-0"
            >
              <span className="sm:hidden">{dayName.slice(0, 3)}</span>
              <span className="hidden sm:inline">{dayName}</span>
            </div>
          ))}

          {Array.from({ length: gridLayout.weeks }, (_, weekIndex) =>
            Array.from({ length: 7 }, (_, dayIndex) =>
              renderGridCell(weekIndex, dayIndex)
            )
          )}
        </div>
      </div>

      {/* Post Details Modal */}
      <PostDetailsModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

// Main Calendar Page Component
export default function CalendarPage() {
  const { selectedDate, goToNextMonth, goToPreviousMonth, goToToday } =
    useCalendarStore();

  const handleDateClick = (date: Date) => {
    console.log("Date clicked:", date);
    // You can add navigation to a detailed view or modal here
  };

  const handleAddEvent = (date: Date) => {
    console.log("Add event for date:", date);
    // You can add navigation to create post page with pre-selected date here
  };

  return (
    <div className="container mx-auto p-3 sm:p-6 space-y-6">
      {/* Calendar Header */}
      <div className="flex flex-wrap items-center justify-between gap-y-2">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold">Calendar</h1>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={goToPreviousMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={goToToday}>
              Today
            </Button>
            <Button variant="outline" size="sm" onClick={goToNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="text-lg font-semibold">
          {selectedDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* Calendar Component */}
      <div className="border rounded-lg overflow-hidden">
        <Calendar onDateClick={handleDateClick} onAddEvent={handleAddEvent} />
      </div>
    </div>
  );
}
