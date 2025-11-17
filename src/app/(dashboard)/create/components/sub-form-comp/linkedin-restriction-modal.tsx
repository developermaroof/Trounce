import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, X } from "lucide-react";

interface LinkedInRestrictionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mediaCount: number;
  onContinue: () => void;
  onCancel: () => void;
}

const LinkedInRestrictionModal: React.FC<LinkedInRestrictionModalProps> = ({
  open,
  onOpenChange,
  mediaCount,
  onContinue,
  onCancel,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            <DialogTitle>LinkedIn Media Restriction</DialogTitle>
          </div>
          <DialogDescription className="text-left">
            LinkedIn only supports one image or video per post. You have
            selected{" "}
            <span className="font-semibold">{mediaCount} media files</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              <strong>What will happen:</strong>
            </p>
            <ul className="text-sm text-yellow-700 mt-1 space-y-1">
              <li>• Only the first media file will be posted to LinkedIn</li>
              <li>
                • Other platforms (Twitter, Facebook) will receive all media
                files
              </li>
              <li>
                • {mediaCount - 1} additional media file(s) will be ignored for
                LinkedIn
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <strong>Alternative options:</strong>
            </p>
            <ul className="text-sm text-blue-700 mt-1 space-y-1">
              <li>• Unselect LinkedIn accounts before posting</li>
              <li>• Create separate posts for each media file</li>
              <li>• Use only one media file for this post</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            onClick={onContinue}
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            Continue Anyway
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LinkedInRestrictionModal;
