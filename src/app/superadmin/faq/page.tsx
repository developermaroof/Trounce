"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export default function FAQSection() {
  // Initial dummy FAQs
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: "1",
      question: "What is your refund policy?",
      answer: "You can request a refund within 30 days of purchase."
    },
    {
      id: "2",
      question: "How do I change my password?",
      answer: "Go to your profile settings and click on 'Change Password'."
    }
  ]);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ question: "", answer: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Toggle FAQ accordion
  const toggleFAQ = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or update FAQ
  const handleSubmit = () => {
    if (!formData.question || !formData.answer) return;

    if (editId) {
      // Update existing FAQ
      setFaqs(
        faqs.map((faq) =>
          faq.id === editId
            ? { ...faq, question: formData.question, answer: formData.answer }
            : faq
        )
      );
    } else {
      // Add new FAQ
      setFaqs([...faqs, { id: Date.now().toString(), ...formData }]);
    }

    setFormData({ question: "", answer: "" });
    setEditId(null);
    setShowForm(false);
  };

  // Edit FAQ
  const handleEdit = (faq: FAQ) => {
    setFormData({ question: faq.question, answer: faq.answer });
    setEditId(faq.id);
    setShowForm(true);
  };

  // Delete FAQ
  const handleDelete = (id: string) => {
    setFaqs(faqs.filter((faq) => faq.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  // Filtered FAQs based on search query
  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 flex flex-col gap-6">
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
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button onClick={() => setShowForm(true)} size="sm">
            <Plus className="mr-2 h-4 w-4" /> Add FAQ
          </Button>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <Card className="rounded-2xl shadow-md">
          <CardContent className="flex flex-col gap-4">
            <input
              type="text"
              name="question"
              placeholder="Question"
              value={formData.question}
              onChange={handleChange}
              className="border rounded-xl p-2 w-full"
            />
            <textarea
              name="answer"
              placeholder="Answer"
              value={formData.answer}
              onChange={handleChange}
              className="border rounded-xl p-2 w-full resize-none"
              rows={4}
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ question: "", answer: "" });
                  setEditId(null);
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editId ? "Update FAQ" : "Add FAQ"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* FAQ List */}
      <Card className="rounded-2xl shadow-md">
        <CardContent className="flex flex-col gap-2">
          {filteredFaqs.length === 0 ? (
            <p className="text-gray-500 text-center p-4">No FAQs found.</p>
          ) : (
            filteredFaqs.map((faq) => (
              <div key={faq.id} className="border-b last:border-b-0">
                <div className="flex justify-between items-center">
                  <button
                    className="w-full text-left p-3 hover:bg-gray-50 flex justify-between items-center"
                    onClick={() => toggleFAQ(faq.id)}
                  >
                    <span className="font-medium">{faq.question}</span>
                    <span>{expandedId === faq.id ? "−" : "+"}</span>
                  </button>
                  <div className="flex gap-1 pr-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(faq)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(faq.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
                {expandedId === faq.id && (
                  <div className="p-3 text-gray-700">{faq.answer}</div>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
