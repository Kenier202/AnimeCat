import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Anime } from '@domain/models/anime.model';
import { Episode } from '@domain/models/episode.model';
import { PaginatedResponse } from '@shared/models/api-response.model';
import { TRENDING_MOCK } from './mocks/trending.mock';
import { POPULAR_MOCK } from './mocks/popular.mock';
import { ANIME_DETAIL_MOCK, EPISODES_MOCK } from './mocks/anime-detail.mock';

// Simulates network latency so loading states and skeleton cards are visible during development.
// Remove this constant and all .pipe(delay(...)) calls once the real BFF is connected.
const MOCK_DELAY_MS = 400;

// Single HTTP client for all anime-related BFF endpoints.
// All methods currently return mock data. Replacing `of(MOCK)` with `this.http.get(url)`
// is the only change needed per method when the C# backend is ready — no changes
// in stores, components, or routes are required.
@Injectable({ providedIn: 'root' })
export class AnimeApiService {
  getTrending(): Observable<Anime[]> {
    return of(TRENDING_MOCK).pipe(delay(MOCK_DELAY_MS));
  }

  getPopular(): Observable<Anime[]> {
    return of(POPULAR_MOCK).pipe(delay(MOCK_DELAY_MS));
  }

  getTopRated(): Observable<Anime[]> {
    // Merged and sorted client-side until the BFF exposes a dedicated top-rated endpoint.
    const topRated = [...TRENDING_MOCK, ...POPULAR_MOCK]
      .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
      .slice(0, 6);
    return of(topRated).pipe(delay(MOCK_DELAY_MS));
  }

  getSeasonal(): Observable<Anime[]> {
    const seasonal = TRENDING_MOCK.filter((a) => a.season === 'FALL');
    return of(seasonal).pipe(delay(MOCK_DELAY_MS));
  }

  getAnimeById(id: number): Observable<Anime> {
    const all = [...TRENDING_MOCK, ...POPULAR_MOCK];
    // Falls back to ANIME_DETAIL_MOCK when the id isn't found in the combined mock lists.
    const found = all.find((a) => a.id === id) ?? ANIME_DETAIL_MOCK;
    return of(found).pipe(delay(MOCK_DELAY_MS));
  }

  getEpisodes(_animeId: number): Observable<Episode[]> {
    return of(EPISODES_MOCK).pipe(delay(MOCK_DELAY_MS));
  }

  getAll(): Observable<Anime[]> {
    const all = [...TRENDING_MOCK, ...POPULAR_MOCK];
    const unique = all.filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i);
    return of(unique).pipe(delay(MOCK_DELAY_MS));
  }

  search(query: string, page = 1): Observable<PaginatedResponse<Anime>> {
    const all = [...TRENDING_MOCK, ...POPULAR_MOCK];
    const q = query.toLowerCase();
    // Searches both title and genres to match user expectations
    // (e.g. typing "action" should return action anime).
    const filtered = all.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.genres.some((g) => g.toLowerCase().includes(q))
    );
    return of({
      data: filtered,
      pageInfo: {
        total: filtered.length,
        perPage: 20,
        currentPage: page,
        lastPage: 1,
        hasNextPage: false,
      },
    }).pipe(delay(MOCK_DELAY_MS));
  }
}
