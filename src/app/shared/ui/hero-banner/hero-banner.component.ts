import { Component, input, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Anime } from '@domain/models/anime.model';

@Component({
  selector: 'app-hero-banner',
  templateUrl: './hero-banner.component.html',
})
export class HeroBannerComponent implements OnInit, OnDestroy {
  animes = input.required<Anime[]>();

  protected currentIndex = signal(0);
  protected current = computed(() => this.animes()[this.currentIndex()] ?? this.animes()[0]);

  private autoplayTimer: ReturnType<typeof setInterval> | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  protected goTo(index: number): void {
    this.currentIndex.set(index);
    this.restartAutoplay();
  }

  protected prev(): void {
    const len = this.animes().length;
    this.currentIndex.update((i) => (i - 1 + len) % len);
    this.restartAutoplay();
  }

  protected next(): void {
    const len = this.animes().length;
    this.currentIndex.update((i) => (i + 1) % len);
    this.restartAutoplay();
  }

  protected onWatch(): void {
    this.router.navigate(['/anime', this.current().id]);
  }

  protected get truncatedDescription(): string {
    const desc = this.current().description;
    return desc.length > 200 ? desc.slice(0, 200) + '…' : desc;
  }

  protected onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  private startAutoplay(): void {
    this.autoplayTimer = setInterval(() => {
      const len = this.animes().length;
      if (len > 1) this.currentIndex.update((i) => (i + 1) % len);
    }, 6000);
  }

  private stopAutoplay(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }

  private restartAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }
}
