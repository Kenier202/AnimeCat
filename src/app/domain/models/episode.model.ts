// Represents a single episode of an anime.
// Most fields are nullable because AniList often lacks this data,
// especially for older titles or series currently airing.
export interface Episode {
  id: number;
  number: number;
  title: string | null;
  thumbnail: string | null;
  duration: number | null; // Minutes
  airDate: string | null;  // ISO 8601 format: "YYYY-MM-DD"
  overview: string | null;
}
