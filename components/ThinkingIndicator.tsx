export function ThinkingIndicator() {
  return (
    <div className="flex w-full justify-start animate-fadeIn">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-surface-border bg-surface-subtle px-4 py-3">
        <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-ink-muted [animation-delay:0ms]" />
        <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-ink-muted [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-ink-muted [animation-delay:300ms]" />
      </div>
    </div>
  );
}
