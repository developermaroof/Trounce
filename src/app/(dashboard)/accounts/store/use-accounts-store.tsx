import { create } from "zustand";

interface SheetStore {
  openAccountsSheet: boolean;
  setOpenAccountsSheet: (open: boolean) => void;
}

export const useAccountsSheetStore = create<SheetStore>((set) => ({
  openAccountsSheet: false,
  setOpenAccountsSheet: (open) => set({ openAccountsSheet: open }),
}));
