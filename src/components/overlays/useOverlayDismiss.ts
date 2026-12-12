"use client";

import { useEffect, useRef } from "react";

interface UseOverlayDismissOptions {
  open: boolean;
  onDismiss: () => void;
  lockScroll?: boolean;
}

/**
 * Registers Escape-key dismissal and optional body scroll locking while an
 * overlay dialog, drawer, or mobile menu is mounted and open.
 */
export function useOverlayDismiss({
  open,
  onDismiss,
  lockScroll = true,
}: UseOverlayDismissOptions) {
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onDismissRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    if (!lockScroll) {
      return () => window.removeEventListener("keydown", onKeyDown);
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [open, lockScroll]);
}
