import React from "react";
import { Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SectionHeader from "./header-sub-form-comp/section-header";

const Labels = () => {
  return (
    <div className="py-4 px-2 bg-background text-foreground">
      <SectionHeader
        title="Labels"
        description="Maximum of 5 labels allowed."
      />

      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <Input
            placeholder="Type new and press enter..."
            className="bg-muted border-0"
          />
        </div>
        <Button size="icon" variant="outline" className="bg-muted border-0">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default Labels;
