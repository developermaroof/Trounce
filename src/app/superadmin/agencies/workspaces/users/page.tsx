"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
import {
  useWorkspaceAllUsers,
  useCreateWorkspaceUser,
  useUpdateWorkspaceUserData,
  useUpdateUserStatus,
  useDeleteWorkspaceUser,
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
  const searchParams = useSearchParams();
  const workspaceId = searchParams.get("workspaceId");

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [createFormData, setCreateFormData] = useState({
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
  const { data: workspaces = [] } = useAllWorkspacesByAgencyId(null);
  const createUserMutation = useCreateWorkspaceUser();
  const updateUserMutation = useUpdateWorkspaceUserData();
  const updateUserStatusMutation = useUpdateUserStatus();
  const deleteUserMutation = useDeleteWorkspaceUser();

  // Ensure users is always an array
  const users = Array.isArray(usersData) ? usersData : [];

  // Get workspace name from workspace ID
  const workspace = workspaces.find((w) => w._id === workspaceId);
  const workspaceName = workspace?.name || "All Workspaces";

  // Map users to include fullName for display
  const mappedUsers: User[] = users.map((user) => ({
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
    workspaceId: workspaceId || undefined,
  }));

  // Filter users based on search query
  const filteredUsers = mappedUsers.filter((user) => {
    const matchesSearch =
      user.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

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

  const handleCreate = () => {
    setCreateFormData({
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
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (
      !createFormData.firstName ||
      !createFormData.lastName ||
      !createFormData.email ||
      !createFormData.password ||
      !workspaceId
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await createUserMutation.mutateAsync({
        workspaceId: workspaceId,
        firstName: createFormData.firstName,
        lastName: createFormData.lastName,
        email: createFormData.email,
        password: createFormData.password,
        address: createFormData.address || "N/A",
        city: createFormData.city || "N/A",
        state: createFormData.state || "N/A",
        zipCode: createFormData.zipCode || "00000",
        country: createFormData.country || "N/A",
        roleId: DEFAULT_ROLE_ID,
        isPrimary: false,
      });
      toast.success("User created successfully");
      setIsCreateModalOpen(false);
      setCreateFormData({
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
      refetchUsers();
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === "object" && error !== null && "response" in error
          ? (error as { response?: { data?: { message?: string } } })?.response
              ?.data?.message
          : "Failed to create user";
      toast.error(errorMessage || "Failed to create user");
    }
  };

  const handleUpdate = (user: User) => {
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
      !updateFormData.email ||
      !workspaceId
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await updateUserMutation.mutateAsync({
        workspaceId: workspaceId,
        data: {
          userId: selectedUser._id,
          firstName: updateFormData.firstName,
          lastName: updateFormData.lastName,
          email: updateFormData.email,
          password: updateFormData.password || "KeepCurrentPassword123!",
          address: updateFormData.address || "N/A",
          city: updateFormData.city || "N/A",
          state: updateFormData.state || "N/A",
          zipCode: updateFormData.zipCode || "00000",
          country: updateFormData.country || "N/A",
          roleId: selectedUser.userRoleId || DEFAULT_ROLE_ID,
          isPrimary: false,
        },
      });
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
      refetchUsers();
    } catch (error) {
      const errorResponse =
        error instanceof Error
          ? null
          : typeof error === "object" && error !== null && "response" in error
          ? (
              error as {
                response?: {
                  data?: { error?: string; message?: string };
                  status?: number;
                };
              }
            )?.response
          : null;

      const statusCode = errorResponse?.status;
      const errorMessage =
        errorResponse?.data?.error ||
        errorResponse?.data?.message ||
        "Failed to update user";

      if (statusCode === 404) {
        toast.error(`User not found in workspace. Error: ${errorMessage}`);
      } else {
        toast.error(errorMessage || "Failed to update user");
      }
    }
  };

  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;

    try {
      await deleteUserMutation.mutateAsync(selectedUser._id);
      toast.success("User deleted successfully");
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
      refetchUsers();
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === "object" && error !== null && "response" in error
          ? (error as { response?: { data?: { message?: string } } })?.response
              ?.data?.message
          : "Failed to delete user";
      toast.error(errorMessage || "Failed to delete user");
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

      {/* Search Bar and Create Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Create User</span>
        </Button>
      </div>

      {/* Table View */}
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Name
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Email
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Created At
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Role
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
            ) : filteredUsers.length === 0 ? (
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
              filteredUsers.map((user) => (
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
                      {user.userRoleId || "N/A"}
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
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(user)}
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
                  {selectedUser.agencyId}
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
                    {selectedUser.userRoleId || "N/A"}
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

      {/* Create User Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Create User
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new user to the workspace
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4 overflow-y-auto flex-1 min-h-0">
            <div className="grid gap-2">
              <Label htmlFor="firstName" className="text-xs sm:text-sm">
                First Name
              </Label>
              <Input
                id="firstName"
                placeholder="Enter first name"
                value={createFormData.firstName}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    firstName: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lastName" className="text-xs sm:text-sm">
                Last Name
              </Label>
              <Input
                id="lastName"
                placeholder="Enter last name"
                value={createFormData.lastName}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    lastName: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-xs sm:text-sm">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={createFormData.email}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    email: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password" className="text-xs sm:text-sm">
                Password *
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={createFormData.password}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    password: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address" className="text-xs sm:text-sm">
                Address
              </Label>
              <Input
                id="address"
                placeholder="Enter address"
                value={createFormData.address}
                onChange={(e) =>
                  setCreateFormData({
                    ...createFormData,
                    address: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="city" className="text-xs sm:text-sm">
                  City
                </Label>
                <Input
                  id="city"
                  placeholder="Enter city"
                  value={createFormData.city}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      city: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="state" className="text-xs sm:text-sm">
                  State
                </Label>
                <Input
                  id="state"
                  placeholder="Enter state"
                  value={createFormData.state}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      state: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="zipCode" className="text-xs sm:text-sm">
                  Zip Code
                </Label>
                <Input
                  id="zipCode"
                  placeholder="Enter zip code"
                  value={createFormData.zipCode}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
                      zipCode: e.target.value,
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="country" className="text-xs sm:text-sm">
                  Country
                </Label>
                <Input
                  id="country"
                  placeholder="Enter country"
                  value={createFormData.country}
                  onChange={(e) =>
                    setCreateFormData({
                      ...createFormData,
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
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateSubmit}
              disabled={
                !createFormData.firstName ||
                !createFormData.lastName ||
                !createFormData.email ||
                !createFormData.password ||
                createUserMutation.isPending
              }
            >
              {createUserMutation.isPending ? (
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

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Delete User
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Are you sure you want to delete "{selectedUser?.fullName}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setSelectedUser(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleteUserMutation.isPending}
            >
              {deleteUserMutation.isPending ? (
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
