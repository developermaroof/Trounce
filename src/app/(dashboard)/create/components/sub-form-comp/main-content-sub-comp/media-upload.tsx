import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Grid3X3, Sparkles, X, Video, Image } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useMediaLibraryStore } from "../../../store/use-media-library-store";
import { usePostContentStore } from "../../../store/use-post-content-store";

interface MediaUploadProps {
  mediaFiles: File[];
  onMediaUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveMedia: (index: number) => void;
}

const MediaUpload: React.FC<MediaUploadProps> = ({
  mediaFiles,
  onMediaUpload,
  onRemoveMedia,
}) => {
  const { setIsOpen } = useMediaLibraryStore();
  const { videoUrls, removeVideoUrl } = usePostContentStore();

  const handleMediaLibraryClick = () => {
    setIsOpen(true);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          <h3 className="font-medium">Media</h3>
          <label htmlFor="media-upload" className="block cursor-pointer">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/40 transition">
              <div className="flex flex-col items-center gap-4">
                <Upload className="h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Click to upload or drag & drop
                </p>
                <p className="text-xs text-muted-foreground">
                  Images and videos supported
                </p>
              </div>
            </div>
          </label>
          <input
            id="media-upload"
            type="file"
            accept="image/*,video/*"
            multiple
            hidden
            onChange={onMediaUpload}
          />

          {(mediaFiles.length > 0 || videoUrls.length > 0) && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Selected media:</p>
              <div className="flex flex-wrap gap-2">
                {/* Display uploaded files */}
                {mediaFiles.map((file: File, index: number) => (
                  <Badge
                    key={`file-${index}`}
                    variant="outline"
                    className="flex items-center gap-2 pr-1"
                  >
                    {file.type.startsWith("image/") ? (
                      <Image className="h-3 w-3" />
                    ) : (
                      <Video className="h-3 w-3" />
                    )}
                    <span className="text-xs truncate max-w-[120px]">
                      {file.name}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => onRemoveMedia(index)}
                      title="Remove file"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}

                {/* Display video URLs from media library */}
                {videoUrls.map((video, index: number) => (
                  <Badge
                    key={`video-${video.id}`}
                    variant="outline"
                    className="flex items-center gap-2 pr-1"
                  >
                    <Video className="h-3 w-3" />
                    <span className="text-xs truncate max-w-[120px]">
                      {video.title || `Video ${index + 1}`}
                    </span>
                    {video.duration && (
                      <span className="text-xs text-muted-foreground">
                        {Math.floor(video.duration / 60)}:
                        {(video.duration % 60).toString().padStart(2, "0")}
                      </span>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => removeVideoUrl(index)}
                      title="Remove video"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleMediaLibraryClick}
            >
              <Grid3X3 className="h-4 w-4 mr-2" />
              Media library
            </Button>
            <Button variant="outline" className="flex-1">
              <Sparkles className="h-4 w-4 mr-2" />
              Plugins
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MediaUpload;
