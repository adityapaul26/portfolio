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
      className="group inline-flex cursor-pointer items-center gap-2 rounded border border-[#30363d] bg-[#161b22]/60 px-3 py-1.5 font-mono text-xs text-[#cdd6f4] transition-colors hover:border-[#89b4fa] hover:text-[#89b4fa] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
    >
      <span>{SITE_EMAIL}</span>
      <span className="text-[#a6adc8] transition-colors group-hover:text-[#89b4fa]">
        ·
      </span>
      <span
        aria-live="polite"
        className={copied ? "text-[#89b4fa]" : "text-[#a6adc8] group-hover:text-[#89b4fa]"}
      >
        {copied ? "copied" : "copy"}
      </span>
    </button>
  );
}
