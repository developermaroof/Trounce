import { create } from "zustand";

export interface UserData {
  fullName: string;
  userType: string;
  userID: string;
  userId: string; 
  agencyId: string;
  agencyName: string;
  email: string;
  message: string;
  token: string;
  workspaceId: string;
  firstName: string | null;
  lastName: string | null;
  workspaceName: string;
  isPaymentVerified: boolean;
  userRole: string;
}

export interface PlanDetailsData {
  socialProfiles: number;
  AiCredits: number;
  automationRuns: number;
  products: number;
  workspaceCount: number;
  userCount: number;
  paymentPlanId: string;
}

export interface PlanData {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  details: PlanDetailsData;
}

export interface SelectedPlanData {
  paymentPlanId: string;
  amount: number;
  paymentPlan: "monthly" | "yearly";
}

interface UserAuthStoreData {
  user: UserData | null;
  setUser: (data: UserData | null) => void;

  plan: PlanData | null;
  selectedPlan: SelectedPlanData | null;

  setSelectedPlanInfo: (plan: PlanData, selectedPlan: SelectedPlanData) => void;
  clearAuth: () => void;
}

export const useUserAuthStore = create<UserAuthStoreData>((set) => ({
  user: null,
  plan: null,
  selectedPlan: null,

  setUser: (data: UserData | null) => {
    set({ user: data });
  },

  setSelectedPlanInfo: (plan: PlanData, selectedPlan: SelectedPlanData) => {
    set({ plan, selectedPlan });
  },

  clearAuth: () => {
    set({
      user: null,
      plan: null,
      selectedPlan: null,
    });
  },
}));
