"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_EMAIL } from "@/data/portfolio";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_EMAIL);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = SITE_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${SITE_EMAIL}`}
      className="group inline-flex cursor-pointer items-center gap-2 rounded border border-line-strong bg-surface/60 px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
    >
      <span>{SITE_EMAIL}</span>
      <span className="text-muted transition-colors group-hover:text-accent">
        ·
      </span>
      <span
        aria-live="polite"
        className={copied ? "text-accent" : "text-muted group-hover:text-accent"}
      >
        {copied ? "copied" : "copy"}
      </span>
    </button>
  );
}
