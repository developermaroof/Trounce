export interface paymentPlan {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  details: {
    socialProfiles: number;
    AiCredits: number;
    automationRuns: number;
    products: number;
    workspaceCount: number;
    userCount: number;
    paymentPlanId: string;
  };
}
