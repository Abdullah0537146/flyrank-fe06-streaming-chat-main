import { useCallback, useEffect, useRef, useState } from "react";

/** Distance (px) from the bottom that still counts as "at bottom". */
const BOTTOM_THRESHOLD = 48;

/**
 * Keeps a scroll container pinned to the bottom while new content streams
 * in, but stops the moment the user manually scrolls up — restoring it
 * only when they scroll back down or tap "Jump to latest".
 */
export function useAutoScroll<T extends HTMLElement>(dependency: unknown) {
  const containerRef = useRef<T | null>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const checkIsAtBottom = useCallback(() => {
    const el = containerRef.current;
    if (!el) return true;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    return distance <= BOTTOM_THRESHOLD;
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
    setIsAtBottom(true);
  }, []);

  // Track user-driven scrolling to decide whether auto-scroll should apply.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => setIsAtBottom(checkIsAtBottom());
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [checkIsAtBottom]);

  // Only auto-scroll on new content when the user was already at the bottom.
  useEffect(() => {
    if (isAtBottom) {
      scrollToBottom("auto");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dependency]);

  return { containerRef, isAtBottom, scrollToBottom };
}
