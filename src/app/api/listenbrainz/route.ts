import type {
  ListenBrainzResponse,
  ListenBrainzTrack,
} from "@/types/listenbrainz";

interface RawListenBrainzListen {
  listened_at?: number;
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
    release_name?: string | null;
  };
}

interface RawListenBrainzPayload {
  payload?: {
    playing_now?: boolean;
    listens?: RawListenBrainzListen[];
  };
}

const LISTENBRAINZ_API = "https://api.listenbrainz.org/1/user";

function extractTrack(
  listen: RawListenBrainzListen | undefined,
): ListenBrainzTrack | undefined {
  const meta = listen?.track_metadata;
  if (!meta?.track_name || !meta?.artist_name) {
    return undefined;
  }

  return {
    name: meta.track_name,
    artist: meta.artist_name,
    release: meta.release_name ?? undefined,
    listenedAt: listen?.listened_at,
  };
}

async function fetchListenBrainz(url: string): Promise<RawListenBrainzPayload | null> {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "User-Agent": "adityapaul26-portfolio/1.0",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) {
      return null;
    }

    return (await res.json()) as RawListenBrainzPayload;
  } catch {
    return null;
  }
}

function jsonResponse(body: ListenBrainzResponse) {
  return Response.json(body, {
    headers: {
      "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30",
    },
  });
}

export async function GET() {
  const username = (process.env.LISTENBRAINZ_USERNAME ?? "lightangel26").trim();
  const encodedUser = encodeURIComponent(username);
  const profileUrl = `https://listenbrainz.org/user/${encodedUser}/`;

  const playingNowData = await fetchListenBrainz(
    `${LISTENBRAINZ_API}/${encodedUser}/playing-now`,
  );
  const currentTrack = extractTrack(playingNowData?.payload?.listens?.[0]);

  if (currentTrack) {
    return jsonResponse({
      status: "playing",
      username,
      profileUrl,
      track: currentTrack,
    });
  }

  const recentData = await fetchListenBrainz(
    `${LISTENBRAINZ_API}/${encodedUser}/listens?count=1`,
  );
  const recentTrack = extractTrack(recentData?.payload?.listens?.[0]);

  if (recentTrack) {
    return jsonResponse({
      status: "recent",
      username,
      profileUrl,
      track: recentTrack,
    });
  }

  return jsonResponse({
    status: "idle",
    username,
    profileUrl,
  });
}
