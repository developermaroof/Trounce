"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Pencil, Trash2, Eye, Search } from "lucide-react";
import { useRouter } from "next/navigation";

// Dummy data for agencies
const dummyAgencies = [
  {
    _id: "691e09ab8afe7566e3da15db",
    createdAt: "2025-11-19T18:17:15.639Z",
    name: "yoxio Agency",
    userId: "799a5aad2e4a638462b8e973",
    isPaymentVerified: true,
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15dc",
    createdAt: "2025-10-15T10:30:22.123Z",
    name: "Tech Solutions Inc",
    userId: "799a5aad2e4a638462b8e974",
    isPaymentVerified: false,
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15dd",
    createdAt: "2025-09-20T14:45:10.456Z",
    name: "Digital Marketing Pro",
    userId: "799a5aad2e4a638462b8e975",
    isPaymentVerified: true,
    isActive: false,
  },
  {
    _id: "691e09ab8afe7566e3da15de",
    createdAt: "2025-08-12T09:20:33.789Z",
    name: "Creative Agency Group",
    userId: "799a5aad2e4a638462b8e976",
    isPaymentVerified: true,
    isActive: true,
  },
  {
    _id: "691e09ab8afe7566e3da15df",
    createdAt: "2025-07-05T16:55:44.321Z",
    name: "Social Media Experts",
    userId: "799a5aad2e4a638462b8e977",
    isPaymentVerified: false,
    isActive: true,
  },
];

interface Agency {
  _id: string;
  createdAt: string;
  name: string;
  userId: string;
  isPaymentVerified: boolean;
  isActive: boolean;
}

export default function AgenciesPage() {
  const router = useRouter();
  const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter agencies based on search query
  const filteredAgencies = dummyAgencies.filter((agency) =>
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

  const handleViewDetails = (agency: Agency) => {
    setSelectedAgency(agency);
    setIsDetailsModalOpen(true);
  };

  const handleCreate = () => {
    console.log("Create agency");
  };

  const handleUpdate = (agency: Agency) => {
    console.log("Update agency:", agency);
  };

  const handleDelete = (agency: Agency) => {
    console.log("Delete agency:", agency);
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
            {filteredAgencies.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-sm text-muted-foreground"
                >
                  No agencies found matching "{searchQuery}"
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
                    <Badge
                      variant={agency.isActive ? "default" : "outline"}
                      className="text-[10px] sm:text-xs"
                    >
                      {agency.isActive ? "Active" : "Inactive"}
                    </Badge>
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
    </div>
  );
}
