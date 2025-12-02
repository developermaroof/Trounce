"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Search,
  Loader2,
  Check,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useAllAgencies,
  useCreateAgency,
  useUpdateAgency,
  useDeleteAgency,
  useUpdateAgencyStatus
} from "@/services/agency.service";
import { SuperAdminAgency } from "@/routes/agency.api";
import { Skeleton } from "@/components/ui/skeleton";

// Agency Plan type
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

// SuperAdmin User ID - TODO: Replace with actual SuperAdmin user ID from auth when implemented
const SUPERADMIN_USER_ID = "799a5aad2e4a638462b8e973";

// Dummy plans data (same as agency-plans page)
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
      paymentPlanId: "plan_starter_001"
    },
    createdAt: "2025-01-15T10:30:00.000Z",
    isActive: true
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
      paymentPlanId: "plan_professional_001"
    },
    createdAt: "2025-01-10T09:15:00.000Z",
    isActive: true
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
      paymentPlanId: "plan_enterprise_001"
    },
    createdAt: "2025-01-05T08:00:00.000Z",
    isActive: true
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
      paymentPlanId: "plan_basic_001"
    },
    createdAt: "2024-12-20T12:00:00.000Z",
    isActive: false
  }
];

// Helper function to get current plan for an agency (dummy - will be replaced with API)
const getCurrentPlanForAgency = (agencyId: string): AgencyPlan | null => {
  // For now, assign plans randomly or use first plan as default
  // This will be replaced with actual API call later
  return dummyPlans[1] || null; // Default to Professional plan
};

