"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Eye, Search } from "lucide-react";

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  isActive: boolean;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setFormData({ name: "", email: "", phone: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone) return;
    const newClient: Client = {
      id: Date.now().toString(),
      ...formData,
      isActive: true
    };
    setClients([...clients, newClient]);
    setIsCreateModalOpen(false);
  };

  const handleUpdate = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone
    });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = () => {
    if (!selectedClient) return;
    setClients(
      clients.map((c) =>
        c.id === selectedClient.id ? { ...c, ...formData } : c
      )
    );
    setIsUpdateModalOpen(false);
    setSelectedClient(null);
  };

  const handleDelete = (client: Client) => {
    setSelectedClient(client);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedClient) return;
    setClients(clients.filter((c) => c.id !== selectedClient.id));
    setIsDeleteModalOpen(false);
    setSelectedClient(null);
  };

  const handleView = (client: Client) => {
    setSelectedClient(client);
    setIsViewModalOpen(true);
  };

  const toggleStatus = (client: Client) => {
    setClients(
      clients.map((c) =>
        c.id === client.id ? { ...c, isActive: !c.isActive } : c
      )
    );
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6">
      {/* Search + Add */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Add Client</span>
        </Button>
      </div>

      {/* Clients Table */}
      
        {/* Clients Table */}
<div className="overflow-x-auto rounded-md border">
  <table className="min-w-full border-collapse">
    <thead className="bg-muted/50">
      <tr>
       <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">
          Name
        </th>
        <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">
          Email
        </th>
        <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">
          Phone
        </th>
        <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">
          Status
        </th>
        <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right text-xs sm:text-sm font-medium text-muted-foreground">
          Actions
        </th>
      </tr>
    </thead>
    <tbody>
      {filteredClients.length === 0 ? (
        <tr>
          <td colSpan={5} className="p-4 text-center text-sm text-muted-foreground">
            No clients found
          </td>
        </tr>
      ) : (
        filteredClients.map(client => (
          <tr key={client.id} className="hover:bg-muted/50 transition-colors">
            <td className="px-2 sm:px-3 py-3 text-sm font-medium">{client.name}</td>
            <td className="px-2 sm:px-3 py-3 text-sm text-muted-foreground">{client.email}</td>
            <td className="px-2 sm:px-3 py-3 text-sm text-muted-foreground">{client.phone}</td>
            <td className="px-2 sm:px-3 py-3">
              <Button
                variant={client.isActive ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus(client)}
                className="h-7 px-3 text-xs rounded-full"
              >
                {client.isActive ? "Active" : "Inactive"}
              </Button>
            </td>
            <td className="px-2 sm:px-3 py-2 text-right flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => handleView(client)} className="h-8 w-8 p-0 rounded-full hover:bg-muted/50">
                <Eye className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleUpdate(client)} className="h-8 w-8 p-0 rounded-full hover:bg-muted/50">
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(client)} className="h-8 w-8 p-0 rounded-full text-destructive hover:bg-red-50">
                <Trash2 className="h-4 w-4" />
              </Button>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>

     

      {/* CREATE/UPDATE/DELETE/VIEW MODALS */}
      {/* Use same modal style as Agency Plans page for consistency */}
      {/* Create Client Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create Client</DialogTitle>
            <DialogDescription>
              Add a new client to the system
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Phone</Label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleCreateSubmit}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Client Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Update Client</DialogTitle>
            <DialogDescription>Update client information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Phone</Label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setIsUpdateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdateSubmit}>Update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Client Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete Client</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this client? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          {selectedClient && (
            <div className="py-4">
              <p className="text-sm font-medium">
                Client: {selectedClient.name}
              </p>
            </div>
          )}
          <DialogFooter className="flex justify-end gap-2">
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

      {/* View Client Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Client Details</DialogTitle>
          </DialogHeader>
          {selectedClient && (
            <div className="py-4 space-y-2">
              <p>
                <strong>Name:</strong> {selectedClient.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedClient.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedClient.phone}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {selectedClient.isActive ? "Active" : "Inactive"}
              </p>
            </div>
          )}
          <DialogFooter className="flex justify-end">
            <Button onClick={() => setIsViewModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
