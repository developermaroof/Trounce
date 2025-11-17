import { create } from "zustand";

interface VoiceRecorderState {
  isRecording: boolean;
  isPaused: boolean;
  isRecordingModalOpen: boolean;
  audioFile: File | null;
  audioSrc: string | null;
  recordedChunks: BlobPart[];
  mediaRecorder: MediaRecorder | null;
  analyser: AnalyserNode | null;
  audioContext: AudioContext | null;

  // Actions
  setIsRecording: (isRecording: boolean) => void;
  setIsPaused: (isPaused: boolean) => void;
  setIsRecordingModalOpen: (isOpen: boolean) => void;
  setAudioFile: (file: File | null) => void;
  setAudioSrc: (src: string | null) => void;
  setRecordedChunks: (chunks: BlobPart[]) => void;
  setMediaRecorder: (recorder: MediaRecorder | null) => void;
  setAnalyser: (analyser: AnalyserNode | null) => void;
  setAudioContext: (context: AudioContext | null) => void;

  // Complex actions
  startRecording: () => Promise<void>;
  toggleRecording: () => void;
  stopRecording: () => void;
  finishRecording: () => void;
  deleteAudio: () => void;
}

export const useVoiceRecorderStore = create<VoiceRecorderState>((set, get) => ({
  isRecording: false,
  isPaused: false,
  isRecordingModalOpen: false,
  audioFile: null,
  audioSrc: null,
  recordedChunks: [],
  mediaRecorder: null,
  analyser: null,
  audioContext: null,

  setIsRecording: (isRecording) => set({ isRecording }),
  setIsPaused: (isPaused) => set({ isPaused }),
  setIsRecordingModalOpen: (isRecordingModalOpen) =>
    set({ isRecordingModalOpen }),
  setAudioFile: (audioFile) => set({ audioFile }),
  setAudioSrc: (audioSrc) => set({ audioSrc }),
  setRecordedChunks: (recordedChunks) => set({ recordedChunks }),
  setMediaRecorder: (mediaRecorder) => set({ mediaRecorder }),
  setAnalyser: (analyser) => set({ analyser }),
  setAudioContext: (audioContext) => set({ audioContext }),

  startRecording: async () => {
    const {
      setRecordedChunks,
      setIsRecording,
      setIsRecordingModalOpen,
      setMediaRecorder,
      setAudioContext,
      setAnalyser,
    } = get();

    setRecordedChunks([]);
    setIsRecordingModalOpen(true);
    setIsRecording(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 256;
      source.connect(analyser);

      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (e: BlobEvent) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
          setRecordedChunks([...chunks]);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const file = new File([blob], `recording_${Date.now()}.webm`, {
          type: "audio/webm",
        });
        get().setAudioFile(file);
        get().setAudioSrc(URL.createObjectURL(file));
      };

      mediaRecorder.start(100);
      setMediaRecorder(mediaRecorder);
      setAudioContext(audioContext);
      setAnalyser(analyser);
    } catch (err) {
      console.error("Microphone access error:", err);
      alert("Could not access microphone. Please check your permissions.");
      setIsRecording(false);
      setIsRecordingModalOpen(false);
    }
  },

  toggleRecording: () => {
    const { mediaRecorder, isPaused, setIsPaused } = get();
    if (!mediaRecorder) return;

    if (isPaused) {
      mediaRecorder.resume();
      setIsPaused(false);
    } else {
      mediaRecorder.pause();
      setIsPaused(true);
    }
  },

  stopRecording: () => {
    const {
      mediaRecorder,
      setIsRecording,
      setIsPaused,
      setIsRecordingModalOpen,
      audioContext,
    } = get();

    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach((track) => track.stop());
    }

    setIsRecording(false);
    setIsPaused(false);
    setIsRecordingModalOpen(false);
    get().setRecordedChunks([]);

    if (audioContext) {
      audioContext.close();
      get().setAudioContext(null);
    }
  },

  finishRecording: () => {
    get().stopRecording();
  },

  deleteAudio: () => {
    const { audioSrc, setAudioFile, setAudioSrc } = get();

    if (audioSrc) {
      URL.revokeObjectURL(audioSrc);
    }

    setAudioFile(null);
    setAudioSrc(null);

    // Clear file input if needed
    const fileInput = document.getElementById(
      "audio-upload"
    ) as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  },
}));
