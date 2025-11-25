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
import { useRouter } from "next/navigation";

// Dummy data for agencies (to get agency name)
const dummyAgencies = [
  {
    _id: "691e09ab8afe7566e3da15db",
    name: "yoxio Agency",
  },
  {
    _id: "691e09ab8afe7566e3da15dc",
    name: "Tech Solutions Inc",
  },
  {
    _id: "691e09ab8afe7566e3da15dd",
    name: "Digital Marketing Pro",
  },
  {
    _id: "691e09ab8afe7566e3da15de",
    name: "Creative Agency Group",
  },
  {
    _id: "691e09ab8afe7566e3da15df",
    name: "Social Media Experts",
  },
];

// Dummy data for workspaces
const dummyWorkspaces = [
  {
    _id: "691e09ab8afe7566e3da15e1",
    createdAt: "2025-11-20T10:15:30.123Z",
    name: "Marketing Workspace",
    agencyId: "691e09ab8afe7566e3da15db",
    userId: "799a5aad2e4a638462b8e973",
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15e2",
    createdAt: "2025-11-18T14:22:45.456Z",
    name: "Sales Team Workspace",
    agencyId: "691e09ab8afe7566e3da15db",
    userId: "799a5aad2e4a638462b8e973",
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15e3",
    createdAt: "2025-11-15T09:30:20.789Z",
    name: "Content Creation Hub",
    agencyId: "691e09ab8afe7566e3da15dc",
    userId: "799a5aad2e4a638462b8e974",
    isActive: false,
  },
  {
    _id: "691e09ab8afe7566e3da15e4",
    createdAt: "2025-11-12T16:45:10.321Z",
    name: "Social Media Management",
    agencyId: "691e09ab8afe7566e3da15dc",
    userId: "799a5aad2e4a638462b8e974",
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15e5",
    createdAt: "2025-11-10T11:20:55.654Z",
    name: "Client Services Workspace",
    agencyId: "691e09ab8afe7566e3da15dd",
    userId: "799a5aad2e4a638462b8e975",
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15e6",
    createdAt: "2025-11-08T13:35:40.987Z",
    name: "Design Studio",
    agencyId: "691e09ab8afe7566e3da15de",
    userId: "799a5aad2e4a638462b8e976",
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15e7",
    createdAt: "2025-11-05T08:50:25.147Z",
    name: "Analytics Dashboard",
    agencyId: "691e09ab8afe7566e3da15df",
    userId: "799a5aad2e4a638462b8e977",
    isActive: false,
  },
];

interface Workspace {
  _id: string;
  createdAt: string;
  name: string;
  agencyId: string;
  userId: string;
  isActive: boolean;
}

function WorkspacesPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const agencyId = searchParams.get("agencyId");

  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(
    null
  );
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [createFormData, setCreateFormData] = useState({
    name: "",
  });
  const [updateFormData, setUpdateFormData] = useState({ name: "" });

  // Get agency name from agency ID
  const agency = dummyAgencies.find((a) => a._id === agencyId);
  const agencyName = agency?.name || "All Agencies";

  // Filter workspaces based on agency ID and search query
  const filteredWorkspaces = dummyWorkspaces.filter((workspace) => {
    const matchesAgency = agencyId ? workspace.agencyId === agencyId : true;
    const matchesSearch = workspace.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesAgency && matchesSearch;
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

  const handleViewDetails = (workspace: Workspace) => {
    setSelectedWorkspace(workspace);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    setCreateFormData({ name: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (!createFormData.name) return;

    // TODO: Implement API call to create workspace
    console.log("Creating workspace:", {
      name: createFormData.name,
      agencyId: agencyId || "",
    });

    setIsCreateModalOpen(false);
    setCreateFormData({ name: "" });
  };

  const handleUpdate = (workspace: Workspace) => {
    setSelectedWorkspace(workspace);
    setUpdateFormData({ name: workspace.name });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = async () => {
    if (!selectedWorkspace || !updateFormData.name) return;

    // TODO: Implement API call to update workspace
    console.log("Updating workspace:", {
      id: selectedWorkspace._id,
      name: updateFormData.name,
    });

    setIsUpdateModalOpen(false);
    setSelectedWorkspace(null);
    setUpdateFormData({ name: "" });
  };

  const handleDelete = (workspace: Workspace) => {
    setSelectedWorkspace(workspace);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedWorkspace) return;

    // TODO: Implement API call to delete workspace
    console.log("Deleting workspace:", selectedWorkspace._id);

    setIsDeleteModalOpen(false);
    setSelectedWorkspace(null);
  };

  return (
    <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
      {/* Agency Info */}
      {agencyId && (
        <div className="text-sm text-muted-foreground">
          Showing workspaces for:{" "}
          <span className="font-medium text-foreground">{agencyName}</span>
        </div>
      )}

      {/* Search Bar and Create Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search workspaces by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Create Workspace</span>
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
                Created At
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Agency ID
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Status
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Users
              </th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right align-middle text-[10px] sm:text-xs md:text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredWorkspaces.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  No workspaces found matching "{searchQuery}"
                </td>
              </tr>
            ) : (
              filteredWorkspaces.map((workspace) => (
                <tr
                  key={workspace._id}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[11px] sm:text-xs md:text-sm font-medium">
                    {workspace.name}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {formatDate(workspace.createdAt)}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-[10px] sm:text-xs text-muted-foreground">
                    {workspace.agencyId}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Badge
                      variant={workspace.isActive ? "default" : "outline"}
                      className="text-[10px] sm:text-xs"
                    >
                      {workspace.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        router.push(
                          `/superadmin/agencies/workspaces/users?workspaceId=${workspace._id}`
                        )
                      }
                      className="text-[10px] sm:text-xs h-7 sm:h-8"
                    >
                      All Users
                    </Button>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(workspace)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdate(workspace)}
                        className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 p-0"
                      >
                        <Pencil className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(workspace)}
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
              Workspace Details
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              View detailed information about the workspace
            </DialogDescription>
          </DialogHeader>
          {selectedWorkspace && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Workspace ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedWorkspace._id}
                  </p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                    Agency ID
                  </p>
                  <p className="text-xs sm:text-sm font-medium break-all">
                    {selectedWorkspace.agencyId}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Name
                </p>
                <p className="text-sm sm:text-base font-medium">
                  {selectedWorkspace.name}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  User ID
                </p>
                <p className="text-xs sm:text-sm font-medium break-all">
                  {selectedWorkspace.userId}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                  Created At
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {formatDate(selectedWorkspace.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">
                  Status
                </p>
                <Badge
                  variant={selectedWorkspace.isActive ? "default" : "outline"}
                  className="text-xs"
                >
                  {selectedWorkspace.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Workspace Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Create Workspace
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Add a new workspace to the agency
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-xs sm:text-sm">
                Workspace Name
              </Label>
              <Input
                id="name"
                placeholder="Enter workspace name"
                value={createFormData.name}
                onChange={(e) =>
                  setCreateFormData({ ...createFormData, name: e.target.value })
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
              disabled={!createFormData.name}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Workspace Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Update Workspace
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Update workspace information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="update-name" className="text-xs sm:text-sm">
                Workspace Name
              </Label>
              <Input
                id="update-name"
                placeholder="Enter workspace name"
                value={updateFormData.name}
                onChange={(e) =>
                  setUpdateFormData({ ...updateFormData, name: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsUpdateModalOpen(false);
                setSelectedWorkspace(null);
                setUpdateFormData({ name: "" });
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmit}
              disabled={!updateFormData.name}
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
              Delete Workspace
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Are you sure you want to delete "{selectedWorkspace?.name}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setSelectedWorkspace(null);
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

export default function WorkspacesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
          <div className="text-sm text-muted-foreground">Loading...</div>
        </div>
      }
    >
      <WorkspacesPageContent />
    </Suspense>
  );
}