export default function AgenciesPage() {
  const router = useRouter();
  const [selectedAgency, setSelectedAgency] = useState<SuperAdminAgency | null>(
    null
  );
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpgradePlanModalOpen, setIsUpgradePlanModalOpen] = useState(false);
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] =
    useState<AgencyPlan | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<
    "name" | "createdAt" | "status" | "paymentVerified"
  >("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [createFormData, setCreateFormData] = useState({
    name: "",
    preferredEmail: ""
  });

  const [updateFormData, setUpdateFormData] = useState({ name: "" });

  // API hooks
  const { data: agencies, isLoading, error } = useAllAgencies();
  const createMutation = useCreateAgency();
  const updateMutation = useUpdateAgency();
  const deleteMutation = useDeleteAgency();
  const updateStatusMutation = useUpdateAgencyStatus();

  // Filter agencies based on search query
  const filteredAgencies = (agencies || []).filter((agency) =>
    agency.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort agencies
  const sortedAgencies = [...filteredAgencies].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortField) {
      case "name":
        aValue = a.name || "";
        bValue = b.name || "";
        break;
      case "createdAt":
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
        break;
      case "status":
        aValue = a.isActive ? "Active" : "Inactive";
        bValue = b.isActive ? "Active" : "Inactive";
        break;
      case "paymentVerified":
        aValue = a.isPaymentVerified ? "Verified" : "Not Verified";
        bValue = b.isPaymentVerified ? "Verified" : "Not Verified";
        break;
      default:
        return 0;
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    } else {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    }
  });

  // Paginate agencies
  const totalPages = Math.ceil(sortedAgencies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedAgencies = sortedAgencies.slice(startIndex, endIndex);

  // Reset to page 1 when search query changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // Handle sort
  const handleSort = (
    field: "name" | "createdAt" | "status" | "paymentVerified"
  ) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const getSortIcon = (
    field: "name" | "createdAt" | "status" | "paymentVerified"
  ) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 ml-1 opacity-50" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-3 w-3 ml-1" />
    ) : (
      <ArrowDown className="h-3 w-3 ml-1" />
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const handleViewDetails = (agency: SuperAdminAgency) => {
    setSelectedAgency(agency);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    setCreateFormData({ name: "", preferredEmail: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (!createFormData.name) return;

    try {
      await createMutation.mutateAsync({
        name: createFormData.name,
        userId: SUPERADMIN_USER_ID
      });
      setIsCreateModalOpen(false);
      setCreateFormData({ name: "", preferredEmail: "" });
    } catch (error) {
      console.error("Error creating agency:", error);
    }
  };

  const handleUpdate = (agency: SuperAdminAgency) => {
    setSelectedAgency(agency);
    setUpdateFormData({ name: agency.name });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = async () => {
    if (!selectedAgency || !updateFormData.name) return;

    try {
      await updateMutation.mutateAsync({
        id: selectedAgency._id,
        data: { name: updateFormData.name }
      });
      setIsUpdateModalOpen(false);
      setSelectedAgency(null);
      setUpdateFormData({ name: "" });
    } catch (error) {
      console.error("Error updating agency:", error);
    }
  };

  const handleDelete = (agency: SuperAdminAgency) => {
    setSelectedAgency(agency);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedAgency) return;

    try {
      await deleteMutation.mutateAsync(selectedAgency._id);
      setIsDeleteModalOpen(false);
      setSelectedAgency(null);
    } catch (error) {
      console.error("Error deleting agency:", error);
    }
  };

  const handleToggleStatus = async (agency: SuperAdminAgency) => {
    try {
      await updateStatusMutation.mutateAsync({
        id: agency._id,
        data: { isActive: !agency.isActive }
      });
    } catch (error) {
      console.error("Error updating agency status:", error);
    }
  };

  const handleUpgradePlan = () => {
    setIsUpgradePlanModalOpen(true);
  };

  const handleSelectPlan = (plan: AgencyPlan) => {
    setSelectedPlanForUpgrade(plan);
  };

  const handleConfirmPlanUpgrade = async () => {
    if (!selectedAgency || !selectedPlanForUpgrade) return;

    // TODO: Implement API call to update agency plan
    console.log("Upgrading agency plan:", {
      agencyId: selectedAgency._id,
      planId: selectedPlanForUpgrade._id,
      planName: selectedPlanForUpgrade.name
    });

    // Close modals and reset
    setIsUpgradePlanModalOpen(false);
    setSelectedPlanForUpgrade(null);
    // Optionally refresh agencies data
  };

  // Email validation function
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  return (
    <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
      {/* Search Bar and Create Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search agencies by name..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Create Agency</span>
        </Button>
      </div>

      {/* Error State */}
      {error && (
        <div className="rounded-md border border-destructive bg-destructive/10 p-4">
          <p className="text-sm text-destructive">
            Error loading agencies. Please try again.
          </p>
        </div>
      )}

      {/* Table View */}
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Name
                  {getSortIcon("name")}
                </button>
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("createdAt")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Created At
                  {getSortIcon("createdAt")}
                </button>
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("paymentVerified")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Payment Verified
                  {getSortIcon("paymentVerified")}
                </button>
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("status")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Status
                  {getSortIcon("status")}
                </button>
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Workspaces
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-4">
                  <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </td>
              </tr>
            ) : sortedAgencies.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  {searchQuery
                    ? `No agencies found matching "${searchQuery}"`
                    : "No agencies found"}
                </td>
              </tr>
            ) : (
              paginatedAgencies.map((agency) => (
                <tr
                  key={agency._id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[11px] sm:text-xs md:text-sm font-medium">
                    {agency.name}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {formatDate(agency.createdAt)}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Badge
                      variant={
                        agency.isPaymentVerified ? "default" : "secondary"
                      }
                      className="text-[10px] sm:text-xs"
                    >
                      {agency.isPaymentVerified ? "Verified" : "Not Verified"}
                    </Badge>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(agency)}
                      disabled={updateStatusMutation.isPending}
                      className="h-auto p-0"
                    >
                      <Badge
                        variant={agency.isActive ? "default" : "outline"}
                        className="text-[10px] sm:text-xs cursor-pointer"
                      >
                        {agency.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </Button>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        router.push(
                          `/superadmin/agencies/workspaces?agencyId=${agency._id}`
                        )
                      }
                      className="text-[10px] sm:text-xs h-7 sm:h-8"
                    >
                      All Workspaces
                    </Button>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(agency)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdate(agency)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Pencil className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(agency)}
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

      {/* Pagination Controls */}
      {sortedAgencies.length > 0 && (
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to{" "}
            {Math.min(endIndex, sortedAgencies.length)} of{" "}
            {sortedAgencies.length} agencies
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => {
                  return (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  );
                })
                .map((page, index, array) => {
                  const showEllipsisBefore =
                    index > 0 && page - array[index - 1] > 1;
                  return (
                    <div key={page} className="flex items-center gap-1">
                      {showEllipsisBefore && (
                        <span className="px-2 text-sm text-muted-foreground">
                          ...
                        </span>
                      )}
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="min-w-10"
                      >
                        {page}
                      </Button>
                    </div>
                  );
                })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Agency Details
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              View detailed information about the agency
            </DialogDescription>
          </DialogHeader>
          {selectedAgency && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Agency ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedAgency._id}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    User ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedAgency.userId}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Name
                </p>
                <p className="text-sm sm:text-base font-medium">
                  {selectedAgency.name}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Created At
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {formatDate(selectedAgency.createdAt)}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                    Payment Verified
                  </p>
                  <Badge
                    variant={
                      selectedAgency.isPaymentVerified ? "default" : "secondary"
                    }
                    className="text-xs"
                  >
                    {selectedAgency.isPaymentVerified
                      ? "Verified"
                      : "Not Verified"}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                    Status
                  </p>
                  <Badge
                    variant={selectedAgency.isActive ? "default" : "outline"}
                    className="text-xs"
                  >
                    {selectedAgency.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>

              {/* Current Plan Section */}
              <div className="border-t pt-4 mt-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                      Current Plan
                    </p>
                    {(() => {
                      const currentPlan = getCurrentPlanForAgency(
                        selectedAgency._id
                      );
                      return currentPlan ? (
                        <div>
                          <p className="text-sm sm:text-base font-semibold">
                            {currentPlan.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${currentPlan.monthlyPrice}/mo or $
                            {currentPlan.annualPrice}/yr
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          No plan assigned
                        </p>
                      );
                    })()}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUpgradePlan}
                    className="text-xs sm:text-sm"
                  >
                    Upgrade Plan
                  </Button>
                </div>
                {(() => {
                  const currentPlan = getCurrentPlanForAgency(
                    selectedAgency._id
                  );
                  return currentPlan ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2 bg-muted rounded">
                        <span className="text-muted-foreground">Users: </span>
                        <span className="font-medium">
                          {currentPlan.details.userCount}
                        </span>
                      </div>
                      <div className="p-2 bg-muted rounded">
                        <span className="text-muted-foreground">
                          Workspaces:{" "}
                        </span>
                        <span className="font-medium">
                          {currentPlan.details.workspaceCount}
                        </span>
                      </div>
                      <div className="p-2 bg-muted rounded">
                        <span className="text-muted-foreground">
                          Social Profiles:{" "}
                        </span>
                        <span className="font-medium">
                          {currentPlan.details.socialProfiles}
                        </span>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Agency Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Create Agency
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new agency to the system
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Agency Name</Label>
              <Input
                id="name"
                placeholder="Enter agency name"
                value={createFormData.name}
                onChange={(e) =>
                  setCreateFormData({ ...createFormData, name: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="preferredEmail">Preferred Email</Label>
            <Input
              id="preferredEmail"
              placeholder="Enter preferred email"
              type="email"
              value={createFormData.preferredEmail}
              onChange={(e) =>
                setCreateFormData({
                  ...createFormData,
                  preferredEmail: e.target.value
                })
              }
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
              disabled={createMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateSubmit}
              disabled={
                !createFormData.name ||
                !createFormData.preferredEmail ||
                !isValidEmail(createFormData.preferredEmail) ||
                createMutation.isPending
              }
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Agency Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Update Agency
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update agency information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="update-name">Agency Name</Label>
              <Input
                id="update-name"
                placeholder="Enter agency name"
                value={updateFormData.name}
                onChange={(e) => setUpdateFormData({ name: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUpdateModalOpen(false)}
              disabled={updateMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={!updateFormData.name || updateMutation.isPending}
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Delete Agency
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Are you sure you want to delete "{selectedAgency?.name}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
              disabled={deleteMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upgrade Plan Modal */}
      <Dialog
        open={isUpgradePlanModalOpen}
        onOpenChange={setIsUpgradePlanModalOpen}
      >
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Select Plan for {selectedAgency?.name}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Choose a plan to upgrade or change the agency's current plan
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dummyPlans
                .filter((plan) => plan.isActive)
                .map((plan) => (
                  <div
                    key={plan._id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPlanForUpgrade?._id === plan._id
                        ? "border-primary bg-primary/5"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <Badge className="mb-2 text-xs sm:text-sm">
                          {plan.name}
                        </Badge>
                        <div>
                          <span className="text-2xl font-semibold">
                            ${plan.monthlyPrice}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            /mo
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          ${plan.annualPrice}/yr
                        </p>
                      </div>
                      {selectedPlanForUpgrade?._id === plan._id && (
                        <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="h-3 w-3 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{plan.details.userCount} Users</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{plan.details.workspaceCount} Workspaces</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>
                          {plan.details.socialProfiles} Social Profiles
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{plan.details.AiCredits} AI Credits</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>
                          {plan.details.automationRuns} Automation Runs
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{plan.details.products} Products</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsUpgradePlanModalOpen(false);
                setSelectedPlanForUpgrade(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmPlanUpgrade}
              disabled={!selectedPlanForUpgrade}
            >
              {selectedPlanForUpgrade
                ? `Upgrade to ${selectedPlanForUpgrade.name}`
                : "Select a Plan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
