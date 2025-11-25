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

// Dummy data for workspaces (to get workspace name)
const dummyWorkspaces = [
  {
    _id: "691e09ab8afe7566e3da15e1",
    name: "Marketing Workspace",
  },
  {
    _id: "691e09ab8afe7566e3da15e2",
    name: "Sales Team Workspace",
  },
  {
    _id: "691e09ab8afe7566e3da15e3",
    name: "Content Creation Hub",
  },
  {
    _id: "691e09ab8afe7566e3da15e4",
    name: "Social Media Management",
  },
  {
    _id: "691e09ab8afe7566e3da15e5",
    name: "Client Services Workspace",
  },
  {
    _id: "691e09ab8afe7566e3da15e6",
    name: "Design Studio",
  },
  {
    _id: "691e09ab8afe7566e3da15e7",
    name: "Analytics Dashboard",
  },
];

// Dummy data for users
const dummyUsers = [
  {
    _id: "799a5aad2e4a638462b8e980",
    createdAt: "2025-11-21T09:15:30.123Z",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    fullName: "John Doe",
    workspaceId: "691e09ab8afe7566e3da15e1",
    agencyId: "691e09ab8afe7566e3da15db",
    userRole: "Admin",
    isActive: true,
  },
  {
    _id: "799a5aad2e4a638462b8e981",
    createdAt: "2025-11-20T14:22:45.456Z",
    email: "jane.smith@example.com",
    firstName: "Jane",
    lastName: "Smith",
    fullName: "Jane Smith",
    workspaceId: "691e09ab8afe7566e3da15e1",
    agencyId: "691e09ab8afe7566e3da15db",
    userRole: "Member",
    isActive: true,
  },
  {
    _id: "799a5aad2e4a638462b8e982",
    createdAt: "2025-11-19T11:30:20.789Z",
    email: "bob.wilson@example.com",
    firstName: "Bob",
    lastName: "Wilson",
    fullName: "Bob Wilson",
    workspaceId: "691e09ab8afe7566e3da15e2",
    agencyId: "691e09ab8afe7566e3da15db",
    userRole: "Member",
    isActive: false,
  },
  {
    _id: "799a5aad2e4a638462b8e983",
    createdAt: "2025-11-18T16:45:10.321Z",
    email: "alice.brown@example.com",
    firstName: "Alice",
    lastName: "Brown",
    fullName: "Alice Brown",
    workspaceId: "691e09ab8afe7566e3da15e2",
    agencyId: "691e09ab8afe7566e3da15db",
    userRole: "Admin",
    isActive: true,
  },
  {
    _id: "799a5aad2e4a638462b8e984",
    createdAt: "2025-11-17T10:20:55.654Z",
    email: "charlie.davis@example.com",
    firstName: "Charlie",
    lastName: "Davis",
    fullName: "Charlie Davis",
    workspaceId: "691e09ab8afe7566e3da15e3",
    agencyId: "691e09ab8afe7566e3da15dc",
    userRole: "Member",
    isActive: true,
  },
  {
    _id: "799a5aad2e4a638462b8e985",
    createdAt: "2025-11-16T13:35:40.987Z",
    email: "diana.miller@example.com",
    firstName: "Diana",
    lastName: "Miller",
    fullName: "Diana Miller",
    workspaceId: "691e09ab8afe7566e3da15e4",
    agencyId: "691e09ab8afe7566e3da15dc",
    userRole: "Member",
    isActive: true,
  },
];

interface User {
  _id: string;
  createdAt: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  workspaceId: string;
  agencyId: string;
  userRole: string;
  isActive: boolean;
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
  });
  const [updateFormData, setUpdateFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  // Get workspace name from workspace ID
  const workspace = dummyWorkspaces.find((w) => w._id === workspaceId);
  const workspaceName = workspace?.name || "All Workspaces";

  // Filter users based on workspace ID and search query
  const filteredUsers = dummyUsers.filter((user) => {
    const matchesWorkspace = workspaceId
      ? user.workspaceId === workspaceId
      : true;
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesWorkspace && matchesSearch;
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
    setCreateFormData({ firstName: "", lastName: "", email: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (!createFormData.firstName || !createFormData.lastName || !createFormData.email) return;

    // TODO: Implement API call to create user
    console.log("Creating user:", {
      ...createFormData,
      workspaceId: workspaceId || "",
    });

    setIsCreateModalOpen(false);
    setCreateFormData({ firstName: "", lastName: "", email: "" });
  };

  const handleUpdate = (user: User) => {
    setSelectedUser(user);
    setUpdateFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = async () => {
    if (!selectedUser || !updateFormData.firstName || !updateFormData.lastName || !updateFormData.email) return;

    // TODO: Implement API call to update user
    console.log("Updating user:", {
      id: selectedUser._id,
      ...updateFormData,
    });

    setIsUpdateModalOpen(false);
    setSelectedUser(null);
    setUpdateFormData({ firstName: "", lastName: "", email: "" });
  };

  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;

    // TODO: Implement API call to delete user
    console.log("Deleting user:", selectedUser._id);

    setIsDeleteModalOpen(false);
    setSelectedUser(null);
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
            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  No users found matching "{searchQuery}"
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
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Badge
                      variant="secondary"
                      className="text-[10px] sm:text-xs"
                    >
                      {user.userRole}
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
                  {formatDate(selectedUser.createdAt)}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                    Role
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {selectedUser.userRole}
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
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Create User
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new user to the workspace
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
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
                Email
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
                !createFormData.firstName ||
                !createFormData.lastName ||
                !createFormData.email
              }
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update User Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Update User
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update user information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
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
                Email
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
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsUpdateModalOpen(false);
                setSelectedUser(null);
                setUpdateFormData({ firstName: "", lastName: "", email: "" });
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={
                !updateFormData.firstName ||
                !updateFormData.lastName ||
                !updateFormData.email
              }
            >
              Update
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
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Delete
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
