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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Eye, Search } from "lucide-react";

// Platform type
interface Platform {
  id: string;
  name: string;
  description: string;
  color: string; // Tailwind color for icon/bg
}

export default function PlatformsPage() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null
  );

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: ""
  });

  const filteredPlatforms = platforms.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setFormData({ name: "", description: "", color: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = () => {
    if (!formData.name || !formData.description || !formData.color) return;

    const newPlatform: Platform = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      color: formData.color
    };
    setPlatforms([...platforms, newPlatform]);
    setIsCreateModalOpen(false);
  };

  const handleUpdate = (platform: Platform) => {
    setSelectedPlatform(platform);
    setFormData({
      name: platform.name,
      description: platform.description,
      color: platform.color
    });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = () => {
    if (!selectedPlatform) return;
    setPlatforms(
      platforms.map((p) =>
        p.id === selectedPlatform.id ? { ...p, ...formData } : p
      )
    );
    setIsUpdateModalOpen(false);
    setSelectedPlatform(null);
  };

  const handleDelete = (platform: Platform) => {
    setSelectedPlatform(platform);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedPlatform) return;
    setPlatforms(platforms.filter((p) => p.id !== selectedPlatform.id));
    setIsDeleteModalOpen(false);
    setSelectedPlatform(null);
  };

  const handleView = (platform: Platform) => {
    setSelectedPlatform(platform);
    setIsViewModalOpen(true);
  };

  return (
    <div className="p-6 flex flex-col gap-4">
      {/* Header + Search + Add */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative flex-1 sm:flex-none">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 border rounded-xl p-2 w-full sm:w-64"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleCreate} size="sm">
            <Plus className="h-4 w-4 mr-1" /> Add Platform
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="p-2">Name</th>
                <th className="p-2">Description</th>
                <th className="p-2">Color</th>
                <th className="p-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlatforms.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    No platforms found
                  </td>
                </tr>
              ) : (
                filteredPlatforms.map((platform) => (
                  <tr key={platform.id} className="border-b hover:bg-muted/50">
                    <td className="p-2">{platform.name}</td>
                    <td className="p-2">{platform.description}</td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-1 rounded text-white text-xs ${platform.color}`}
                      >
                        {platform.color}
                      </span>
                    </td>
                    <td className="p-2 flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(platform)}
                        className="h-7 w-7 p-0"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUpdate(platform)}
                        className="h-7 w-7 p-0"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(platform)}
                        className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* CREATE MODAL */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create Platform</DialogTitle>
            <DialogDescription>Add a new platform</DialogDescription>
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
              <Label>Description</Label>
              <Input
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Color (Tailwind class, e.g., bg-blue-500)</Label>
              <Input
                name="color"
                value={formData.color}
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
            <Button onClick={handleCreateSubmit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* UPDATE MODAL */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Update Platform</DialogTitle>
            <DialogDescription>Update platform information</DialogDescription>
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
              <Label>Description</Label>
              <Input
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label>Color (Tailwind class, e.g., bg-blue-500)</Label>
              <Input
                name="color"
                value={formData.color}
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

      {/* DELETE MODAL */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete Platform</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this platform? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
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

      {/* VIEW MODAL */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Platform Details</DialogTitle>
          </DialogHeader>
          {selectedPlatform && (
            <div className="py-4 space-y-2">
              <p>
                <strong>Name:</strong> {selectedPlatform.name}
              </p>
              <p>
                <strong>Description:</strong> {selectedPlatform.description}
              </p>
              <p>
                <strong>Color:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-white ${selectedPlatform.color}`}
                >
                  {selectedPlatform.color}
                </span>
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
