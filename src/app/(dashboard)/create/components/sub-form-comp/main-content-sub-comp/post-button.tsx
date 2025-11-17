import React from "react";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

interface PostButtonProps {
  onClick: () => void;
  disabled: boolean;
  isPending: boolean;
}

const PostButton: React.FC<PostButtonProps> = ({
  onClick,
  disabled,
  isPending,
}) => {
  return (
    <div className="flex justify-end">
      <Button onClick={onClick} disabled={disabled} className="min-w-32">
        {isPending ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Posting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Post Now
          </>
        )}
      </Button>
    </div>
  );
};

export default PostButton;
