import React, { useState, useEffect, useRef } from "react";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useWorkspaceAccounts } from "@/services/workspace-social-media-platforms.service";
import { useCreatePost } from "@/services/posts.service";
import { usePostContentStore } from "../../store/use-post-content-store";
import { useAccountsSheetStore } from "@/app/(dashboard)/accounts/store/use-accounts-store";
import { useVoiceRecorderStore } from "../../store/use-voice-recorder-store";
import {
  generateAICaption,
  generateHashtags,
  generateTranscript,
} from "@/services/ai.service";
import ProfileSelectionModal from "./main-content-sub-comp/profile-selection-modal";
import CaptionInput from "./main-content-sub-comp/caption-input";
import MediaUpload from "./main-content-sub-comp/media-upload";
import VoiceRecordingModal from "./main-content-sub-comp/voice-recording-modal";
import PostButton from "./main-content-sub-comp/post-button";
import AccountsSheet from "@/app/(dashboard)/accounts/components/accounts-sheet";
import LinkedInRestrictionModal from "./linkedin-restriction-modal";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Facebook, Linkedin, Plus, Settings, Twitter } from "lucide-react";
import {
  SocialProfile,
  User,
  UserDetails,
  ConnectedAccount,
  PostResultData,
} from "../../types/index";

const Content: React.FC = () => {
  const [connectedProfiles, setConnectedProfiles] = useState<SocialProfile[]>(
    []
  );
  const [selectedProfiles, setSelectedProfiles] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [postResult, setPostResult] = useState<any>(null);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [isGeneratingHashtags, setIsGeneratingHashtags] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);

  // ✅ ADD: Emoji picker state
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // LinkedIn restriction modal state
  const [showLinkedInRestrictionModal, setShowLinkedInRestrictionModal] =
    useState(false);

  // Store hooks
  const {
    caption,
    mediaFiles,
    videoUrls,
    setCaption,
    setMediaFiles,
    setVideoUrls,
    setSelectedPlatforms,
    setSelectedProfileDetails,
  } = usePostContentStore();
  const { setOpenAccountsSheet } = useAccountsSheetStore();
  const voiceRecorder = useVoiceRecorderStore();

  // Refs
  const textareaRef = useRef<HTMLTextAreaElement>(null!);
  const fileInputRef = useRef<HTMLInputElement>(null!);
  const canvasRef = useRef<HTMLCanvasElement>(null!);

  // User data
  const user = useUserAuthStore((state) => state.user) as User | null;
  const userDetails: UserDetails = {
    workspaceId: user?.workspaceId || "",
    userId: user?.agencyId || "",
  };

  // API hooks
  const { data: accountsData, isLoading: isLoadingAccounts } =
    useWorkspaceAccounts(userDetails.workspaceId);
  const createPostMutation = useCreatePost();

  // Effects
  useEffect(() => {
    if (accountsData?.data) {
      const profiles: SocialProfile[] = accountsData.data.map(
        (account: ConnectedAccount) => ({
          id: account.id,
          name: account.name || `${account.platform} Account`,
          platform: account.platform,
          connected: true,
          avatar: account.imageUrl || "/api/placeholder/40/40",
          username: account.username || "",
        })
      );
      setConnectedProfiles(profiles);

      // Initialize with first profile selected by default
      if (profiles.length > 0 && selectedProfiles.length === 0) {
        setSelectedProfiles([profiles[0].id]);
      }
    }
  }, [accountsData]);

  useEffect(() => {
    if (selectedProfiles.length > 0) {
      const platforms = selectedProfiles
        .map((profileId) => {
          const profile = connectedProfiles.find((p) => p.id === profileId);
          return profile?.platform || "";
        })
        .filter(Boolean);
      setSelectedPlatforms([...new Set(platforms)] as string[]);

      const selectedDetails = selectedProfiles
        .map((profileId) =>
          connectedProfiles.find((profile) => profile.id === profileId)
        )
        .filter((profile): profile is SocialProfile => Boolean(profile));
      setSelectedProfileDetails(selectedDetails);
    } else {
      setSelectedPlatforms([]);
      setSelectedProfileDetails([]);
    }
  }, [
    selectedProfiles,
    connectedProfiles,
    setSelectedPlatforms,
    setSelectedProfileDetails,
  ]);

  // Handler functions
  const handleProfileToggle = (profileId: string) => {
    const profile = connectedProfiles.find((p) => p.id === profileId);
    const isLinkedIn = profile?.platform === "LinkedIn";
    const isCurrentlySelected = selectedProfiles.includes(profileId);

    // Prevent selecting LinkedIn if multiple media files are selected and it's not already selected
    if (isLinkedIn && mediaFiles.length > 1 && !isCurrentlySelected) {
      toast.warning(
        "LinkedIn doesn't support multiple images/videos in a single post. Please unselect some media files or create separate posts."
      );
      return;
    }

    setSelectedProfiles((prev) =>
      prev.includes(profileId)
        ? prev.filter((id) => id !== profileId)
        : [...prev, profileId]
    );
  };

  const handleConnectAccounts = () => {
    setOpenAccountsSheet(true);
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setMediaFiles(files);
  };

  const handleRemoveMedia = (indexToRemove: number) => {
    const updatedFiles = mediaFiles.filter(
      (_, index) => index !== indexToRemove
    );
    setMediaFiles(updatedFiles);
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (
      file &&
      (file.type === "audio/mpeg" ||
        file.name.endsWith(".mp3") ||
        file.type === "audio/webm" ||
        file.type === "audio/wav")
    ) {
      voiceRecorder.setAudioFile(file);
      voiceRecorder.setAudioSrc(URL.createObjectURL(file));
    } else {
      toast.error("Please select a valid audio file (MP3, WebM, or WAV).");
    }
  };

  // ✅ ADD: Emoji picker toggle handler
  const handleToggleEmojiPicker = () => {
    setShowEmojiPicker((prev) => !prev);
  };

  // ✅ IMPROVED: Emoji insertion handler
  const handleInsertEmoji = (emojiChar: string) => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      const start = textarea.selectionStart ?? caption.length;
      const end = textarea.selectionEnd ?? caption.length;

      const newText =
        caption.substring(0, start) + emojiChar + caption.substring(end);
      setCaption(newText);

      // Restore focus and cursor position after state update
      setTimeout(() => {
        textarea.focus();
        const newCursorPos = start + emojiChar.length;
        textarea.setSelectionRange(newCursorPos, newCursorPos);
      }, 0);
    } else {
      // Fallback if textarea ref is not available
      setCaption(caption + emojiChar);
    }

    // Close the emoji picker after selection
    setShowEmojiPicker(false);
  };

  const handlePost = async () => {
    if (!caption.trim() && mediaFiles.length === 0 && videoUrls.length === 0) {
      toast.error("Please add some content or media to post.");
      return;
    }

    if (selectedProfiles.length === 0) {
      toast.error("Please select at least one social profile.");
      return;
    }

    // Check for LinkedIn multiple media restriction
    const hasLinkedInSelected = selectedProfiles.some((profileId) => {
      const profile = connectedProfiles.find((p) => p.id === profileId);
      return profile?.platform === "LinkedIn";
    });

    if (hasLinkedInSelected && mediaFiles.length + videoUrls.length > 1) {
      setShowLinkedInRestrictionModal(true);
      return;
    }

    await performPost();
  };

  const performPost = async () => {
    setPostResult(null);

    try {
      const formData = new FormData();
      mediaFiles.forEach((file: File) => {
        formData.append("files", file);
      });

      const platforms = selectedProfiles.map((profileId: string) => {
        const profile = connectedProfiles.find(
          (p: SocialProfile) => p.id === profileId
        );
        return {
          accountId: profileId,
          platform: profile?.platform || "",
        };
      });

      const postData = {
        text: caption,
        labels: "posting, generic",
        notes: "Posted via content management system",
        boostBudget: 0,
        platforms: platforms,
        userId: userDetails.userId,
        workspaceId: userDetails.workspaceId,
        videoUrls: videoUrls, // Include video URLs in the post data
      };

      formData.append("data", JSON.stringify(postData));

      const response = await createPostMutation.mutateAsync(formData);

      if (response.data) {
        setPostResult({
          success: true,
          data: response.data.data,
        });

        setCaption("");
        setMediaFiles([]);
        setVideoUrls([]);
        setSelectedProfiles([]);

        const fileInput = document.getElementById(
          "media-upload"
        ) as HTMLInputElement;
        if (fileInput) fileInput.value = "";
      }
    } catch (error: any) {
      // Handle posting errors gracefully
      setPostResult({
        success: false,
        error:
          error.response?.data?.error ||
          error.message ||
          "An error occurred while posting",
      });
    }
  };

  const handleGenerateAICaption = async () => {
    setIsGeneratingCaption(true);
    try {
      const result = await generateAICaption(caption, voiceRecorder.audioFile);
      setCaption(result);
    } catch (error: any) {
      toast.error(error?.message ?? "Couldn't generate a caption.");
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  const handleGenerateHashtags = async () => {
    setIsGeneratingHashtags(true);
    try {
      const result = await generateHashtags(caption);
      setCaption(`${caption} ${result}`);
    } catch (error: any) {
      toast.error(error?.message ?? "Couldn't generate hashtags.");
    } finally {
      setIsGeneratingHashtags(false);
    }
  };

  const handleGenerateTranscript = async () => {
    if (!voiceRecorder.audioFile) {
      toast.error("Please upload or record a voice note first.");
      return;
    }

    setIsTranscribing(true);
    try {
      const transcript = await generateTranscript(voiceRecorder.audioFile);
      const newCaption = caption ? `${caption}\n\n${transcript}` : transcript;
      setCaption(newCaption);
    } catch (error: any) {
      toast.error(error?.message ?? "Couldn't transcribe the audio.");
    } finally {
      setIsTranscribing(false);
    }
  };

  const getPlatformIcon = (platform: string) => {
    const icons = {
      LinkedIn: <Linkedin className="text-blue-600 w-5 h-5" />,
      Twitter: <Twitter className="text-sky-500 w-5 h-5" />,
      Facebook: <Facebook className="text-blue-500 w-5 h-5" />,
    };

    return icons[platform as keyof typeof icons] || null;
  };

  const handleLinkedInRestrictionContinue = async () => {
    setShowLinkedInRestrictionModal(false);
    await performPost();
  };

  const handleLinkedInRestrictionCancel = () => {
    setShowLinkedInRestrictionModal(false);
  };

  if (isLoadingAccounts) {
    return (
      <div className="min-h-screen bg-background text-foreground p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">
            Loading connected profiles...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-background text-foreground p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-lg font-semibold">Create Post</h1>
            <p className="text-sm text-muted-foreground">
              Share your content across multiple social media platforms
            </p>
          </div>

          {/* Profile Selection */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex-1 justify-start text-muted-foreground"
                  >
                    {connectedProfiles.length === 0
                      ? "No connected profiles found"
                      : `Select social profiles (${connectedProfiles.length} available)`}
                  </Button>
                </DialogTrigger>
                <ProfileSelectionModal
                  open={isModalOpen}
                  onOpenChange={setIsModalOpen}
                  connectedProfiles={connectedProfiles}
                  selectedProfiles={selectedProfiles}
                  onProfileToggle={handleProfileToggle}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  getPlatformIcon={getPlatformIcon}
                  mediaFilesCount={mediaFiles.length}
                />
              </Dialog>

              <Button
                variant="outline"
                size="default"
                onClick={handleConnectAccounts}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Connect
              </Button>
            </div>

            {/* Show message when no accounts are connected */}
            {connectedProfiles.length === 0 && (
              <Alert>
                <Settings className="h-4 w-4" />
                <AlertDescription>
                  You haven't connected any social media accounts yet. Click the
                  "Connect" button above to add your social profiles and start
                  posting!
                </AlertDescription>
              </Alert>
            )}

            {selectedProfiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">
                  Selected profiles ({selectedProfiles.length}):
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProfiles.map((profileId: string) => {
                    const profile = connectedProfiles.find(
                      (p: SocialProfile) => p.id === profileId
                    );
                    return profile ? (
                      <Badge
                        key={profileId}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {getPlatformIcon(profile.platform)}
                        <span className="text-xs">{profile.name}</span>
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Caption Input */}
          <Card>
            <CardContent className="p-6">
              <CaptionInput
                caption={caption}
                onCaptionChange={setCaption}
                onGenerateAICaption={handleGenerateAICaption}
                onGenerateHashtags={handleGenerateHashtags}
                onStartRecording={voiceRecorder.startRecording}
                onAudioUpload={handleAudioUpload}
                onDeleteAudio={voiceRecorder.deleteAudio}
                onGenerateTranscript={handleGenerateTranscript}
                isGeneratingCaption={isGeneratingCaption}
                isGeneratingHashtags={isGeneratingHashtags}
                isTranscribing={isTranscribing}
                audioFile={voiceRecorder.audioFile}
                audioSrc={voiceRecorder.audioSrc}
                textareaRef={textareaRef}
                fileInputRef={fileInputRef}
                showEmojiPicker={showEmojiPicker}
                onToggleEmojiPicker={handleToggleEmojiPicker}
                onInsertEmoji={handleInsertEmoji}
              />
            </CardContent>
          </Card>

          {/* Media Upload */}
          <MediaUpload
            mediaFiles={mediaFiles}
            onMediaUpload={handleMediaUpload}
            onRemoveMedia={handleRemoveMedia}
          />

          {/* Post Results */}
          {postResult && (
            <Alert
              className={
                postResult.success
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }
            >
              <AlertDescription>
                {postResult.success ? (
                  <div className="space-y-2">
                    <p className="font-medium text-green-800">
                      Post successful!
                    </p>
                    {postResult.data && (
                      <div className="space-y-1">
                        {postResult.data.map(
                          (result: PostResultData, index: number) => (
                            <p key={index} className="text-sm">
                              {result.platform}: {result.message}
                            </p>
                          )
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-red-800">Error: {postResult.error}</p>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Post Button */}
          <PostButton
            onClick={handlePost}
            disabled={
              createPostMutation.isPending ||
              selectedProfiles.length === 0 ||
              (!caption.trim() && mediaFiles.length === 0)
            }
            isPending={createPostMutation.isPending}
          />
        </div>
      </div>

      {/* Voice Recording Modal */}
      <VoiceRecordingModal canvasRef={canvasRef} />

      {/* LinkedIn Restriction Modal */}
      <LinkedInRestrictionModal
        open={showLinkedInRestrictionModal}
        onOpenChange={setShowLinkedInRestrictionModal}
        mediaCount={mediaFiles.length}
        onContinue={handleLinkedInRestrictionContinue}
        onCancel={handleLinkedInRestrictionCancel}
      />

      <AccountsSheet />
    </>
  );
};

export default Content;
