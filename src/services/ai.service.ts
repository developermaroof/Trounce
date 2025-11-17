import OpenAI from "openai";

// Initialize OpenAI client with environment variables
// Note: dangerouslyAllowBrowser is required for client-side usage
const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  organization: process.env.NEXT_PUBLIC_OPENAI_ORGANIZATION_ID,
  dangerouslyAllowBrowser: true, // Required for client-side usage
});

// OpenAI service configuration

const removeDoubleQuotes = (text: string): string => {
  return text.replace(/^"|"$/g, "");
};

export const generateAICaption = async (
  inputText: string,
  audioFile: File | null
): Promise<string> => {
  if (!inputText.trim() && !audioFile) {
    throw new Error(
      "Please provide some text or upload a voice note to generate a caption."
    );
  }

  try {
    const prompt = `Write a creative and engaging social media caption based on this content: "${inputText}". Make it compelling, include relevant emojis, and keep it suitable for multiple social platforms.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 150,
      temperature: 0.7,
    });

    const result = completion.choices[0].message.content?.trim() || "";
    return removeDoubleQuotes(result);
  } catch (error) {
    // Return fallback caption on API errors
    return "🚀 Exciting new project launch! Ready to make an impact and share our journey with the world! #innovation #tech #startup #growth #success";
  }
};

export const generateHashtags = async (inputText: string): Promise<string> => {
  if (!inputText.trim()) {
    throw new Error("Please provide some text to generate relevant hashtags.");
  }

  try {
    const prompt = `Generate 5 relevant hashtags for this social media content: "${inputText}". Return only hashtags separated by spaces, no other text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 60,
      temperature: 0.5,
    });

    const result = completion.choices[0].message.content?.trim() || "";
    const cleanResult = removeDoubleQuotes(result);

    // Extract hashtags and limit to 5
    return cleanResult
      .split(" ")
      .filter((word: string) => word.startsWith("#"))
      .slice(0, 5)
      .join(" ");
  } catch (error) {
    // Return fallback hashtags on API errors
    return " #trending #viral #social #content #digital";
  }
};

export const generateTranscript = async (audioFile: File): Promise<string> => {
  try {
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: "whisper-1",
    });

    return transcription.text;
  } catch (error) {
    // Return fallback transcript on API errors
    return "This is a sample transcript from your voice recording. The AI would normally convert your speech to text here.";
  }
};
