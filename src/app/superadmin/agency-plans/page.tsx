"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Eye, Search, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// Agency Plan type matching the payment plan structure
interface AgencyPlan {
  _id: string;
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
  createdAt: string;
  isActive: boolean;
}

// Dummy data for Agency Plans
const dummyPlans: AgencyPlan[] = [
  {
    _id: "1",
    name: "Starter",
    monthlyPrice: 29,
    annualPrice: 290,
    details: {
      socialProfiles: 5,
      AiCredits: 100,
      automationRuns: 50,
      products: 10,
      workspaceCount: 2,
      userCount: 3,
      paymentPlanId: "plan_starter_001",
    },
    createdAt: "2025-01-15T10:30:00.000Z",
    isActive: true,
  },
  {
    _id: "2",
    name: "Professional",
    monthlyPrice: 79,
    annualPrice: 790,
    details: {
      socialProfiles: 15,
      AiCredits: 500,
      automationRuns: 200,
      products: 50,
      workspaceCount: 5,
      userCount: 10,
      paymentPlanId: "plan_professional_001",
    },
    createdAt: "2025-01-10T09:15:00.000Z",
    isActive: true,
  },
  {
    _id: "3",
    name: "Enterprise",
    monthlyPrice: 199,
    annualPrice: 1990,
    details: {
      socialProfiles: 50,
      AiCredits: 2000,
      automationRuns: 1000,
      products: 200,
      workspaceCount: 20,
      userCount: 50,
      paymentPlanId: "plan_enterprise_001",
    },
    createdAt: "2025-01-05T08:00:00.000Z",
    isActive: true,
  },
  {
    _id: "4",
    name: "Basic",
    monthlyPrice: 9,
    annualPrice: 90,
    details: {
      socialProfiles: 2,
      AiCredits: 25,
      automationRuns: 10,
      products: 5,
      workspaceCount: 1,
      userCount: 1,
      paymentPlanId: "plan_basic_001",
    },
    createdAt: "2024-12-20T12:00:00.000Z",
    isActive: false,
  },
];

