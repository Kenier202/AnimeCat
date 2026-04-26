// Production format of the anime.
// String values match AniList's API to keep BFF mapping trivial.
// OVA = Original Video Animation (physical release), ONA = Original Net Animation (streaming-first).
export enum AnimeFormat {
  TV = 'TV',
  Movie = 'MOVIE',
  OVA = 'OVA',
  ONA = 'ONA',
  Special = 'SPECIAL',
  Music = 'MUSIC',
}
