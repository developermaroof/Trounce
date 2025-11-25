"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Pencil, Trash2, Eye, Search } from "lucide-react";

// FAQ type
interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// Dummy data
const dummyFaqs: FAQ[] = [
  { id: "1", question: "What is your refund policy?", answer: "You can request a refund within 30 days of purchase." },
  { id: "2", question: "How do I change my password?", answer: "Go to your profile settings and click on 'Change Password'." },
];

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>(dummyFaqs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFAQ, setSelectedFAQ] = useState<FAQ | null>(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isLoading] = useState(false);

  const [formData, setFormData] = useState({ question: "", answer: "" });

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE
  const handleCreate = () => {
    setFormData({ question: "", answer: "" });
    setIsCreateModalOpen(true);
  };

  const handleCreateSubmit = () => {
    if (!formData.question || !formData.answer) return;
    const newFAQ: FAQ = { id: Date.now().toString(), ...formData };
    setFaqs([...faqs, newFAQ]);
    setIsCreateModalOpen(false);
  };

  // UPDATE
  const handleUpdate = (faq: FAQ) => {
    setSelectedFAQ(faq);
    setFormData({ question: faq.question, answer: faq.answer });
    setIsUpdateModalOpen(true);
  };

  const handleUpdateSubmit = () => {
    if (!selectedFAQ) return;
    setFaqs(
      faqs.map(f => f.id === selectedFAQ.id ? { ...f, ...formData } : f)
    );
    setIsUpdateModalOpen(false);
    setSelectedFAQ(null);
  };

  // DELETE
  const handleDelete = (faq: FAQ) => {
    setSelectedFAQ(faq);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedFAQ) return;
    setFaqs(faqs.filter(f => f.id !== selectedFAQ.id));
    setIsDeleteModalOpen(false);
    setSelectedFAQ(null);
  };

  // VIEW
  const handleView = (faq: FAQ) => {
    setSelectedFAQ(faq);
    setIsViewModalOpen(true);
  };

  return (
    <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
      {/* Search + Create */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 sm:h-10 text-sm"
          />
        </div>
        <Button onClick={handleCreate} size="sm">
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
          <span className="text-sm sm:text-base">Add FAQ</span>
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">Question</th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-left text-xs sm:text-sm font-medium text-muted-foreground">Answer</th>
              <th className="h-10 md:h-12 px-2 sm:px-3 md:px-4 text-right text-xs sm:text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={3} className="p-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full mt-2" />
                  <Skeleton className="h-10 w-full mt-2" />
                </td>
              </tr>
            ) : filteredFaqs.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center text-sm text-muted-foreground">
                  {searchQuery ? `No FAQs found matching "${searchQuery}"` : "No FAQs found"}
                </td>
              </tr>
            ) : (
              filteredFaqs.map(faq => (
                <tr key={faq.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-sm font-medium">{faq.question}</td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-sm text-muted-foreground">
                    {faq.answer.length > 50 ? faq.answer.slice(0, 50) + "..." : faq.answer}
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 align-middle text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleView(faq)} className="h-7 w-7 p-0">
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleUpdate(faq)} className="h-7 w-7 p-0">
                        <Pencil className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(faq)} className="h-7 w-7 p-0 text-destructive hover:text-destructive">
                        <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>FAQ Details</DialogTitle>
            <DialogDescription>View detailed information about this FAQ</DialogDescription>
          </DialogHeader>
          {selectedFAQ && (
            <div className="grid gap-4 py-4">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">Question</p>
                <p className="text-sm sm:text-base font-medium">{selectedFAQ.question}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">Answer</p>
                <p className="text-sm sm:text-base font-medium">{selectedFAQ.answer}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create FAQ</DialogTitle>
            <DialogDescription>Add a new FAQ</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Question</Label>
              <Input name="question" value={formData.question} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label>Answer</Label>
              <textarea
                name="answer"
                value={formData.answer}
                onChange={handleChange}
                className="border rounded-xl p-2 w-full resize-none"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateSubmit} disabled={!formData.question || !formData.answer}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Modal */}
      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Update FAQ</DialogTitle>
            <DialogDescription>Update FAQ details</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Question</Label>
              <Input name="question" value={formData.question} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label>Answer</Label>
              <textarea
                name="answer"
                value={formData.answer}
                onChange={handleChange}
                className="border rounded-xl p-2 w-full resize-none"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsUpdateModalOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateSubmit} disabled={!formData.question || !formData.answer}>Update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete FAQ</DialogTitle>
            <DialogDescription>Are you sure you want to delete this FAQ? This action cannot be undone.</DialogDescription>
          </DialogHeader>
          {selectedFAQ && (
            <div className="py-4">
              <p className="text-sm font-medium">FAQ: {selectedFAQ.question}</p>
            </div>
          )}
          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
