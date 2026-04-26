import { Anime } from '@domain/models/anime.model';
import { Episode } from '@domain/models/episode.model';
import { AnimeFormat } from '@domain/models/enums/anime-format.enum';
import { AnimeStatus } from '@domain/models/enums/anime-status.enum';

export const ANIME_DETAIL_MOCK: Anime = {
  id: 1,
  title: 'Frieren: Beyond Journey\'s End',
  titleEnglish: 'Frieren: Beyond Journey\'s End',
  titleJapanese: '葬送のフリーレン',
  coverImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-gHPJLHbFBPp2.jpg',
  bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-GmCOuEKfJFCx.jpg',
  description: 'The adventure is over but life goes on for an elf mage just beginning to learn what living is all about. Elf mage Frieren and her courageous fellow adventurers have defeated the Demon King and brought peace to the land. But Frieren will long outlive the rest of her former party. How will she come to understand what life means to the people around her?',
  status: AnimeStatus.Finished,
  format: AnimeFormat.TV,
  episodes: 28,
  duration: 24,
  score: 91,
  popularity: 285000,
  genres: ['Adventure', 'Drama', 'Fantasy'],
  year: 2023,
  season: 'FALL',
  studios: ['Madhouse'],
  isAdult: false,
  trailer: 'https://www.youtube.com/watch?v=2KMgRaHjGSw',
  source: 'MANGA',
};

export const EPISODES_MOCK: Episode[] = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  title: [
    'The Journey\'s End',
    'Those Who Remain',
    'Killing Magic',
    'The Land Where Souls Rest',
    'The Last Farewell',
    'Resolve of the Brave',
    'The Value of Life',
    'The Powerful',
    'Memories of the Journey',
    'Ghosts in the Ruins',
  ][i] ?? `Episode ${i + 1}`,
  thumbnail: null,
  duration: 24,
  airDate: `2023-${String(9 + Math.floor(i / 4)).padStart(2, '0')}-${String(1 + (i % 4) * 7).padStart(2, '0')}`,
  overview: null,
}));