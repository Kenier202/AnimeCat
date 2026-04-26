import { Component, inject, OnInit } from '@angular/core';
import { HeroBannerComponent } from '@shared/ui/hero-banner/hero-banner.component';
import { HorizontalRailComponent } from '@shared/ui/horizontal-rail/horizontal-rail.component';
import { HomeStore } from '../../stores/home.store';

@Component({
  selector: 'app-home-page',
  imports: [HeroBannerComponent, HorizontalRailComponent],
  // HomeStore is provided at component level (not root) so its state is
  // created fresh each time the user navigates to home and destroyed when they leave.
  providers: [HomeStore],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent implements OnInit {
  protected readonly store = inject(HomeStore);

  ngOnInit(): void {
    // All four rails kick off in parallel — no waterfall loading.
    this.store.loadTrending();
    this.store.loadPopular();
    this.store.loadTopRated();
    this.store.loadSeasonal();
  }
}
