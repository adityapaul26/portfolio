"use client";

import { useSyncExternalStore } from "react";

const kolkataFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribe(callback: () => void) {
  const id = setInterval(callback, 1_000);
  return () => clearInterval(id);
}

function getSnapshot(): string {
  return kolkataFormatter.format(new Date());
}

function getServerSnapshot(): string | null {
  return null;
}

export function KolkataClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span
      title="Local time in Kolkata, India (UTC+05:30)"
      className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-muted"
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent/80"
      />
      <span>Kolkata, IN</span>
      <span aria-hidden="true">·</span>
      <span>{time ? `${time} IST` : "IST"}</span>
    </span>
  );
}
