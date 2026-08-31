"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ChatMessage } from "@/components/ChatMessage";
import { ThinkingIndicator } from "@/components/ThinkingIndicator";
import { JumpToLatest } from "@/components/JumpToLatest";
import { ChatInputBar } from "@/components/ChatInputBar";
import { useAutoScroll } from "@/lib/useAutoScroll";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, stop, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (err) => {
      console.error("Chat error:", err);
    },
  });

  // 1. Page load hone par localStorage se purani chat load karna
  useEffect(() => {
    const savedMessages = localStorage.getItem('flyrank_chat_history');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error("Failed to parse chat history", e);
      }
    }
  }, [setMessages]);

  // 2. Jab bhi messages update hon, unhe localStorage me save karna
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('flyrank_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  const isStreaming = status === "streaming" || status === "submitted";

  const lastMessage = messages[messages.length - 1];
  const lastMessageText =
    lastMessage?.parts
      ?.filter((p) => p.type === "text")
      .map((p) => p.text)
      .join("") ?? "";

  const isThinking =
    isStreaming &&
    (!lastMessage ||
      lastMessage.role === "user" ||
      (lastMessage.role === "assistant" && lastMessageText.length === 0));

  const { containerRef, isAtBottom, scrollToBottom } = useAutoScroll<HTMLDivElement>(
    [messages.length, lastMessageText]
  );

  // Chat Clear karne ka function
  const handleClearChat = () => {
    localStorage.removeItem('flyrank_chat_history');
    setMessages([]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isStreaming) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <main className="mx-auto flex h-dvh max-w-3xl flex-col bg-white">
      <header className="flex items-center justify-between border-b border-surface-border px-4 py-3 sm:px-6">
        <div>
          <h1 className="text-sm font-semibold text-ink">Streaming AI Chat</h1>
          <p className="text-xs text-ink-muted">FE-06 · FlyRank AI Internship</p>
        </div>

        {/* Clear Chat Button */}
        <button
          onClick={handleClearChat}
          className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition font-medium"
        >
          Clear Chat
        </button>
      </header>

      {error && (
        <div className="border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700 sm:px-6">
          {error.message ||
            "Something went wrong talking to the model. Check your API key and quota."}
        </div>
      )}

      <div className="relative flex-1 overflow-hidden">
        <div
          ref={containerRef}
          className="scroll-thin flex h-full flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-6"
        >
          {messages.length === 0 && !isStreaming && (
            <div className="m-auto max-w-sm text-center text-sm text-ink-muted">
              Ask anything. Responses stream in token by token, and you can stop
              generation at any time.
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {isThinking && <ThinkingIndicator />}
        </div>

        {!isAtBottom && (
          <JumpToLatest onClick={() => scrollToBottom("smooth")} />
        )}
      </div>

      <ChatInputBar
        input={input}
        onInputChange={setInput}
        onSubmit={handleSubmit}
        isStreaming={isStreaming}
        onStop={stop}
      />
    </main>
  );
}