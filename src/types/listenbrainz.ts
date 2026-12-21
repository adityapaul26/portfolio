export type ListenBrainzStatus = "playing" | "recent" | "idle";

export interface ListenBrainzTrack {
  name: string;
  artist: string;
  release?: string;
  listenedAt?: number;
  coverUrl?: string;
}

export interface ListenBrainzResponse {
  status: ListenBrainzStatus;
  username: string;
  profileUrl: string;
  track?: ListenBrainzTrack;
}
