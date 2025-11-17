import React, { useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play, Pause, X, Send } from "lucide-react";
import { useVoiceRecorderStore } from "../../../store/use-voice-recorder-store";

interface VoiceRecordingModalProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const VoiceRecordingModal: React.FC<VoiceRecordingModalProps> = ({
  canvasRef,
}) => {
  const {
    isRecordingModalOpen,
    isRecording,
    isPaused,
    setIsRecordingModalOpen,
    toggleRecording,
    stopRecording,
    finishRecording,
    analyser,
  } = useVoiceRecorderStore();

  // Canvas visualization for recording
  useEffect(() => {
    let animationId: number | null = null;

    const draw = () => {
      if (!canvasRef.current || !analyser) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;

      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
      }

      const width = canvas.width;
      const height = canvas.height;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      analyser.getByteTimeDomainData(dataArray);

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#3b82f6";
      ctx.beginPath();

      const sliceWidth = (width * 1.0) / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();

      animationId = requestAnimationFrame(draw);
    };

    if (isRecording) {
      animationId = requestAnimationFrame(draw);
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isRecording, analyser, canvasRef]);

  return (
    <Dialog open={isRecordingModalOpen} onOpenChange={setIsRecordingModalOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isRecording
              ? isPaused
                ? "Recording Paused"
                : "Recording..."
              : "Voice Recording"}
          </DialogTitle>
          <DialogDescription>
            {isRecording
              ? "Speak now. Your voice is being recorded."
              : "Start recording your voice message."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 w-full">
          <canvas
            ref={canvasRef}
            className="h-32 w-full rounded-lg bg-gray-100 border"
          />
        </div>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {isRecording ? (isPaused ? "Paused" : "Recording...") : "Ready"}
          </div>

          <div className="flex gap-2">
            {isRecording && (
              <Button
                variant="secondary"
                onClick={toggleRecording}
                className="flex items-center gap-1"
              >
                {isPaused ? (
                  <>
                    <Play className="h-4 w-4" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4" />
                    Pause
                  </>
                )}
              </Button>
            )}

            <Button
              variant="outline"
              onClick={stopRecording}
              className="flex items-center gap-1"
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>

            <Button
              variant="default"
              onClick={finishRecording}
              disabled={!isRecording}
              className="flex items-center gap-1"
            >
              <Send className="h-4 w-4" />
              Finish
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VoiceRecordingModal;
