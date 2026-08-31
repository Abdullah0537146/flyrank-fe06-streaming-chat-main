"use client";

import { useState } from "react";
import type { UIMessage } from "ai";

function getMessageText(message: UIMessage): string {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

export function ChatMessage({ message }: { message: UIMessage }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const text = getMessageText(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div
      className={`flex flex-col w-full animate-fadeIn ${
        isUser ? "items-end" : "items-start"
      } my-2`}
    >
      {/* Message Bubble */}
      <div
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[15px] leading-relaxed sm:max-w-[75%] ${
          isUser
            ? "rounded-br-sm bg-accent text-white"
            : "rounded-bl-sm border border-surface-border bg-surface-subtle text-ink"
        }`}
      >
        {text}
      </div>

      {/* Copy Button - Message Bubble ke bilkul bahir neeche */}
      {!isUser && (
        <button
          onClick={handleCopy}
          className="mt-1 ml-1 flex items-center gap-1.5 rounded-md bg-gray-100 hover:bg-gray-200 px-2 py-1 text-xs font-medium text-gray-600 transition border border-gray-200 shadow-xs"
          title="Copy message"
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              <span className="text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              <span>Copy</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}