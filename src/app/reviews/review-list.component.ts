import { Component, inject, input, effect, signal } from '@angular/core';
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
          <p>{{ r.text }}</p>
        </article>
      }
    </section>
  `,
  styles: `
    .list { max-width: 700px; margin: 2rem auto; text-align: left; max-height: 480px; overflow-y: auto; padding-right: .5rem; }
    .review { padding: 1rem; border-bottom: 1px solid #f0dfe4; }
    .review p { margin: .4rem 0 0; }
    .head { display: flex; gap: .6rem; align-items: center; }
    .rating { background: linear-gradient(90deg, #f5a623 var(--p), #ddd var(--p)); -webkit-background-clip: text; background-clip: text; color: transparent; letter-spacing: 1px; }
    .tag { font-size: .75rem; background: #fce4ec; color: #c2185b; padding: .1rem .5rem; border-radius: 999px; text-transform: capitalize; }
    .empty { color: #888; }
  `
})
export class ReviewListComponent {
  private service = inject(ReviewsService);

  /** Se vuota (home) mostra tutte le recensioni. */
  category = input<ReviewCategory | null>(null);

  reviews = signal<Review[]>([]);

  constructor() {
    effect(() => {
      this.service.list(this.category() ?? undefined).subscribe({
        next: r => this.reviews.set(r),
        error: () => this.reviews.set([])
      });
    });
  }
}
