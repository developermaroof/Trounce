import { create } from "zustand";
import { Post } from "@/routes/posts.api";

interface CalendarStore {
  selectedDate: Date;
  posts: Post[];
  setSelectedDate: (date: Date) => void;
  setPosts: (posts: Post[]) => void;
  goToNextMonth: () => void;
  goToPreviousMonth: () => void;
  goToToday: () => void;
}

export const useCalendarStore = create<CalendarStore>((set) => ({
  selectedDate: new Date(),
  posts: [],
  setSelectedDate: (date) => set({ selectedDate: date }),
  setPosts: (posts) => set({ posts }),
  goToNextMonth: () =>
    set((state) => ({
      selectedDate: new Date(
        state.selectedDate.getFullYear(),
        state.selectedDate.getMonth() + 1,
        1
      ),
    })),
  goToPreviousMonth: () =>
    set((state) => ({
      selectedDate: new Date(
        state.selectedDate.getFullYear(),
        state.selectedDate.getMonth() - 1,
        1
      ),
    })),
  goToToday: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    set({ selectedDate: today });
  },
}));
