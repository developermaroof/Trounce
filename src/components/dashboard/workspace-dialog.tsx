"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useWorkspaceStore } from "@/store/use-workspace-store";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import {
  useCreateWorkspace,
  useUpdateWorkspace,
  useWorkspace,
} from "@/services/workspace.service";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

interface WorkspaceDialogProps {
  workspaceId?: string | null;
}

export function WorkspaceDialog({ workspaceId }: WorkspaceDialogProps) {
  const { isWorkspaceDialogOpen, setWorkspaceDialogOpen } = useWorkspaceStore();
  const user = useUserAuthStore((state) => state.user);
  const token = user?.token || "";
  const agencyId = user?.agencyId || "";

  const [workspaceName, setWorkspaceName] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");

  const createWorkspace = useCreateWorkspace();
  const updateWorkspace = useUpdateWorkspace();

  // Fetch workspace data if editing
  const { data: workspaceData, isLoading: isLoadingWorkspace } = useWorkspace(
    workspaceId || "",
    token
  );

  // Populate form when editing
  React.useEffect(() => {
    if (workspaceData?.data) {
      setWorkspaceName(workspaceData.data.name);
    } else {
      setWorkspaceName("");
    }
  }, [workspaceData]);

  // Clear messages when dialog opens
  React.useEffect(() => {
    if (isWorkspaceDialogOpen) {
      setSuccessMessage("");
      setErrorMessage("");
    }
  }, [isWorkspaceDialogOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!workspaceName.trim()) {
      setErrorMessage("Workspace name is required");
      return;
    }

    try {
      if (workspaceId) {
        // Update existing workspace
        await updateWorkspace.mutateAsync({
          id: workspaceId,
          data: { name: workspaceName },
          token,
        });
        setSuccessMessage("Workspace updated successfully!");
      } else {
        // Create new workspace
        await createWorkspace.mutateAsync({
          data: {
            name: workspaceName,
            agencyId,
          },
          token,
        });
        setSuccessMessage("Workspace created successfully!");
      }

      // Close dialog after a brief delay
      setTimeout(() => {
        setWorkspaceDialogOpen(false);
        setWorkspaceName("");
        setSuccessMessage("");
      }, 1500);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message ||
          `Failed to ${
            workspaceId ? "update" : "create"
          } workspace. Please try again.`
      );
    }
  };

  const handleClose = () => {
    setWorkspaceDialogOpen(false);
    setWorkspaceName("");
    setSuccessMessage("");
    setErrorMessage("");
  };

  const isLoading = createWorkspace.isPending || updateWorkspace.isPending;

  return (
    <Dialog open={isWorkspaceDialogOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {workspaceId ? "Edit Workspace" : "Add Workspace"}
          </DialogTitle>
          <DialogDescription>
            {workspaceId
              ? "Update your workspace details here."
              : "Create a new workspace for your agency. You can add team members later."}
          </DialogDescription>
        </DialogHeader>

        {isLoadingWorkspace && workspaceId ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              {/* Success Message */}
              {successMessage && (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    {successMessage}
                  </AlertDescription>
                </Alert>
              )}

              {/* Error Message */}
              {errorMessage && (
                <Alert className="border-red-200 bg-red-50">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    {errorMessage}
                  </AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2">
                <Label htmlFor="workspace-name">Workspace Name</Label>
                <Input
                  id="workspace-name"
                  placeholder="e.g., Marketing Team"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {workspaceId ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>{workspaceId ? "Update" : "Create"} Workspace</>
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
