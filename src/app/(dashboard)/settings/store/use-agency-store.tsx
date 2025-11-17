import { create } from "zustand";
import { agencyService } from "@/services/agency.service";
import { Agency } from "@/routes/agency.api";

interface AgencyStore {
  agency: Agency | null;
  loading: boolean;
  error: string | null;
  fetchAgency: (agencyId: string, token: string) => Promise<void>;
  uploadAgencyImage: (
    image: File,
    agencyId: string,
    token: string
  ) => Promise<void>;
  clearError: () => void;
}

export const useAgencyStore = create<AgencyStore>((set, get) => ({
  agency: null,
  loading: false,
  error: null,

  fetchAgency: async (agencyId: string, token: string) => {
    if (!token) return;

    set({ loading: true, error: null });
    try {
      const agency = await agencyService.getAgency(agencyId, token);
      set({ agency, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  uploadAgencyImage: async (image: File, agencyId: string, token: string) => {
    if (!token) return;

    set({ loading: true, error: null });
    try {
      await agencyService.uploadImage(image, agencyId, token);
      // Refresh agency data after upload
      await get().fetchAgency(agencyId, token);
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
