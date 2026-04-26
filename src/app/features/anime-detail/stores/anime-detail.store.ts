import { computed, inject } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { pipe, switchMap, forkJoin } from 'rxjs';
import { Anime } from '@domain/models/anime.model';
import { Episode } from '@domain/models/episode.model';
import { AnimeApiService } from '@data/animecat-api/anime-api.service';

interface AnimeDetailState {
  anime: Anime | null;
  episodes: Episode[];
  isLoading: boolean;
  error: string | null;
}

const initialState: AnimeDetailState = {
  anime: null,
  episodes: [],
  isLoading: false,
  error: null,
};

export const AnimeDetailStore = signalStore(
  withState(initialState),

  withComputed((store) => ({
    // Total episodes from the episode list, not the anime metadata,
    // since the mock list may differ from the declared episode count.
    episodeCount: computed(() => store.episodes().length),
  })),

  withMethods((store, api = inject(AnimeApiService)) => ({
    // Loads anime detail and episode list in parallel to avoid a waterfall.
    loadDetail: rxMethod<number>(
      pipe(
        switchMap((id) => {
          patchState(store, { isLoading: true, error: null, anime: null, episodes: [] });
          return forkJoin({
            anime: api.getAnimeById(id),
            episodes: api.getEpisodes(id),
          }).pipe(
            tapResponse({
              next: ({ anime, episodes }) =>
                patchState(store, { anime, episodes, isLoading: false }),
              error: (err: Error) =>
                patchState(store, { error: err.message, isLoading: false }),
            })
          );
        })
      )
    ),
  }))
);
