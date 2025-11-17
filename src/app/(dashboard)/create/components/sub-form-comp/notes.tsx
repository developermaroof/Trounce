import React from "react";
import { Textarea } from "@/components/ui/textarea";
import SectionHeader from "./header-sub-form-comp/section-header";

const Notes = () => {
  return (
    <div className="py-4 px-2 bg-background text-foreground">
      <SectionHeader
        title="Notes"
        description="Add any internal notes or comments about this post."
      />

      <Textarea
        placeholder="Enter your text"
        className="min-h-48 bg-muted border-0 resize-none"
      />
    </div>
  );
};

export default Notes;
