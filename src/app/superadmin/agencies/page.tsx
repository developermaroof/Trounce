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
import { useRouter } from "next/navigation";
import {
  useAllAgencies,
  useCreateAgency,
  useUpdateAgency,
  useDeleteAgency,
  useUpdateAgencyStatus,
} from "@/services/agency.service";
import { SuperAdminAgency } from "@/routes/agency.api";
import { Skeleton } from "@/components/ui/skeleton";

export default function AgenciesPage() {
  const router = useRouter();
  const [selectedAgency, setSelectedAgency] = useState<SuperAdminAgency | null>(
    null
  );
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [createFormData, setCreateFormData] = useState({
    name: "",
    userId: "",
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

  const handleViewDetails = (agency: SuperAdminAgency) => {
    setSelectedAgency(agency);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    setCreateFormData({ name: "", userId: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (!createFormData.name || !createFormData.userId) return;

    try {
      await createMutation.mutateAsync({
        name: createFormData.name,
        userId: createFormData.userId,
      });
      setIsCreateModalOpen(false);
      setCreateFormData({ name: "", userId: "" });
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
        data: { name: updateFormData.name },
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
        data: { isActive: !agency.isActive },
      });
    } catch (error) {
      console.error("Error updating agency status:", error);
    }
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
            onChange={(e) => setSearchQuery(e.target.value)}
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
                Name
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Created At
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Payment Verified
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Status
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
            ) : filteredAgencies.length === 0 ? (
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
              filteredAgencies.map((agency) => (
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
            <div className="grid gap-2">
              <Label htmlFor="userId">User ID</Label>
              <Input
                id="userId"
                placeholder="Enter user ID"
                value={createFormData.userId}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    userId: e.target.value,
                  })
                }
              />
            </div>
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
                !createFormData.userId ||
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
    </div>
  );
}
