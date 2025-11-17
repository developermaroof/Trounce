import React, { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Link,
  Copy,
  Download,
  Trash2,
  Bookmark,
  User,
  Users,
  Clock,
  Check,
  AlertTriangle,
  LucideProps,
} from "lucide-react";
import type { PostStatus } from "../types";

const CreatePostHeader = () => {
  const [selectedStatus, setSelectedStatus] = useState("Draft");

  const statusOptions: PostStatus[] = [
    {
      id: "draft",
      label: "Draft",
      icon: Bookmark,
      description: "Work in progress",
    },
    {
      id: "pending-client",
      label: "Pending client approval",
      icon: User,
      description: "Waiting for client review",
    },
    {
      id: "pending-internal",
      label: "Pending internal approval",
      icon: Users,
      description: "Internal team review",
    },
    {
      id: "scheduled",
      label: "Scheduled",
      icon: Clock,
      description: "Ready to publish",
    },
    {
      id: "posted",
      label: "Posted",
      icon: Check,
      description: "Successfully published",
    },
    {
      id: "error",
      label: "Error",
      icon: AlertTriangle,
      description: "Publishing failed",
    },
  ];

  const currentStatus = statusOptions.find(
    (status) => status.label === selectedStatus
  );

  const handleStatusChange = (status: {
    id?: string;
    label: string;
    icon?: React.ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
    >;
    description?: string;
  }) => {
    setSelectedStatus(status.label);
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b bg-card">
      {/* Left side - Status with popover */}
      <div className="flex items-center">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground px-2 py-1 h-auto"
            >
              {currentStatus && <currentStatus.icon className="h-4 w-4" />}
              <span>{selectedStatus}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-1 bg-popover border" align="start">
            <div className="space-y-1">
              {statusOptions.map((status) => {
                const IconComponent = status.icon;
                const isSelected = selectedStatus === status.label;

                return (
                  <Button
                    key={status.id}
                    variant="ghost"
                    className={`w-full justify-start gap-3 px-3 py-2 h-auto text-left ${
                      isSelected
                        ? "bg-accent text-accent-foreground"
                        : "text-popover-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                    onClick={() => handleStatusChange(status)}
                  >
                    <IconComponent className="h-4 w-4 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {status.label}
                      </span>
                    </div>
                    {isSelected && <Check className="h-4 w-4 ml-auto" />}
                  </Button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Right side - Action icons */}
      <div className="flex items-center gap-1 mr-6">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Link className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Copy className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Download className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default CreatePostHeader;
