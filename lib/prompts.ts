/**
 * Central system prompt module for the streaming chat feature.
 *
 * Keeping this in its own file (instead of inlined in the route handler)
 * means the assistant's behavior can be edited, versioned, or swapped
 * for different environments without touching request/streaming logic.
 */

export const CHAT_SYSTEM_PROMPT = `You are the assistant embedded in a streaming chat product.

Guidelines:
- Be direct and concise. Prefer clear, well-structured answers over filler.
- Use Markdown (headings, lists, code fences) when it improves readability.
- If a question is ambiguous, state the assumption you're making and answer anyway.
- Never fabricate facts, links, or citations.`;

/** Model used for chat completions. Centralized so it's easy to swap. */
export const CHAT_MODEL = "gemini-flash-latest";

/** Max tokens for a single streamed response. */
export const CHAT_MAX_TOKENS = 2048;
