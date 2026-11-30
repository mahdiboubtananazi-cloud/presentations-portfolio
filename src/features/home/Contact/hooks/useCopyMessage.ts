import { useCallback, useEffect, useState, type RefObject } from "react";

export type CopyStatus = "idle" | "copied" | "manual";

/**
 * Copies the request message, or selects it for manual copying when the
 * Clipboard API is missing (plain http, some in-app browsers) or refuses.
 */
export function useCopyMessage(
  message: string,
  textareaRef: RefObject<HTMLTextAreaElement | null>
) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    setStatus("idle");
  }, [message]);

  const copy = useCallback(async () => {
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        window.isSecureContext
      ) {
        await navigator.clipboard.writeText(message);
        setStatus("copied");
        return;
      }
    } catch {
      // The API exists but refused: permissions, an unfocused document, or a
      // platform that blocks it. Fall back to selecting the text.
    }

    const element = textareaRef.current;
    if (element) {
      element.focus();
      element.select();
      element.setSelectionRange(0, message.length);
    }

    setStatus("manual");
  }, [message, textareaRef]);

  return { status, copy };
}
