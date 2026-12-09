import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { GalleryCarouselComponent } from '../../gallery/gallery-carousel.component';
import { buildDecorationCatalog } from './decorations.catalog';

@Component({
  imports: [ReviewListComponent, ReviewFormComponent, GalleryCarouselComponent],
  selector: 'app-decorations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page">
      <header class="hero">
        <span class="logo-ring">
          @if (logo) {
            <img class="brand-logo" [src]="logo" alt="Creazioni logo" />
          } @else {
            <span class="brand-badge" aria-hidden="true">✨</span>
          }
        </span>
        <div class="hero-text">
          <h1>Creazioni</h1>
          <p>Creazioni e decorazioni fatte a mano, curate in ogni dettaglio per rendere speciale ogni ambiente e occasione.</p>
          <a class="ig" href="https://www.instagram.com/elisacaccianini_/" target="_blank" rel="noopener">
            Seguici su Instagram &#64;elisacaccianini_
          </a>
        </div>
      </header>

      <app-gallery-carousel heading="In evidenza" [items]="works" />

      @if (works.length > 0) {
        <section class="catalog">
          <h2>Catalogo completo <span>({{ works.length }})</span></h2>
          @for (group of groups; track group.id) {
            <div class="group">
              <h3>{{ group.label }} <span>({{ group.items.length }})</span></h3>
              <div class="catalog-grid">
                @for (item of group.items; track item.src) {
                  <button class="card" type="button" (click)="openLightbox(item.index)" [attr.aria-label]="'Apri ' + item.title">
                    <img [src]="item.src" [alt]="item.title" loading="lazy" decoding="async" />
                    <span class="caption">{{ item.title }}</span>
                  </button>
                }
              </div>
            </div>
          }
        </section>
      }

      <div class="reviews-layout">
        <app-review-list category="creazioni" />
        <app-review-form category="creazioni" />
      </div>
    </section>

    @if (activeIndex() !== null) {
      <div class="catalog-lightbox" (click)="closeLightbox()" role="dialog" aria-modal="true">
        <button class="lb-close" type="button" (click)="closeLightbox()" aria-label="Chiudi">×</button>
        <button class="lb-nav lb-prev" type="button" (click)="stepLightbox(-1, $event)" aria-label="Precedente">‹</button>
        <figure class="lb-content" (click)="$event.stopPropagation()">
          <img [src]="works[activeIndex()!].src" [alt]="works[activeIndex()!].title" />
          <figcaption>{{ works[activeIndex()!].title }} · {{ activeIndex()! + 1 }} / {{ works.length }}</figcaption>
        </figure>
        <button class="lb-nav lb-next" type="button" (click)="stepLightbox(1, $event)" aria-label="Successiva">›</button>
      </div>
    }
  `,
  styles: `
    .page { max-width: 1500px; margin: 0 auto; padding: 2.5rem 1rem 3rem; }
    .hero { position: relative; overflow: hidden; display: flex; flex-wrap: wrap; align-items: center; gap: 1.6rem; padding: 1.9rem 2rem; border-radius: 22px; margin-bottom: 1.8rem; background: var(--festive-pattern-dark), var(--velvet-grad); border: 1px solid rgba(232,195,158,.38); box-shadow: 0 12px 30px rgba(28,18,23,.22); }
    .hero::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--gold-line); }
    .logo-ring { display: inline-flex; padding: 3px; border-radius: 50%; background: var(--ring-grad); box-shadow: 0 0 22px rgba(244,143,177,.28), 0 6px 16px rgba(0,0,0,.35); }
    .brand-logo, .brand-badge { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; display: block; }
    .brand-badge { display: flex; align-items: center; justify-content: center; font-size: 2.6rem; background: #2c1f25; }
    .hero-text { flex: 1 1 260px; }
    .hero-text h1 { margin: 0 0 .45rem; color: #fff5f8; font-size: 2rem; letter-spacing: .02em; }
    .hero-text p { margin: 0 0 1.15rem; color: rgba(248,236,240,.8); line-height: 1.55; max-width: 660px; }
    .ig { display: inline-block; padding: .62rem 1.3rem; border-radius: 999px; background: linear-gradient(135deg, rgba(232,195,158,.2), rgba(244,143,177,.22)); border: 1px solid rgba(232,195,158,.65); color: #fff6f8; text-decoration: none; font-weight: 500; letter-spacing: .02em; transition: background .25s ease, box-shadow .25s ease, transform .2s ease; }
    .ig:hover { background: linear-gradient(135deg, rgba(232,195,158,.32), rgba(244,143,177,.35)); box-shadow: 0 0 16px rgba(244,143,177,.38); transform: translateY(-1px); }
    .catalog { margin: 2.2rem auto; }
    .catalog h2 { text-align: center; color: var(--velvet); margin: 0 0 1.3rem; font-size: 1.55rem; }
    .catalog h2 span { color: #8c7079; font-weight: 400; font-size: 1.15rem; }
    .group { margin-bottom: 1.6rem; content-visibility: auto; contain-intrinsic-size: auto 280px; }
    .group h3 { margin: 0 0 .75rem; color: var(--velvet); font-size: 1.08rem; padding-bottom: .38rem; border-bottom: 1px solid transparent; border-image: linear-gradient(90deg, #d4a373, #f48fb1 35%, transparent 85%) 1; }
    .group h3 span { color: #8c7079; font-weight: 400; font-size: .9rem; }
    .catalog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: .8rem; padding: .25rem; }
    .card { position: relative; padding: 0; border: 2px solid #fffdf9; border-radius: 13px; overflow: hidden; background: var(--ivory-surface); cursor: pointer; aspect-ratio: 1 / 1; box-shadow: 0 5px 14px rgba(39,28,33,.14); transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; backface-visibility: hidden; }
    .card:nth-child(odd) { transform: rotate(-2.2deg); }
    .card:nth-child(even) { transform: rotate(2deg); }
    .card:nth-child(3n) { transform: rotate(-1deg); }
    .card:hover { transform: rotate(0deg) scale(1.06); z-index: 2; border-color: #e8c39e; box-shadow: 0 12px 24px rgba(35,25,29,.26); }
    .card img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .caption { position: absolute; left: 0; right: 0; bottom: 0; padding: .38rem .55rem; background: linear-gradient(transparent, rgba(28,18,23,.82)); color: #fff6f8; font-size: .75rem; text-align: left; letter-spacing: .02em; }
  `
})
export class DecorationsComponent {
  // Opzionale: inserisci un logo in /public (es. '/logo-decorazioni.jpg')
  readonly logo = '/logo-borse.jpg';

  private readonly catalog = buildDecorationCatalog();
  readonly groups = this.catalog.groups;
  readonly works = this.catalog.works;

  readonly activeIndex = signal<number | null>(null);

  openLightbox(index: number) {
    this.activeIndex.set(index);
  }

  closeLightbox() {
    this.activeIndex.set(null);
  }

  stepLightbox(step: number, event?: Event) {
    event?.stopPropagation();
    const current = this.activeIndex();
    if (current === null || !this.works.length) return;
    const total = this.works.length;
    this.activeIndex.set((((current + step) % total) + total) % total);
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (this.activeIndex() === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    else if (event.key === 'ArrowLeft') this.stepLightbox(-1);
    else if (event.key === 'ArrowRight') this.stepLightbox(1);
  }
}
