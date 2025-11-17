"use client";

import React, { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  // DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChevronUp, User, Users, Send, X } from "lucide-react";
import type { ApprovalOption, ApprovalType, DrawerField } from "../types";

const CreatePostFooter = () => {
  const [drawerOpen, setDrawerOpen] = useState<ApprovalType | null>(null);

  const approvalOptions: ApprovalOption[] = [
    {
      id: "client-approval",
      label: "Client approval",
      icon: User,
      sheetKey: "client",
      description: "Request client review and approval",
    },
    {
      id: "internal-approval",
      label: "Internal approval",
      icon: Users,
      sheetKey: "internal",
      description: "Request internal team approval",
    },
    {
      id: "share-public-link",
      label: "Share public link",
      icon: Send,
      description: "Generate shareable public link",
      disabled: true,
    },
  ];
  const drawerFields: Record<ApprovalType, DrawerField> = {
    client: {
      title: "Client approval request",
      subject: "Post for your approval",
      message: `Dear client,

I've sent you a post for your approval.
Could you please approve or deny the changes?

Best regards.`,
    },
    internal: {
      title: "Internal approval request",
      subject: "Post for internal approval",
      message: `Hey,

I've sent you a post for internal review.
Can you approve?

Thanks.`,
    },
  };

  const openDrawer = (type: ApprovalType) => {
    setDrawerOpen(type);
  };

  const closeDrawer = () => {
    setDrawerOpen(null);
  };

  const handleSaveAndConfirm = () => {
    console.log("Save and confirm clicked");
  };

  const handleSendRequest = () => {
    console.log("Send request clicked");
    closeDrawer();
  };

  const renderDrawerContent = () => {
    if (!drawerOpen) return null;

    const { title, subject, message } = drawerFields[drawerOpen];

    return (
      <Drawer open={!!drawerOpen} onOpenChange={closeDrawer}>
        <DrawerContent className="mx-auto w-full max-w-sm bg-card border border-border rounded-lg">
          {/* Close button */}
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={closeDrawer}
              className="h-6 w-6 rounded-sm opacity-70 hover:opacity-100 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <DrawerHeader className="text-center pt-6 pb-6 px-6">
            <DrawerTitle className="text-lg font-semibold text-foreground mb-2">
              {title}
            </DrawerTitle>
            <DrawerDescription className="text-sm text-muted-foreground">
              Fill out the following fields before sending the approval request.
            </DrawerDescription>
          </DrawerHeader>

          <div className="space-y-4 px-6 flex-1 overflow-y-auto">
            {/* Recipients */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground">
                  Recipients
                </label>
                <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Invite
                </button>
              </div>
              <Input
                placeholder="Select recipients (0)"
                className=" border-border text-foreground placeholder:text-muted-foreground h-10"
              />
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground">
                  Subject
                </label>
                <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Customise
                </button>
              </div>
              <Input
                defaultValue={subject}
                className=" border-border text-foreground h-10"
              />
            </div>

            {/* Text */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground">
                  Text
                </label>
                <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Customise
                </button>
              </div>
              <Textarea
                rows={6}
                defaultValue={message}
                className=" border-border text-foreground resize-none"
              />
            </div>
          </div>

          <DrawerFooter className="p-6 pt-8">
            <div className="flex justify-end">
              <Button
                onClick={handleSendRequest}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-sm font-medium px-6"
              >
                Send for approval →
              </Button>
            </div>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  };

  return (
    <>
      <div className="flex items-center justify-end px-6 py-4 border-t bg-card">
        <div className="flex items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground px-3 py-2 h-auto"
              >
                <User className="h-4 w-4" />
                <span>Ask for approval</span>
                <ChevronUp className="h-4 w-4" />
              </Button>
            </PopoverTrigger>

            <PopoverContent
              className="w-44 p-1 bg-popover border"
              align="end"
              side="top"
              sideOffset={8}
            >
              <div className="space-y-1">
                {approvalOptions.map((option) => {
                  const IconComponent = option.icon;

                  return (
                    <Button
                      key={option.id}
                      variant="ghost"
                      disabled={option.disabled}
                      className={`w-full justify-start gap-3 px-3 py-3 h-auto text-left ${
                        option.disabled
                          ? "text-muted-foreground cursor-not-allowed opacity-50"
                          : "text-popover-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                      onClick={() => {
                        if (!option.disabled && option.sheetKey) {
                          openDrawer(option.sheetKey);
                        }
                      }}
                    >
                      <IconComponent className="h-4 w-4 flex-shrink-0" />
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium">
                          {option.label}
                        </span>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>

          <Button
            onClick={handleSaveAndConfirm}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 text-sm font-medium"
          >
            Save & confirm
          </Button>
        </div>
      </div>

      {renderDrawerContent()}
    </>
  );
};

export default CreatePostFooter;
