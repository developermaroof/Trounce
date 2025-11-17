"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ClipboardList,
  FileText,
  MessageCircle,
  Tag,
  StickyNote,
  TrendingUp,
} from "lucide-react";

import {
  Planning,
  Content,
  Discussions,
  Labels,
  Notes,
  Boost,
} from "./sub-form-comp";
import PostPreview from "./sub-form-comp/post-preview";

const componentsMap: Record<string, React.ReactNode> = {
  planning: <Planning />,
  content: <Content />,
  discussions: <Discussions />,
  labels: <Labels />,
  notes: <Notes />,
  boost: <Boost />,
};

const accordionItems = [
  { id: "planning", label: "Planning", icon: ClipboardList },
  { id: "content", label: "Content", icon: FileText },
  { id: "discussions", label: "Discussions", icon: MessageCircle },
  { id: "labels", label: "Labels", icon: Tag },
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "boost", label: "Boost Budget", icon: TrendingUp },
];

const CreatePostMain = () => {
  return (
    <div className="flex h-full w-full bg-background">
      {/* Accordion Section */}
      <div className="w-[60%] border-r overflow-y-auto pb-4">
        <Accordion type="multiple" className="w-full border-y">
          {accordionItems.map(({ id, label, icon: Icon }) => (
            <AccordionItem key={id} value={id} className="border-b p-3">
              <AccordionTrigger className="text-left p-0 hover:no-underline">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-sm text-muted-foreground">
                {componentsMap[id]}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="w-[40%] px-6 overflow-y-auto h-full">
        <PostPreview />
      </div>
    </div>
  );
};

export default CreatePostMain;
