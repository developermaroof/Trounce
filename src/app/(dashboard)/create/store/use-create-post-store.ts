import { create } from "zustand";

interface SheetStore {
  openCreatePostSheet: boolean;
  setOpenCreatePostSheet: (open: boolean) => void;
}

export const useCreateSheetStore = create<SheetStore>((set) => ({
  openCreatePostSheet: false,
  setOpenCreatePostSheet: (open) => set({ openCreatePostSheet: open }),
}));
