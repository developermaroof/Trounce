import { NextRequest } from "next/server";

// Free AI backend. Uses Groq (https://console.groq.com — free tier, OpenAI-compatible)
// when GROQ_API_KEY is set; otherwise falls back to deterministic mock output so
// the demo works without any third-party key.

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

async function groqChat(prompt: string, maxTokens: number): Promise<string | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: maxTokens,
        temperature: 0.7,
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return json.choices?.[0]?.message?.content?.trim() ?? null;
  } catch {
    return null;
  }
}

function mockCaption(input: string): string {
  const seed = input.trim() || "our latest update";
  const lines = [
    `✨ Big moment — ${seed}! We're shipping, we're learning, and we're grateful for everyone along for the ride.`,
    `🚀 ${seed} is here. Been a minute in the making and we couldn't be more excited to finally share it.`,
    `💡 Some days the work speaks for itself. Today is one of those: ${seed}.`,
  ];
  return lines[seed.length % lines.length];
}

function mockHashtags(input: string): string {
  const t = input.toLowerCase();
  const pool = [
    t.includes("launch") ? "#launchday" : "#newpost",
    t.includes("design") ? "#designlife" : "#creator",
    t.includes("ai") ? "#ai" : "#tech",
    "#growth",
    "#community",
  ];
  return pool.slice(0, 5).join(" ");
}

export async function aiHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "ai") return null;

  if (method === "POST" && path[1] === "caption") {
    const body = await request.json().catch(() => ({}));
    const input = String(body.text ?? "").trim();
    const prompt = `Write a creative, engaging social-media caption based on this content: "${input}". Include 1-2 relevant emojis. Keep it under 40 words. Return the caption only, no surrounding quotes.`;
    const generated = (await groqChat(prompt, 120)) ?? mockCaption(input);
    return Response.json({ data: { caption: generated.replace(/^"|"$/g, "") } });
  }

  if (method === "POST" && path[1] === "hashtags") {
    const body = await request.json().catch(() => ({}));
    const input = String(body.text ?? "").trim();
    const prompt = `Generate exactly 5 relevant hashtags for this social-media content: "${input}". Return only the hashtags separated by single spaces, no other text.`;
    const raw = (await groqChat(prompt, 60)) ?? mockHashtags(input);
    const hashtags = raw
      .split(/\s+/)
      .filter((w) => w.startsWith("#"))
      .slice(0, 5)
      .join(" ");
    return Response.json({ data: { hashtags: hashtags || mockHashtags(input) } });
  }

  if (method === "POST" && path[1] === "transcribe") {
    // Whisper isn't free on Groq; return a friendly placeholder so the feature
    // stays visible without a paid API.
    return Response.json({
      data: {
        transcript:
          "Voice-to-text isn't enabled in this demo build. In the production app your audio would be transcribed here automatically.",
      },
    });
  }

  return null;
}
