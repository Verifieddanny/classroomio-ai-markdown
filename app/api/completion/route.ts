import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

export const runtime = "edge";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamText({
    model: anthropic("claude-haiku-4-5-20251001"),
    system:
      "You are a helpful AI writing assistant. Generate well-structured markdown content based on the user's prompt. Use headings, lists, code blocks, and other markdown formatting where appropriate.",
    prompt,
  });

  return result.toTextStreamResponse();
}
