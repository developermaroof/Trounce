import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WorkspaceStoreData {
  isWorkspaceDialogOpen: boolean;
  setWorkspaceDialogOpen: (open: boolean) => void;

  selectedWorkspaceId: string | null;
  setSelectedWorkspaceId: (id: string | null) => void;
}

export const useWorkspaceStore = create<WorkspaceStoreData>()(
  persist(
    (set) => ({
      isWorkspaceDialogOpen: false,
      setWorkspaceDialogOpen: (open: boolean) =>
        set({ isWorkspaceDialogOpen: open }),

      selectedWorkspaceId: null,
      setSelectedWorkspaceId: (id: string | null) =>
        set({ selectedWorkspaceId: id }),
    }),
    {
      name: "workspace-storage",
      partialize: (state) => ({
        selectedWorkspaceId: state.selectedWorkspaceId,
      }),
    }
  )
);
