import { google } from "@ai-sdk/google";
import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { CHAT_MAX_TOKENS, CHAT_MODEL, CHAT_SYSTEM_PROMPT } from "@/lib/prompts";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google(CHAT_MODEL),
    system: CHAT_SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: CHAT_MAX_TOKENS,
    onError: (event) => {
      console.error("streamText error:", event.error);
    },
  });

  return result.toUIMessageStreamResponse();
}