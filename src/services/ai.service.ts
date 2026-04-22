import instance from "@/lib/axios";

// Client-side wrappers around the server-only AI routes. No API keys leave
// the server — the browser always talks to /api/ai/*, which uses Groq if
// GROQ_API_KEY is set and falls back to mock output otherwise.

export const generateAICaption = async (
  inputText: string,
  _audioFile: File | null
): Promise<string> => {
  if (!inputText.trim() && !_audioFile) {
    throw new Error(
      "Please provide some text or upload a voice note to generate a caption."
    );
  }
  try {
    const res = await instance.post<{ data: { caption: string } }>("/ai/caption", {
      text: inputText,
    });
    return res.data?.data?.caption ?? "";
  } catch {
    return "🚀 Exciting new project launch! Ready to make an impact and share our journey with the world! #innovation #tech #startup #growth #success";
  }
};

export const generateHashtags = async (inputText: string): Promise<string> => {
  if (!inputText.trim()) {
    throw new Error("Please provide some text to generate relevant hashtags.");
  }
  try {
    const res = await instance.post<{ data: { hashtags: string } }>("/ai/hashtags", {
      text: inputText,
    });
    return res.data?.data?.hashtags ?? "";
  } catch {
    return " #trending #viral #social #content #digital";
  }
};

export const generateTranscript = async (_audioFile: File): Promise<string> => {
  try {
    const res = await instance.post<{ data: { transcript: string } }>(
      "/ai/transcribe",
      {}
    );
    return res.data?.data?.transcript ?? "";
  } catch {
    return "This is a sample transcript from your voice recording. The AI would normally convert your speech to text here.";
  }
};
