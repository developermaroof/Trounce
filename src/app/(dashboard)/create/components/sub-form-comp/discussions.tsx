import React from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Discussions = () => {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground text-lg">No comments yet.</p>
      </div>

      <div className="border-t border-border p-4">
        <div className="flex items-center space-x-3 max-w-4xl mx-auto">
          <Avatar>
            <AvatarFallback></AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <Input
              placeholder="Enter your message..."
              className="rounded-full bg-muted border-0"
            />
          </div>

          <Button size="icon" className="rounded-full">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Discussions;
