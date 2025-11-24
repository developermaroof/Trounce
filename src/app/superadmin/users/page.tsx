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

// Dummy SuperAdmin User type
interface SuperAdminUser {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  lastLogin?: string;
  isActive: boolean;
  role: string;
}

// Dummy data for SuperAdmin users
const dummyUsers: SuperAdminUser[] = [
  {
    _id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    createdAt: "2025-01-15T10:30:00.000Z",
    lastLogin: "2025-01-20T14:45:00.000Z",
    isActive: true,
    role: "SuperAdmin",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    createdAt: "2025-01-10T09:15:00.000Z",
    lastLogin: "2025-01-19T16:20:00.000Z",
    isActive: true,
    role: "SuperAdmin",
  },
  {
    _id: "3",
    name: "Admin User",
    email: "admin@example.com",
    createdAt: "2025-01-05T08:00:00.000Z",
    lastLogin: "2025-01-18T11:30:00.000Z",
    isActive: false,
    role: "SuperAdmin",
  },
  {
    _id: "4",
    name: "Super Admin",
    email: "superadmin@example.com",
    createdAt: "2024-12-20T12:00:00.000Z",
    lastLogin: "2025-01-20T10:00:00.000Z",
    isActive: true,
    role: "SuperAdmin",
  },
];

export default function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<SuperAdminUser | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<SuperAdminUser[]>(dummyUsers);
  const [isLoading] = useState(false);
  const [createFormData, setCreateFormData] = useState({
    name: "",
    email: "",
  });
  const [updateFormData, setUpdateFormData] = useState({
    name: "",
    email: "",
  });

  // Filter users based on search query
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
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

  const handleViewDetails = (user: SuperAdminUser) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    setCreateFormData({ name: "", email: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = () => {
    if (!createFormData.name || !createFormData.email) return;

    const newUser: SuperAdminUser = {
      _id: Date.now().toString(),
      name: createFormData.name,
      email: createFormData.email,
      createdAt: new Date().toISOString(),
      isActive: true,
      role: "SuperAdmin",
    };

    setUsers([...users, newUser]);
    setIsCreateModalOpen(false);
    setCreateFormData({ name: "", email: "" });
  };

  const handleUpdate = (user: SuperAdminUser) => {
    setSelectedUser(user);
    setUpdateFormData({ name: user.name, email: user.email });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = () => {
    if (!selectedUser || !updateFormData.name || !updateFormData.email) return;

    setUsers(
      users.map((user) =>
        user._id === selectedUser._id
          ? { ...user, name: updateFormData.name, email: updateFormData.email }
          : user
      )
    );
    setIsUpdateModalOpen(false);
    setSelectedUser(null);
    setUpdateFormData({ name: "", email: "" });
  };

  const handleDelete = (user: SuperAdminUser) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedUser) return;

    setUsers(users.filter((user) => user._id !== selectedUser._id));
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
  };

  const handleToggleStatus = (user: SuperAdminUser) => {
    setUsers(
      users.map((u) =>
        u._id === user._id ? { ...u, isActive: !u.isActive } : u
      )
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
                Last Login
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
                <td colSpan={6} className="p-4">
                  <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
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
                    {user.name}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {user.email}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {user.lastLogin ? formatDate(user.lastLogin) : "Never"}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(user)}
                      className="h-auto p-0"
                    >
                      <Badge
                        variant={user.isActive ? "default" : "outline"}
                        className="text-[10px] sm:text-xs cursor-pointer"
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </Button>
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
            <DialogTitle className="text-lg sm:text-xl">User Details</DialogTitle>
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
                    Role
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    {selectedUser.role}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Name
                </p>
                <p className="text-sm sm:text-base font-medium">
                  {selectedUser.name}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Email
                </p>
                <p className="text-xs sm:text-sm font-medium break-all">
                  {selectedUser.email}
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
              {selectedUser.lastLogin && (
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Last Login
                  </p>
                  <p className="text-xs sm:text-sm font-medium">
                    {formatDate(selectedUser.lastLogin)}
                  </p>
                </div>
              )}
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
          )}
        </DialogContent>
      </Dialog>

      {/* Create User Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Create User</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new SuperAdmin user to the system
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="create-name">Name</Label>
              <Input
                id="create-name"
                placeholder="Enter user name"
                value={createFormData.name}
                onChange={(e) =>
                  setCreateFormData({ ...createFormData, name: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="create-email">Email</Label>
              <Input
                id="create-email"
                type="email"
                placeholder="Enter user email"
                value={createFormData.email}
                onChange={(e) =>
                  setCreateFormData({ ...createFormData, email: e.target.value })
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
              disabled={!createFormData.name || !createFormData.email}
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
            <DialogTitle className="text-lg sm:text-xl">Update User</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update user information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="update-name">Name</Label>
              <Input
                id="update-name"
                placeholder="Enter user name"
                value={updateFormData.name}
                onChange={(e) =>
                  setUpdateFormData({ ...updateFormData, name: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="update-email">Email</Label>
              <Input
                id="update-email"
                type="email"
                placeholder="Enter user email"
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
              onClick={() => setIsUpdateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={!updateFormData.name || !updateFormData.email}
            >
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete User Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Delete User</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Are you sure you want to delete this user? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="py-4">
              <p className="text-sm font-medium">
                User: {selectedUser.name} ({selectedUser.email})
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
