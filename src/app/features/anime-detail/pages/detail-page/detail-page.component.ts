import { Component, inject, OnInit, input } from '@angular/core';
import { AnimeHeroComponent } from '../../components/anime-hero/anime-hero.component';
import { EpisodesListComponent } from '../../components/episodes-list/episodes-list.component';
import { AnimeDetailStore } from '../../stores/anime-detail.store';

@Component({
  selector: 'app-detail-page',
  imports: [AnimeHeroComponent, EpisodesListComponent],
  providers: [AnimeDetailStore],
  templateUrl: './detail-page.component.html',
})
export class DetailPageComponent implements OnInit {
  // Route param bound via withComponentInputBinding() configured in app.config.ts
  readonly id = input.required<string>();

  protected readonly store = inject(AnimeDetailStore);

  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.store.loadDetail(Number(this.id()));
  }
}
