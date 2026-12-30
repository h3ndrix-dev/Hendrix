"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./share-article-button.module.css";

type ShareArticleButtonProps = {
  title: string;
  description: string;
  canonicalUrl?: string;
};

type ToastState = {
  message: string;
  visible: boolean;
};

function copyTextWithFallback(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";

  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  document.body.appendChild(textarea);

  try {
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
    previousFocus?.focus();
  }
}

async function copyUrlToClipboard(url: string): Promise<boolean> {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return copyTextWithFallback(url);
    }
  }

  return copyTextWithFallback(url);
}

export default function ShareArticleButton({
  title,
  description,
  canonicalUrl,
}: ShareArticleButtonProps) {
  const [toast, setToast] = useState<ToastState>({
    message: "",
    visible: false,
  });
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function showToast(message: string) {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
    }

    setToast({ message, visible: true });

    timerRef.current = window.setTimeout(() => {
      setToast((current) => ({ ...current, visible: false }));
      timerRef.current = undefined;
    }, 2600);
  }

  async function handleShare() {
    const shareUrl = canonicalUrl ?? window.location.href;
    const shareData: ShareData = {
      title,
      text: description,
      url: shareUrl,
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      const canNativeShare =
        typeof navigator.canShare !== "function" ||
        navigator.canShare(shareData);

      if (canNativeShare) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") {
            return;
          }
        }
      }
    }

    const copied = await copyUrlToClipboard(shareUrl);
    showToast(copied ? "Link copied!" : "Unable to copy link.");
  }

  return (
    <div className={styles.shareContainer}>
      <button
        type="button"
        className={styles.shareButton}
        onClick={handleShare}
        aria-label={`Share article: ${title}`}
      >
        <svg
          className={styles.shareIcon}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
          <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
        </svg>
        <span>Share</span>
      </button>

      <div
        className={`${styles.toast} ${toast.visible ? styles.toastVisible : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast.message}
      </div>
    </div>
  );
}
