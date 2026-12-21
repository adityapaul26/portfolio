"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ListenBrainzResponse } from "@/types/listenbrainz";

const POLL_INTERVAL_MS = 30_000;

function formatRelativeTime(unixSeconds: number): string {
  const diffSeconds = Math.max(0, Math.floor(Date.now() / 1000) - unixSeconds);
  if (diffSeconds < 60) return "just now";
  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function NowPlayingBox() {
  const [data, setData] = useState<ListenBrainzResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let controller = new AbortController();

    async function load() {
      controller.abort();
      controller = new AbortController();

      try {
        const res = await fetch("/api/listenbrainz", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = (await res.json()) as ListenBrainzResponse;
        if (active) {
          setData(json);
        }
      } catch {
        // Ignore abort and transient network errors
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        load();
      }
    }, POLL_INTERVAL_MS);

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        load();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      active = false;
      controller.abort();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const isPlaying = data?.status === "playing";
  const hasTrack = Boolean(data?.track);
  const coverUrl = data?.track?.coverUrl;
  const showCover = Boolean(coverUrl && failedCoverUrl !== coverUrl);
  const statusLabel = isPlaying
    ? "listening now"
    : data?.status === "recent" && data.track?.listenedAt
      ? `last played · ${formatRelativeTime(data.track.listenedAt)}`
      : data?.status === "recent"
        ? "last played"
        : "not listening";

  return (
    <aside
      aria-label="ListenBrainz music status"
      className="mt-10 w-full lg:fixed lg:bottom-5 lg:left-5 lg:z-40 lg:mt-0 lg:w-68"
    >
      <a
        href={data?.profileUrl ?? "https://listenbrainz.org/user/lightangel26/"}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded border border-[#21262d] bg-[#0d1117]/95 px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-150 hover:border-[#30363d] hover:bg-[#161b22]/85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            {isPlaying ? (
              <span
                aria-hidden="true"
                className="flex h-3 items-end gap-[2px]"
              >
                <span className="w-[2px] animate-[eq-bar_0.9s_ease-in-out_infinite] rounded-full bg-[#89b4fa] motion-reduce:animate-none" />
                <span className="w-[2px] animate-[eq-bar_0.7s_ease-in-out_0.2s_infinite] rounded-full bg-[#89b4fa] motion-reduce:animate-none" />
                <span className="w-[2px] animate-[eq-bar_1.1s_ease-in-out_0.4s_infinite] rounded-full bg-[#89b4fa] motion-reduce:animate-none" />
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#a6adc8]/60"
              />
            )}
            <span
              className={`truncate ${isPlaying ? "text-[#89b4fa]" : "text-[#a6adc8]"}`}
            >
              {loading ? "syncing..." : statusLabel}
            </span>
          </div>

          <span className="shrink-0 text-[#a6adc8] transition-colors group-hover:text-[#89b4fa]">
            lb ↗
          </span>
        </div>

        {loading ? (
          <div className="mt-2 flex items-center gap-2.5" aria-hidden="true">
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-sm bg-[#21262d]" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="h-3.5 w-3/4 animate-pulse rounded bg-[#21262d]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-[#21262d]" />
            </div>
          </div>
        ) : hasTrack && data?.track ? (
          <div className="mt-2 flex items-center gap-2.5">
            <div
              className={`relative h-10 w-10 shrink-0 overflow-hidden border bg-[#161b22] transition-all duration-300 ${
                isPlaying
                  ? "animate-[spin_6s_linear_infinite] rounded-full border-[#30363d] ring-1 ring-inset ring-white/15 motion-reduce:animate-none"
                  : "rounded-sm border-[#21262d]"
              }`}
            >
              {showCover && coverUrl ? (
                <Image
                  src={coverUrl}
                  alt={`${data.track.name} cover`}
                  width={40}
                  height={40}
                  unoptimized
                  onError={() => setFailedCoverUrl(coverUrl)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center text-[#a6adc8]/60"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M12 2.5v7.25a2.25 2.25 0 1 1-1.5-2.122V5.02l-5 1.11v4.62a2.25 2.25 0 1 1-1.5-2.122V4.5a.75.75 0 0 1 .588-.732l6.5-1.445A.75.75 0 0 1 12 2.5Z" />
                  </svg>
                </div>
              )}

              {isPlaying && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 m-auto h-2.5 w-2.5 rounded-full border border-[#30363d] bg-[#0d1117] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p
                title={data.track.name}
                className="truncate text-xs font-medium text-[#cdd6f4] transition-colors group-hover:text-[#89b4fa]"
              >
                {data.track.name}
              </p>
              <p
                title={
                  data.track.release
                    ? `${data.track.artist} — ${data.track.release}`
                    : data.track.artist
                }
                className="truncate text-[11px] text-[#a6adc8]"
              >
                {data.track.artist}
                {data.track.release ? ` · ${data.track.release}` : ""}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-1.5 truncate text-xs text-[#a6adc8]">
            {data?.username ?? "lightangel26"} · offline
          </p>
        )}
      </a>
    </aside>
  );
}
