"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { X, ChevronDown, Loader2, Calendar } from "lucide-react";
import { toast } from "sonner";
import {
  useMembers,
  useCreateMember,
  useUpdateMember,
  useDeleteMember,
} from "@/services/members.service";
import { useUserAuthStore } from "@/store/use-auth-user-store";

const roles = ["admin", "manager", "client", "member"] as const;
type Role = (typeof roles)[number];

// Helper function to format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const Team = () => {
  const { user } = useUserAuthStore();
  const { data: members, isLoading, error } = useMembers();
  const createMember = useCreateMember();
  const updateMember = useUpdateMember();
  const deleteMember = useDeleteMember();

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<Role>("member");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleInvite = async () => {
    if (!inviteEmail || !user?.workspaceId) return;

    try {
      await createMember.mutateAsync({
        name: inviteEmail.split("@")[0],
        email: inviteEmail,
        role: inviteRole,
      });
      setInviteEmail("");
      setInviteRole("member");
      setIsDialogOpen(false);
    } catch {
      toast.error("Couldn't invite that member. Please try again.");
    }
  };

  const handleRoleChange = async (memberId: string, newRole: Role) => {
    try {
      await updateMember.mutateAsync({
        id: memberId,
        data: { role: newRole },
      });
    } catch {
      toast.error("Couldn't update role. Please try again.");
    }
  };

  const handleRemove = async (memberId: string) => {
    try {
      await deleteMember.mutateAsync(memberId);
    } catch {
      toast.error("Couldn't remove member. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-red-500">
          Error loading members: {(error as Error).message}
        </div>
      </div>
    );
  }

  const membersList = Array.isArray(members) ? members : [];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">
          Workspace members ({membersList.length + 1})
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="default">Invite</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Email address</Label>
                <Input
                  placeholder="name@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Member role</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                    >
                      {inviteRole} <ChevronDown className="w-4 h-4 ml-2" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-2">
                    {roles.map((role) => (
                      <Button
                        key={role}
                        variant={inviteRole === role ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setInviteRole(role)}
                      >
                        {role}
                      </Button>
                    ))}
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleInvite}
                  disabled={createMember.isPending}
                >
                  {createMember.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Invite"
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <ScrollArea className="rounded-md border border-border max-h-[70vh]">
        <div className="divide-y">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex flex-col">
              <span className="font-medium">
                {user?.firstName || "FullName"} {user?.lastName || "LastName"}
                <span className="bg-muted text-xs px-2 py-0.5 rounded ml-2">
                  YOU
                </span>
              </span>
              <span className="text-sm text-muted-foreground">
                {user?.email}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              Workspace owner
            </span>
          </div>

          {membersList.map((member) => (
            <div
              key={member._id}
              className="flex items-center justify-between px-4 py-3 group hover:bg-muted/30 transition"
            >
              <div className="flex flex-col flex-1">
                <span className="font-medium">{member.name}</span>
                <span className="text-sm text-muted-foreground">
                  {member.email}
                </span>
                <span className="text-xs text-muted-foreground flex items-center mt-1">
                  <Calendar className="w-3 h-3 mr-1" />
                  Joined on {formatDate(member.createdAt)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-[120px] justify-between"
                    >
                      {member.role} <ChevronDown className="w-4 h-4 ml-2" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[120px] p-1">
                    {roles.map((role) => (
                      <Button
                        key={role}
                        variant={member.role === role ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => handleRoleChange(member._id, role)}
                      >
                        {role}
                      </Button>
                    ))}
                  </PopoverContent>
                </Popover>

                <button
                  onClick={() => handleRemove(member._id)}
                  disabled={deleteMember.isPending}
                >
                  {deleteMember.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <X className="w-4 h-4 text-muted-foreground hover:text-destructive transition" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default Team;
