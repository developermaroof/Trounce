"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
import {
  Pencil,
  Eye,
  Search,
  Loader2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
} from "lucide-react";
import {
  useWorkspaceAllUsers,
  useUpdateWorkspaceUserData,
  useUpdateUserStatus,
} from "@/services/agency.service";
import { useAllWorkspacesByAgencyId } from "@/services/agency.service";
import { SuperAdminUser } from "@/routes/agency.api";
import { toast } from "sonner";

// SuperAdmin User ID and Role ID - TODO: Replace with actual values from auth when implemented
const SUPERADMIN_USER_ID = "799a5aad2e4a638462b8e973";
const DEFAULT_ROLE_ID = "688a5aad2e4a638462b8e975";

interface User extends SuperAdminUser {
  fullName?: string;
  workspaceId?: string;
  agencyId?: string;
  userRole?: string;
}

function UsersPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const workspaceId = searchParams.get("workspaceId");

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<
    "fullName" | "email" | "createdAt" | "role" | "status"
  >("fullName");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [updateFormData, setUpdateFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });

  // API hooks
  const {
    data: usersData,
    isLoading: usersLoading,
    refetch: refetchUsers,
  } = useWorkspaceAllUsers(workspaceId);
  const agencyIdParam = searchParams.get("agencyId");
  const { data: workspaces = [] } = useAllWorkspacesByAgencyId(agencyIdParam);
  const updateUserMutation = useUpdateWorkspaceUserData();
  const updateUserStatusMutation = useUpdateUserStatus();

  // Ensure users is always an array
  const users = Array.isArray(usersData) ? usersData : [];

  // Get workspace name from workspace ID
  const workspace = workspaces.find((w) => w._id === workspaceId);
  const workspaceName = workspace?.name || "All Workspaces";

  // Get agencyId from URL param or workspace
  const agencyIdFromParam = agencyIdParam || null;
  const agencyIdFromWorkspace = workspace?.agencyId || null;
  const finalAgencyId = agencyIdFromParam || agencyIdFromWorkspace || undefined;

  // Map users to include fullName for display
  const mappedUsers: User[] = users.map((user) => ({
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
    workspaceId: workspaceId || undefined,
    agencyId: finalAgencyId,
  }));

  // Filter users based on search query
  const filteredUsers = mappedUsers.filter((user) => {
    const matchesSearch =
      user.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortField) {
      case "fullName":
        aValue = a.fullName || "";
        bValue = b.fullName || "";
        break;
      case "email":
        aValue = a.email || "";
        bValue = b.email || "";
        break;
      case "createdAt":
        aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        break;
      case "role":
        aValue =
          typeof a.userRoleId === "string"
            ? a.userRoleId
            : typeof a.userRoleId === "object" && a.userRoleId !== null
            ? (a.userRoleId as any)?.role || ""
            : "";
        bValue =
          typeof b.userRoleId === "string"
            ? b.userRoleId
            : typeof b.userRoleId === "object" && b.userRoleId !== null
            ? (b.userRoleId as any)?.role || ""
            : "";
        break;
      case "status":
        aValue = a.isActive ? "Active" : "Inactive";
        bValue = b.isActive ? "Active" : "Inactive";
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

  // Paginate users
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = sortedUsers.slice(startIndex, endIndex);

  // Reset to page 1 when search query changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // Handle sort
  const handleSort = (
    field: "fullName" | "email" | "createdAt" | "role" | "status"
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
    field: "fullName" | "email" | "createdAt" | "role" | "status"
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
      minute: "2-digit",
    });
  };

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const handleUpdate = (user: User) => {
    if (!workspaceId) {
      toast.error("Workspace ID is missing. Please refresh the page.");
      return;
    }

    setSelectedUser(user);
    setUpdateFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: "", // Don't pre-fill password
      address: user.address || "",
      city: user.city || "",
      state: user.state || "",
      zipCode: user.zipcode || "",
      country: user.country || "",
    });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = async () => {
    if (
      !selectedUser ||
      !updateFormData.firstName ||
      !updateFormData.lastName ||
      !updateFormData.email
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!workspaceId || typeof workspaceId !== "string") {
      toast.error("Workspace ID is missing. Please navigate from a workspace.");
      return;
    }

    try {
      // Ensure workspaceId is a valid string
      const validWorkspaceId = workspaceId?.trim();
      if (!validWorkspaceId) {
        toast.error("Invalid workspace ID. Please refresh the page.");
        return;
      }

      // Get agencyId from URL params or workspace data
      const agencyIdFromParam = agencyIdParam || null;
      const currentWorkspace = workspaces.find(
        (w) => w._id === validWorkspaceId
      );
      const agencyIdFromWorkspace = currentWorkspace?.agencyId || null;
      const agencyId = agencyIdFromParam || agencyIdFromWorkspace || "N/A";

      // Verify userId exists and is valid
      const userId = selectedUser._id;
      if (!userId) {
        toast.error("User ID is missing. Please select a user again.");
        return;
      }

      const payload = {
        workspaceId: validWorkspaceId,
        data: {
          userId: userId,
          firstName: updateFormData.firstName.trim(),
          lastName: updateFormData.lastName.trim(),
          email: updateFormData.email.trim(),
          password: updateFormData.password || "KeepCurrentPassword123!",
          address: updateFormData.address.trim() || "N/A",
          city: updateFormData.city.trim() || "N/A",
          state: updateFormData.state.trim() || "N/A",
          zipCode: updateFormData.zipCode.trim() || "00000",
          country: updateFormData.country.trim() || "N/A",
          roleId:
            typeof selectedUser.userRoleId === "string"
              ? selectedUser.userRoleId
              : typeof selectedUser.userRoleId === "object" &&
                selectedUser.userRoleId !== null
              ? (selectedUser.userRoleId as any)?._id || DEFAULT_ROLE_ID
              : DEFAULT_ROLE_ID,
          isPrimary: false,
        },
      };

      await updateUserMutation.mutateAsync(payload);

      // Manually refetch to ensure UI is updated
      await refetchUsers();

      toast.success("User updated successfully");
      setIsUpdateModalOpen(false);
      setSelectedUser(null);
      setUpdateFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      });
    } catch (error: any) {
      const errorResponse = error?.response?.data;
      const statusCode = error?.response?.status;
      const updateErrorMessage =
        errorResponse?.error ||
        errorResponse?.message ||
        error?.message ||
        "Failed to update user";

      // If it's a 404, provide more specific error message
      if (statusCode === 404) {
        toast.error(
          `Workspace user not found (404). The user may not be associated with this workspace. Please refresh the page and try again.`
        );
      } else {
        toast.error(updateErrorMessage);
      }

      // Still refetch in case the update actually succeeded despite the error response
      try {
        await refetchUsers();
      } catch (refetchError) {
        // Ignore refetch errors
      }
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
      {/* Workspace Info */}
      {workspaceId && (
        <div className="text-sm text-muted-foreground">
          Showing users for:{" "}
          <span className="font-medium text-foreground">{workspaceName}</span>
        </div>
      )}

      {/* Back Button */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const agencyIdParam = searchParams.get("agencyId");
            if (agencyIdParam) {
              router.push(`/superadmin/agencies/workspaces?agencyId=${agencyIdParam}`);
            } else {
              router.push("/superadmin/agencies/workspaces");
            }
          }}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Workspaces</span>
        </Button>
      </div>

      {/* Search Bar and Create Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
      </div>

      {/* Table View */}
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("fullName")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Name
                  {getSortIcon("fullName")}
                </button>
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort("email")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Email
                  {getSortIcon("email")}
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
                  onClick={() => handleSort("role")}
                  className="flex items-center hover:text-foreground transition-colors"
                >
                  Role
                  {getSortIcon("role")}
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
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {usersLoading ? (
              <tr>
                <td colSpan={6} className="p-8">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">
                      Loading users...
                    </span>
                  </div>
                </td>
              </tr>
            ) : sortedUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  {searchQuery
                    ? `No users found matching "${searchQuery}"`
                    : "No users found"}
                </td>
              </tr>
            ) : (
              paginatedUsers.map((user) => (
                <tr
                  key={user._id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[11px] sm:text-xs md:text-sm font-medium">
                    {user.fullName}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {user.email}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {user.createdAt ? formatDate(user.createdAt) : "N/A"}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Badge
                      variant="secondary"
                      className="text-[10px] sm:text-xs"
                    >
                      {typeof user.userRoleId === "string"
                        ? user.userRoleId
                        : typeof user.userRoleId === "object" &&
                          user.userRoleId !== null
                        ? (user.userRoleId as any)?.role ||
                          (user.userRoleId as any)?._id ||
                          "N/A"
                        : "N/A"}
                    </Badge>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Badge
                      variant={user.isActive ? "default" : "outline"}
                      className="text-[10px] sm:text-xs"
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(user)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdate(user)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Pencil className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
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
      {sortedUsers.length > 0 && (
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, sortedUsers.length)}{" "}
            of {sortedUsers.length} users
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
                  // Show first page, last page, current page, and pages around current
                  return (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  );
                })
                .map((page, index, array) => {
                  // Add ellipsis if there's a gap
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
              User Details
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              View detailed information about the user
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    User ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedUser._id}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Workspace ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedUser.workspaceId}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Name
                </p>
                <p className="text-sm sm:text-base font-medium">
                  {selectedUser.fullName}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Email
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {selectedUser.email}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    First Name
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    {selectedUser.firstName}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Last Name
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    {selectedUser.lastName}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Agency ID
                </p>
                <p className="text-xs sm:text-sm font-medium break-all">
                  {selectedUser.agencyId || "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Created At
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {selectedUser.createdAt
                    ? formatDate(selectedUser.createdAt)
                    : "N/A"}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                    Role
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {typeof selectedUser.userRoleId === "string"
                      ? selectedUser.userRoleId
                      : typeof selectedUser.userRoleId === "object" &&
                        selectedUser.userRoleId !== null
                      ? (selectedUser.userRoleId as any)?.role ||
                        (selectedUser.userRoleId as any)?._id ||
                        "N/A"
                      : "N/A"}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                    Status
                  </p>
                  <Badge
                    variant={selectedUser.isActive ? "default" : "outline"}
                    className="text-xs"
                  >
                    {selectedUser.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Update User Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Update User
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update user information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4 overflow-y-auto flex-1 min-h-0">
            <div className="grid gap-2">
              <Label htmlFor="update-firstName" className="text-xs sm:text-sm">
                First Name
              </Label>
              <Input
                id="update-firstName"
                placeholder="Enter first name"
                value={updateFormData.firstName}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    firstName: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-lastName" className="text-xs sm:text-sm">
                Last Name
              </Label>
              <Input
                id="update-lastName"
                placeholder="Enter last name"
                value={updateFormData.lastName}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    lastName: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-email" className="text-xs sm:text-sm">
                Email *
              </Label>
              <Input
                id="update-email"
                type="email"
                placeholder="Enter email address"
                value={updateFormData.email}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    email: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-password" className="text-xs sm:text-sm">
                Password (leave empty to keep current)
              </Label>
              <Input
                id="update-password"
                type="password"
                placeholder="Enter new password (optional)"
                value={updateFormData.password}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    password: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-address" className="text-xs sm:text-sm">
                Address
              </Label>
              <Input
                id="update-address"
                placeholder="Enter address"
                value={updateFormData.address}
                onChange={(e) =>
                  setUpdateFormData({
                    ...updateFormData,
                    address: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="update-city" className="text-xs sm:text-sm">
                  City
                </Label>
                <Input
                  id="update-city"
                  placeholder="Enter city"
                  value={updateFormData.city}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      city: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-state" className="text-xs sm:text-sm">
                  State
                </Label>
                <Input
                  id="update-state"
                  placeholder="Enter state"
                  value={updateFormData.state}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      state: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="update-zipCode" className="text-xs sm:text-sm">
                  Zip Code
                </Label>
                <Input
                  id="update-zipCode"
                  placeholder="Enter zip code"
                  value={updateFormData.zipCode}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      zipCode: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="update-country" className="text-xs sm:text-sm">
                  Country
                </Label>
                <Input
                  id="update-country"
                  placeholder="Enter country"
                  value={updateFormData.country}
                  onChange={(e) =>
                    setUpdateFormData({
                      ...updateFormData,
                      country: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter className="mt-auto pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setIsUpdateModalOpen(false);
                setSelectedUser(null);
                setUpdateFormData({
                  firstName: "",
                  lastName: "",
                  email: "",
                  password: "",
                  address: "",
                  city: "",
                  state: "",
                  zipCode: "",
                  country: "",
                });
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={
                !updateFormData.firstName ||
                !updateFormData.lastName ||
                !updateFormData.email ||
                updateUserMutation.isPending
              }
            >
              {updateUserMutation.isPending ? (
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
    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
          <div className="text-sm text-muted-foreground">Loading...</div>
        </div>
      }
    >
      <UsersPageContent />
    </Suspense>
  );
}
