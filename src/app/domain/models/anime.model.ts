import { AnimeFormat } from './enums/anime-format.enum';
import { AnimeStatus } from './enums/anime-status.enum';

// The unified Anime model for the entire frontend.
// This interface is the contract the C# BFF must satisfy — design decisions made here
// drive what the backend needs to return, preventing front/back mismatches.
// Nullable fields reflect data AniList may not have for every title.
export interface Anime {
  id: number;
  title: string;              // Primary title (romaji by default in AniList)
  titleEnglish: string | null;
  titleJapanese: string | null;
  coverImage: string;
  bannerImage: string | null; // Not all anime have a wide banner image
  description: string;
  status: AnimeStatus;
  format: AnimeFormat;
  episodes: number | null;    // null when still airing and total count is unknown
  duration: number | null;    // Minutes per episode
  score: number | null;       // 0–100 scale (AniList uses 0–100, not 0–10)
  popularity: number;         // Number of AniList users who have it in their list
  genres: string[];
  year: number | null;
  season: 'WINTER' | 'SPRING' | 'SUMMER' | 'FALL' | null;
  studios: string[];
  isAdult: boolean;
  trailer: string | null;     // YouTube URL when available
  source: string | null;      // MANGA, ORIGINAL, LIGHT_NOVEL, VISUAL_NOVEL, etc.
}
