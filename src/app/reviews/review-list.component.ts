import { ChangeDetectionStrategy, Component, HostListener, inject, input, effect, signal } from '@angular/core';
import { Review, ReviewCategory, ReviewsService } from './reviews.service';

@Component({
  selector: 'app-review-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
          @if (r.text || r.photoUrl) {
            <div class="body">
              @if (r.text) {
                <p>{{ r.text }}</p>
              }
              @if (r.photoUrl) {
                <div class="photo-wrap">
                  <img class="photo" [src]="r.photoUrl" alt="Foto della recensione" loading="lazy" decoding="async" (click)="zoomed.set(r.photoUrl)" />
                </div>
              }
            </div>
          }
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
    .list {
      max-width: 700px; margin: 2rem auto; text-align: left;
      max-height: 510px; overflow-y: auto; padding: 1.4rem 1.5rem;
      background: var(--ivory-surface); border: 1px solid var(--ivory-border);
      border-radius: 18px; box-shadow: 0 8px 24px rgba(39, 28, 33, .07);
      contain: content;
    }
    @media (max-width: 800px) { .list { max-height: none; overflow-y: visible; } }
    h3 {
      margin: 0 0 .8rem; color: var(--velvet); font-size: 1.25rem;
      padding-bottom: .5rem; border-bottom: 1.5px solid transparent;
      border-image: linear-gradient(90deg, #d4a373, #f48fb1 40%, transparent 90%) 1;
    }
    .review { padding: .95rem .2rem; border-bottom: 1px solid #efe3e6; }
    .review:last-child { border-bottom: 0; }
    .review p { margin: .4rem 0 0; color: var(--text-muted); line-height: 1.5; }
    .head { display: flex; flex-wrap: wrap; gap: .6rem; align-items: center; }
    .head strong { color: var(--velvet); }
    .rating { background: linear-gradient(90deg, #d99b4e var(--p), #dfd5d8 var(--p)); -webkit-background-clip: text; background-clip: text; color: transparent; letter-spacing: 1px; }
    .tag {
      font-size: .73rem; background: var(--velvet-grad); color: #f7dfe6;
      border: 1px solid rgba(232, 195, 158, .45);
      padding: .14rem .6rem; border-radius: 999px; text-transform: capitalize; letter-spacing: .02em;
    }
    .body { display: flex; gap: 1rem; align-items: flex-start; justify-content: space-between; }
    .body p { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .photo-wrap { position: relative; width: 90px; height: 90px; flex-shrink: 0; margin: .4rem .6rem 0 0; }
    .photo-wrap::before { content: ''; position: absolute; inset: 0; background: var(--velvet-grad); border: 1px solid rgba(232,195,158,.45); border-radius: 8px; transform: rotate(9deg); box-shadow: 0 4px 10px rgba(35, 25, 29, .24); }
    .photo { cursor: zoom-in; position: relative; width: 100%; height: 100%; border-radius: 8px; object-fit: cover; transform: rotate(3deg); box-shadow: 0 2px 6px rgba(0, 0, 0, .25); border: 3px solid #fffdf9; box-sizing: border-box; }
    .lightbox { position: fixed; inset: 0; z-index: 1000; background: rgba(20,13,17,.88); display: flex; align-items: center; justify-content: center; cursor: zoom-out; animation: fade .2s ease-out; }
    .lightbox img { max-width: 92vw; max-height: 92vh; border-radius: 12px; border: 1px solid rgba(232,195,158,.4); box-shadow: 0 10px 40px rgba(0,0,0,.5); animation: zoom .25s ease-out; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes zoom { from { transform: scale(.8); } to { transform: scale(1); } }
    .empty { color: #8c7079; margin: .4rem 0; }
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
