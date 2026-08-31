# FE-06 — Streaming AI Chat Interface

Next.js (App Router) + Tailwind CSS. Model: Google Gemini via `@ai-sdk/google`,
`ai` v7 (transport-based `useChat`).

## Setup

```bash
npm install
```

Create `.env.local` in the project root:

```
GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-key-here
```

Get a key at https://aistudio.google.com/apikey — Gemini's free tier is
generally usable without adding billing, unlike Claude's evaluation-access
workspace.

```bash
npm run dev
```

Open `http://localhost:3000` — it redirects to `/chat`.

## Pinned versions (important)

```
"@ai-sdk/google": "4.0.12"
"@ai-sdk/react":  "4.0.40"
"ai":             "7.0.48"
```

These are pinned **exactly**, not with `^`. The AI SDK ecosystem moves fast
and breaking changes land inside "minor" releases — a loose range is what
caused the earlier silent-failure bug. Don't `npm update` these without
re-checking the migration guide at ai-sdk.dev/docs/migration-guides.

## Where each requirement lives

| Requirement | File |
|---|---|
| Route handler, streaming via SDK | `app/api/chat/route.ts` |
| System prompt / model config, isolated | `lib/prompts.ts` |
| Client chat UI, `useChat` streaming | `app/chat/page.tsx` |
| Thinking indicator (pre-first-token) | `components/ThinkingIndicator.tsx` |
| Distinct message bubbles | `components/ChatMessage.tsx` |
| Stop button + state recovery | `components/ChatInputBar.tsx` (`stop()` from `useChat`) |
| Smart auto-scroll + "Jump to latest" | `lib/useAutoScroll.ts`, `components/JumpToLatest.tsx` |

## v7 API notes (differs from most tutorials still showing v4)

- `useChat` no longer owns `input`/`handleSubmit`. `app/chat/page.tsx` keeps
  `input` in its own `useState` and calls `sendMessage({ text })`.
- Messages are `{ id, role, parts: [...] }`, not `{ content: string }`.
  `ChatMessage.tsx` joins `parts.filter(p => p.type === 'text')`.
- Route handler: incoming `messages` are `UIMessage[]` and must be converted
  with `convertToModelMessages()` before `streamText`. The response uses
  `result.toUIMessageStreamResponse()`, not the old `toDataStreamResponse()`.

## Debugging a blank/empty response

If the terminal shows `POST /api/chat 200` but nothing renders:

1. Open the browser console — the `onError` handlers in both
   `app/chat/page.tsx` and `app/api/chat/route.ts` log the real failure
   (bad key, quota exceeded, safety block) instead of failing silently.
2. Check the red error banner that now renders at the top of `/chat`.
3. Confirm `GOOGLE_GENERATIVE_AI_API_KEY` is in `.env.local` (not
   `.env.local.example`) and you restarted `npm run dev` after adding it —
   Next.js only reads env files at server start.

## How the stop button avoids state bugs

`stop()` aborts the in-flight request but doesn't clear `messages`. Whatever
text already streamed in stays on screen, `status` flips back to `ready` so
the textarea re-enables automatically, and the next `sendMessage` call
appends cleanly.

## How auto-scroll stays "smart"

`useAutoScroll` (`lib/useAutoScroll.ts`) tracks whether the user is within
~48px of the bottom. New tokens only force a scroll while that's true. Scroll
up manually and a floating **Jump to latest** button appears.

## Not included (assignment stretch goals)

`app/globals.css` respects `prefers-reduced-motion`. Not wired up:
conversation persistence across reloads, and the five-state button pattern
from "Buttons with a Brain." Ask if you want either added.
