import type {
  ListenBrainzResponse,
  ListenBrainzTrack,
} from "@/types/listenbrainz";

interface RawTrackMetadata {
  track_name?: string;
  artist_name?: string;
  release_name?: string | null;
  additional_info?: {
    release_mbid?: string | null;
  };
  mbid_mapping?: {
    caa_id?: number | null;
    caa_release_mbid?: string | null;
    release_mbid?: string | null;
  };
}

interface RawListenBrainzListen {
  listened_at?: number;
  track_metadata?: RawTrackMetadata;
}

interface RawListenBrainzPayload {
  payload?: {
    playing_now?: boolean;
    listens?: RawListenBrainzListen[];
  };
}

const LISTENBRAINZ_API = "https://api.listenbrainz.org/1/user";

async function lookupFallbackCover(
  artist: string,
  track: string,
): Promise<string | undefined> {
  try {
    const query = encodeURIComponent(`${artist} ${track}`);
    const res = await fetch(
      `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`,
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(2500),
      },
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as {
      results?: Array<{ artworkUrl100?: string }>;
    };
    return data.results?.[0]?.artworkUrl100;
  } catch {
    return undefined;
  }
}

async function extractTrack(
  listen: RawListenBrainzListen | undefined,
): Promise<ListenBrainzTrack | undefined> {
  const meta = listen?.track_metadata;
  if (!meta?.track_name || !meta?.artist_name) {
    return undefined;
  }

  let coverUrl: string | undefined;
  const caaReleaseMbid = meta.mbid_mapping?.caa_release_mbid;
  const caaId = meta.mbid_mapping?.caa_id;
  const releaseMbid =
    meta.mbid_mapping?.release_mbid ?? meta.additional_info?.release_mbid;

  if (caaReleaseMbid && caaId != null) {
    coverUrl = `https://coverartarchive.org/release/${encodeURIComponent(caaReleaseMbid)}/${caaId}-250.jpg`;
  } else if (releaseMbid) {
    coverUrl = `https://coverartarchive.org/release/${encodeURIComponent(releaseMbid)}/front-250`;
  } else {
    coverUrl = await lookupFallbackCover(meta.artist_name, meta.track_name);
  }

  return {
    name: meta.track_name,
    artist: meta.artist_name,
    release: meta.release_name ?? undefined,
    listenedAt: listen?.listened_at,
    coverUrl,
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
  const currentTrack = await extractTrack(playingNowData?.payload?.listens?.[0]);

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
  const recentTrack = await extractTrack(recentData?.payload?.listens?.[0]);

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
