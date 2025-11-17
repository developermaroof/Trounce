import React, { useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Smile,
  Bot,
  Hash,
  Sparkles,
  Mic,
  UploadCloud,
  Trash2,
  FileText,
} from "lucide-react";
import EmojiPicker from "./emoji-picker";

interface CaptionInputProps {
  caption: string;
  onCaptionChange: (caption: string) => void;
  onGenerateAICaption: () => void;
  onGenerateHashtags: () => void;
  onStartRecording: () => void;
  onAudioUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteAudio: () => void;
  onGenerateTranscript: () => void;
  isGeneratingCaption: boolean;
  isGeneratingHashtags: boolean;
  isTranscribing: boolean;
  audioFile: File | null;
  audioSrc: string | null;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  fileInputRef: React.RefObject<HTMLInputElement>;
  showEmojiPicker: boolean;
  onToggleEmojiPicker: () => void;
  onInsertEmoji: (emojiChar: string) => void;
}

const CaptionInput: React.FC<CaptionInputProps> = ({
  caption,
  onCaptionChange,
  onGenerateAICaption,
  onGenerateHashtags,
  onStartRecording,
  onAudioUpload,
  onDeleteAudio,
  onGenerateTranscript,
  isGeneratingCaption,
  isGeneratingHashtags,
  isTranscribing,
  audioFile,
  audioSrc,
  textareaRef,
  fileInputRef,
  showEmojiPicker,
  onToggleEmojiPicker,
  onInsertEmoji,
}) => {
  // ✅ FIXED: Create smileBtnRef here since it's needed for EmojiPicker
  const smileBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-muted-foreground">
        Caption
      </label>
      <div className="relative mt-2">
        <div className="relative">
          <Textarea
            placeholder="Type your caption, #hashtags, links or emojis 😊"
            value={caption}
            onChange={(e) => onCaptionChange(e.target.value)}
            className="min-h-32 resize-none pr-12"
            ref={textareaRef}
          />
          {/* Bottom Left AI Buttons */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={onToggleEmojiPicker}
              ref={smileBtnRef}
              aria-haspopup="true"
              aria-expanded={showEmojiPicker}
              title="Insert emoji"
            >
              <Smile className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={onGenerateAICaption}
              disabled={isGeneratingCaption}
              title="Generate AI caption"
            >
              {isGeneratingCaption ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={onGenerateHashtags}
              disabled={isGeneratingHashtags}
              title="Generate hashtags"
            >
              {isGeneratingHashtags ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              ) : (
                <Hash className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              title="AI enhance"
            >
              <Sparkles className="h-4 w-4" />
            </Button>
          </div>
          {/* Bottom Right Voice Buttons */}
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={onStartRecording}
              title="Record voice note"
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={() => fileInputRef.current?.click()}
              title="Upload audio file"
            >
              <UploadCloud className="h-4 w-4" />
            </Button>
            {audioFile && (
              <Button
                size="sm"
                variant="ghost"
                className="h-6 w-6 p-0"
                onClick={onDeleteAudio}
                title="Delete audio"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
          {/* Hidden file input for audio upload */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={onAudioUpload}
            accept=".mp3,.webm,.wav,audio/mpeg,audio/webm,audio/wav"
            className="hidden"
          />
          {/* ✅ FIXED: Emoji picker panel - now properly positioned */}
          {showEmojiPicker && (
            <EmojiPicker
              onInsertEmoji={onInsertEmoji}
              smileBtnRef={smileBtnRef}
              onClose={onToggleEmojiPicker}
            />
          )}
        </div>
      </div>
      {/* Audio Player Section */}
      {audioFile && (
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2">
            <audio src={audioSrc || ""} className="flex-1" controls />
            <Button
              size="sm"
              variant="outline"
              onClick={onGenerateTranscript}
              disabled={isTranscribing}
              className="flex items-center gap-1"
            >
              {isTranscribing ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              ) : (
                <FileText className="h-4 w-4" />
              )}
              {isTranscribing ? "Transcribing..." : "Transcript"}
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            {audioFile.name} ({(audioFile.size / 1024).toFixed(1)} KB)
          </div>
        </div>
      )}
      <div className="text-right text-sm text-muted-foreground">
        {caption.length} characters
      </div>
    </div>
  );
};

export default CaptionInput;
