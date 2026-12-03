import { Component, HostListener, inject, input, effect, signal } from '@angular/core';
import { Review, ReviewCategory, ReviewsService } from './reviews.service';

@Component({
  selector: 'app-review-list',
  template: `
    <section class="list">
      <h3>Recensioni</h3>
      @if (reviews().length === 0) {
        <p class="empty">Ancora nessuna recensione.</p>
      }
      @for (r of reviews(); track $index) {
        <article class="review">
          <div class="head">
            <strong>{{ r.name }}</strong>
            <span class="rating" [style.--p]="(r.rating / 5 * 100) + '%'">★★★★★</span>
            @if (!category()) {
              <span class="tag">{{ r.category }}</span>
            }
          </div>
          <div class="body">
            <p>{{ r.text }}</p>
            @if (r.photoUrl) {
              <div class="photo-wrap">
                <img class="photo" [src]="r.photoUrl" alt="Foto della recensione" (click)="zoomed.set(r.photoUrl)" />
              </div>
            }
          </div>
        </article>
      }
    </section>
    @if (zoomed()) {
      <div class="lightbox" (click)="zoomed.set(null)" (keydown.escape)="zoomed.set(null)">
        <img [src]="zoomed()" alt="Foto ingrandita" />
      </div>
    }
  `,
  styles: `
    .list { max-width: 700px; margin: 2rem auto; text-align: left; max-height: 480px; overflow-y: auto; padding-right: .5rem; }
    .review { padding: 1rem; border-bottom: 1px solid #f0dfe4; }
    .review p { margin: .4rem 0 0; }
    .head { display: flex; gap: .6rem; align-items: center; }
    .rating { background: linear-gradient(90deg, #f5a623 var(--p), #ddd var(--p)); -webkit-background-clip: text; background-clip: text; color: transparent; letter-spacing: 1px; }
    .tag { font-size: .75rem; background: #fce4ec; color: #c2185b; padding: .1rem .5rem; border-radius: 999px; text-transform: capitalize; }
    .body { display: flex; gap: 1rem; align-items: flex-start; justify-content: space-between; }
    .body p { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .photo-wrap { position: relative; width: 90px; height: 90px; flex-shrink: 0; margin: .4rem .6rem 0 0; }
    .photo-wrap::before { content: ''; position: absolute; inset: 0; background: rgba(194, 24, 91, .22); border-radius: 8px; transform: rotate(9deg); box-shadow: 0 4px 10px rgba(0, 0, 0, .18); }
    .photo { cursor: zoom-in; position: relative; width: 100%; height: 100%; border-radius: 8px; object-fit: cover; transform: rotate(3deg); box-shadow: 0 2px 6px rgba(0, 0, 0, .25); border: 3px solid #fff; box-sizing: border-box; }
    .lightbox { position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.8); display: flex; align-items: center; justify-content: center; cursor: zoom-out; animation: fade .2s ease-out; }
    .lightbox img { max-width: 92vw; max-height: 92vh; border-radius: 10px; box-shadow: 0 10px 40px rgba(0,0,0,.5); animation: zoom .25s ease-out; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes zoom { from { transform: scale(.8); } to { transform: scale(1); } }
    .empty { color: #888; }
  `
})
export class ReviewListComponent {
  private service = inject(ReviewsService);

  /** Se vuota (home) mostra tutte le recensioni. */
  category = input<ReviewCategory | null>(null);

  reviews = signal<Review[]>([]);
  zoomed = signal<string | null>(null);

  @HostListener('document:keydown.escape')
  closeZoom() { this.zoomed.set(null); }

  constructor() {
    effect(() => {
      this.service.list(this.category() ?? undefined).subscribe({
        next: r => this.reviews.set(r),
        error: () => this.reviews.set([])
      });
    });
  }
}