export default function AgencyPlansPage() {
  const [selectedPlan, setSelectedPlan] = useState<AgencyPlan | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [plans, setPlans] = useState<AgencyPlan[]>(dummyPlans);
  const [isLoading] = useState(false);
  const [createFormData, setCreateFormData] = useState({
    name: "",
    monthlyPrice: "",
    annualPrice: "",
    socialProfiles: "",
    AiCredits: "",
    automationRuns: "",
    products: "",
    workspaceCount: "",
    userCount: "",
    paymentPlanId: "",
  });
  const [updateFormData, setUpdateFormData] = useState({
    name: "",
    monthlyPrice: "",
    annualPrice: "",
    socialProfiles: "",
    AiCredits: "",
    automationRuns: "",
    products: "",
    workspaceCount: "",
    userCount: "",
    paymentPlanId: "",
  });

  // Filter plans based on search query
  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleViewDetails = (plan: AgencyPlan) => {
    setSelectedPlan(plan);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    setCreateFormData({
      name: "",
      monthlyPrice: "",
      annualPrice: "",
      socialProfiles: "",
      AiCredits: "",
      automationRuns: "",
      products: "",
      workspaceCount: "",
      userCount: "",
      paymentPlanId: "",
    });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = () => {
    if (
      !createFormData.name ||
      !createFormData.monthlyPrice ||
      !createFormData.annualPrice ||
      !createFormData.paymentPlanId
    )
      return;

    const newPlan: AgencyPlan = {
      _id: Date.now().toString(),
      name: createFormData.name,
      monthlyPrice: Number(createFormData.monthlyPrice),
      annualPrice: Number(createFormData.annualPrice),
      details: {
        socialProfiles: Number(createFormData.socialProfiles) || 0,
        AiCredits: Number(createFormData.AiCredits) || 0,
        automationRuns: Number(createFormData.automationRuns) || 0,
        products: Number(createFormData.products) || 0,
        workspaceCount: Number(createFormData.workspaceCount) || 0,
        userCount: Number(createFormData.userCount) || 0,
        paymentPlanId: createFormData.paymentPlanId,
      },
      createdAt: new Date().toISOString(),
      isActive: true,
    };

    setPlans([...plans, newPlan]);
    setIsCreateModalOpen(false);
    setCreateFormData({
      name: "",
      monthlyPrice: "",
      annualPrice: "",
      socialProfiles: "",
      AiCredits: "",
      automationRuns: "",
      products: "",
      workspaceCount: "",
      userCount: "",
      paymentPlanId: "",
    });
  };

  const handleUpdate = (plan: AgencyPlan) => {
    setSelectedPlan(plan);
    setUpdateFormData({
      name: plan.name,
      monthlyPrice: plan.monthlyPrice.toString(),
      annualPrice: plan.annualPrice.toString(),
      socialProfiles: plan.details.socialProfiles.toString(),
      AiCredits: plan.details.AiCredits.toString(),
      automationRuns: plan.details.automationRuns.toString(),
      products: plan.details.products.toString(),
      workspaceCount: plan.details.workspaceCount.toString(),
      userCount: plan.details.userCount.toString(),
      paymentPlanId: plan.details.paymentPlanId,
    });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = () => {
    if (
      !selectedPlan ||
      !updateFormData.name ||
      !updateFormData.monthlyPrice ||
      !updateFormData.annualPrice ||
      !updateFormData.paymentPlanId
    )
      return;

    setPlans(
      plans.map((plan) =>
        plan._id === selectedPlan._id
          ? {
              ...plan,
              name: updateFormData.name,
              monthlyPrice: Number(updateFormData.monthlyPrice),
              annualPrice: Number(updateFormData.annualPrice),
              details: {
                socialProfiles: Number(updateFormData.socialProfiles) || 0,
                AiCredits: Number(updateFormData.AiCredits) || 0,
                automationRuns: Number(updateFormData.automationRuns) || 0,
                products: Number(updateFormData.products) || 0,
                workspaceCount: Number(updateFormData.workspaceCount) || 0,
                userCount: Number(updateFormData.userCount) || 0,
                paymentPlanId: updateFormData.paymentPlanId,
              },
            }
          : plan
      )
    );
    setIsUpdateModalOpen(false);
    setSelectedPlan(null);
    setUpdateFormData({
      name: "",
      monthlyPrice: "",
      annualPrice: "",
      socialProfiles: "",
      AiCredits: "",
      automationRuns: "",
      products: "",
      workspaceCount: "",
      userCount: "",
      paymentPlanId: "",
    });
  };

  const handleDelete = (plan: AgencyPlan) => {
    setSelectedPlan(plan);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedPlan) return;

    setPlans(plans.filter((plan) => plan._id !== selectedPlan._id));
    setIsDeleteModalOpen(false);
    setSelectedPlan(null);
  };

  const handleToggleStatus = (plan: AgencyPlan) => {
    setPlans(
      plans.map((p) => (p._id === plan._id ? { ...p, isActive: !p.isActive } : p))
    );
  };

  return (
    <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
      {/* Search Bar and Create Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search plans by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Create Plan</span>
        </Button>
      </div>

      {/* Table View */}
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Plan Name
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Monthly Price
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Annual Price
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Users
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Workspaces
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Status
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-4">
                  <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </td>
              </tr>
            ) : filteredPlans.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  {searchQuery
                    ? `No plans found matching "${searchQuery}"`
                    : "No plans found"}
                </td>
              </tr>
            ) : (
              filteredPlans.map((plan) => (
                <tr
                  key={plan._id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[11px] sm:text-xs md:text-sm font-medium">
                    {plan.name}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    ${plan.monthlyPrice}/mo
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    ${plan.annualPrice}/yr
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {plan.details.userCount}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {plan.details.workspaceCount}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(plan)}
                      className="h-auto p-0"
                    >
                      <Badge
                        variant={plan.isActive ? "default" : "outline"}
                        className="text-[10px] sm:text-xs cursor-pointer"
                      >
                        {plan.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </Button>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(plan)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdate(plan)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Pencil className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(plan)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Plan Details</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              View detailed information about the plan
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Plan ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedPlan._id}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Payment Plan ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedPlan.details.paymentPlanId}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Plan Name
                </p>
                <p className="text-sm sm:text-base font-medium">
                  {selectedPlan.name}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Monthly Price
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    ${selectedPlan.monthlyPrice}/mo
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Annual Price
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    ${selectedPlan.annualPrice}/yr
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Created At
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {formatDate(selectedPlan.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                  Plan Features
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Users:</span>
                    <span className="font-medium">{selectedPlan.details.userCount}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Workspaces:</span>
                    <span className="font-medium">
                      {selectedPlan.details.workspaceCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Social Profiles:</span>
                    <span className="font-medium">
                      {selectedPlan.details.socialProfiles}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">AI Credits:</span>
                    <span className="font-medium">
                      {selectedPlan.details.AiCredits}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Automation Runs:</span>
                    <span className="font-medium">
                      {selectedPlan.details.automationRuns}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Products:</span>
                    <span className="font-medium">{selectedPlan.details.products}</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                  Status
                </p>
                <Badge
                  variant={selectedPlan.isActive ? "default" : "outline"}
                  className="text-xs"
                >
                  {selectedPlan.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Plan Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Create Plan</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new agency plan to the system
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="create-name">Plan Name</Label>
              <Input
                id="create-name"
                placeholder="Enter plan name"
                value={createFormData.name}
                onChange={(e) =>
                  setCreateFormData({ ...createFormData, name: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="create-monthly">Monthly Price ($)</Label>
                <Input
                  id="create-monthly"
                  type="number"
                  placeholder="0"
                  value={createFormData.monthlyPrice}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      monthlyPrice: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="create-annual">Annual Price ($)</Label>
                <Input
                  id="create-annual"
                  type="number"
                  placeholder="0"
                  value={createFormData.annualPrice}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      annualPrice: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="create-payment-plan-id">Payment Plan ID</Label>
              <Input
                id="create-payment-plan-id"
                placeholder="Enter payment plan ID"
                value={createFormData.paymentPlanId}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    paymentPlanId: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="create-users">Users</Label>
                <Input
                  id="create-users"
                  type="number"
                  placeholder="0"
                  value={createFormData.userCount}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      userCount: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="create-workspaces">Workspaces</Label>
                <Input
                  id="create-workspaces"
                  type="number"
                  placeholder="0"
                  value={createFormData.workspaceCount}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      workspaceCount: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="create-social-profiles">Social Profiles</Label>
                <Input
                  id="create-social-profiles"
                  type="number"
                  placeholder="0"
                  value={createFormData.socialProfiles}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      socialProfiles: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="create-ai-credits">AI Credits</Label>
                <Input
                  id="create-ai-credits"
                  type="number"
                  placeholder="0"
                  value={createFormData.AiCredits}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      AiCredits: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="create-automation-runs">Automation Runs</Label>
                <Input
                  id="create-automation-runs"
                  type="number"
                  placeholder="0"
                  value={createFormData.automationRuns}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      automationRuns: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="create-products">Products</Label>
                <Input
                  id="create-products"
                  type="number"
                  placeholder="0"
                  value={createFormData.products}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      products: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateSubmit}
              disabled={
                !createFormData.name ||
                !createFormData.monthlyPrice ||
                !createFormData.annualPrice ||
                !createFormData.paymentPlanId
              }
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Plan Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Update Plan</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update plan information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="update-name">Plan Name</Label>
              <Input
                id="update-name"
                placeholder="Enter plan name"
                value={updateFormData.name}
                onChange={(e) =>
                  setUpdateFormData({ ...updateFormData, name: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="update-monthly">Monthly Price ($)</Label>
                <Input
                  id="update-monthly"
                  type="number"
                  placeholder="0"
                  value={updateFormData.monthlyPrice}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      monthlyPrice: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-annual">Annual Price ($)</Label>
                <Input
                  id="update-annual"
                  type="number"
                  placeholder="0"
                  value={updateFormData.annualPrice}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      annualPrice: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-payment-plan-id">Payment Plan ID</Label>
              <Input
                id="update-payment-plan-id"
                placeholder="Enter payment plan ID"
                value={updateFormData.paymentPlanId}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    paymentPlanId: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="update-users">Users</Label>
                <Input
                  id="update-users"
                  type="number"
                  placeholder="0"
                  value={updateFormData.userCount}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      userCount: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-workspaces">Workspaces</Label>
                <Input
                  id="update-workspaces"
                  type="number"
                  placeholder="0"
                  value={updateFormData.workspaceCount}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      workspaceCount: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="update-social-profiles">Social Profiles</Label>
                <Input
                  id="update-social-profiles"
                  type="number"
                  placeholder="0"
                  value={updateFormData.socialProfiles}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      socialProfiles: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-ai-credits">AI Credits</Label>
                <Input
                  id="update-ai-credits"
                  type="number"
                  placeholder="0"
                  value={updateFormData.AiCredits}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      AiCredits: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="update-automation-runs">Automation Runs</Label>
                <Input
                  id="update-automation-runs"
                  type="number"
                  placeholder="0"
                  value={updateFormData.automationRuns}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      automationRuns: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-products">Products</Label>
                <Input
                  id="update-products"
                  type="number"
                  placeholder="0"
                  value={updateFormData.products}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      products: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUpdateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={
                !updateFormData.name ||
                !updateFormData.monthlyPrice ||
                !updateFormData.annualPrice ||
                !updateFormData.paymentPlanId
              }
            >
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Plan Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Delete Plan</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Are you sure you want to delete this plan? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && (
            <div className="py-4">
              <p className="text-sm font-medium">
                Plan: {selectedPlan.name} (${selectedPlan.monthlyPrice}/mo)
              </p>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
