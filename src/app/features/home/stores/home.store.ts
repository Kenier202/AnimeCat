import { computed, inject } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { pipe, switchMap, tap } from 'rxjs';
import { Anime } from '@domain/models/anime.model';
import { AnimeApiService } from '@data/animecat-api/anime-api.service';

// Shape of the home page state. Each rail is independent so they can load in parallel.
interface HomeState {
  trending: Anime[];
  popular: Anime[];
  topRated: Anime[];
  seasonal: Anime[];
  heroAnime: Anime | null; // First item from trending — drives the full-width hero banner
  isLoading: boolean;
  error: string | null;
}

const initialState: HomeState = {
  trending: [],
  popular: [],
  topRated: [],
  seasonal: [],
  heroAnime: null,
  isLoading: false,
  error: null,
};

// NgRx Signal Store for the home page.
// Replaces a traditional service+facade pattern: state, computed values,
// and async methods all live in one place, and every field is a reactive signal.
export const HomeStore = signalStore(
  withState(initialState),

  withComputed((store) => ({
    hasContent: computed(() => store.trending().length > 0),
    heroAnimes: computed(() => store.trending().slice(0, 5)),
  })),

  withMethods((store, animeApi = inject(AnimeApiService)) => ({
    // rxMethod wraps an Observable pipeline into a signal-store-aware method.
    // switchMap cancels any in-flight request if the method is called again before it resolves.
    loadTrending: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() =>
          animeApi.getTrending().pipe(
            tapResponse({
              next: (trending) =>
                patchState(store, {
                  trending,
                  heroAnime: trending[0] ?? null,
                  isLoading: false,
                }),
              error: (err: Error) =>
                patchState(store, { error: err.message, isLoading: false }),
            })
          )
        )
      )
    ),

    loadPopular: rxMethod<void>(
      pipe(
        switchMap(() =>
          animeApi.getPopular().pipe(
            tapResponse({
              next: (popular) => patchState(store, { popular }),
              error: (err: Error) => patchState(store, { error: err.message }),
            })
          )
        )
      )
    ),

    loadTopRated: rxMethod<void>(
      pipe(
        switchMap(() =>
          animeApi.getTopRated().pipe(
            tapResponse({
              next: (topRated) => patchState(store, { topRated }),
              error: (err: Error) => patchState(store, { error: err.message }),
            })
          )
        )
      )
    ),

    loadSeasonal: rxMethod<void>(
      pipe(
        switchMap(() =>
          animeApi.getSeasonal().pipe(
            tapResponse({
              next: (seasonal) => patchState(store, { seasonal }),
              error: (err: Error) => patchState(store, { error: err.message }),
            })
          )
        )
      )
    ),
  }))
);
