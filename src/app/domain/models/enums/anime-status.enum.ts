// Tracks the current broadcast state of an anime.
// String values match AniList's API exactly so the C# BFF can forward them without transformation.
export enum AnimeStatus {
  Finished = 'FINISHED',
  Releasing = 'RELEASING',
  NotYetReleased = 'NOT_YET_RELEASED',
  Cancelled = 'CANCELLED',
  Hiatus = 'HIATUS',
}
