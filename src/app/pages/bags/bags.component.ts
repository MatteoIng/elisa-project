import { Component, HostListener, signal } from '@angular/core';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { GalleryCarouselComponent } from '../../gallery/gallery-carousel.component';
import { buildBagCatalog } from './bags.catalog';

@Component({
  imports: [ReviewListComponent, ReviewFormComponent, GalleryCarouselComponent],
  selector: 'app-bags',
  template: `
    <section class="page">
      <header class="hero">
        <img class="brand-logo" src="/logo-borse.jpg" alt="Bag Tales logo" />
        <div class="hero-text">
          <h1>Borse</h1>
          <p>Creazioni artigianali uniche, curate in ogni dettaglio. Sfoglia la galleria e scopri tutte le borse del catalogo.</p>
          <a class="ig" href="https://www.instagram.com/bag.tales_/" target="_blank" rel="noopener">
            Seguici su Instagram &#64;bag.tales_
          </a>
        </div>
      </header>

      <app-gallery-carousel heading="In evidenza" [items]="works" />

      <section class="catalog">
        <h2>Catalogo completo ({{ works.length }})</h2>
        @for (group of groups; track group.id) {
          <div class="group">
            <h3>{{ group.label }} <span>({{ group.items.length }})</span></h3>
            <div class="catalog-grid">
              @for (item of group.items; track item.src) {
                <button class="card" type="button" (click)="openLightbox(item.index)" [attr.aria-label]="'Apri ' + item.title">
                  <img [src]="item.src" [alt]="item.title" loading="lazy" />
                  <span class="caption">{{ item.title }}</span>
                </button>
              }
            </div>
          </div>
        }
      </section>

      <div class="reviews-layout">
        <app-review-list category="borse" />
        <app-review-form category="borse" />
      </div>
    </section>

    @if (activeIndex() !== null) {
      <div class="lightbox" (click)="closeLightbox()" role="dialog" aria-modal="true">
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
    .hero {
      display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem;
      padding: 1.75rem; border-radius: 20px; margin-bottom: 1.5rem;
      background: linear-gradient(135deg, #fce4ec, #fff); border: 1px solid #f0dfe4;
      box-shadow: 0 6px 20px rgba(194, 24, 91, .08);
    }
    .brand-logo {
      width: 96px; height: 96px; border-radius: 50%; object-fit: cover;
      border: 3px solid #fff; box-shadow: 0 4px 14px rgba(194, 24, 91, .2);
    }
    .hero-text { flex: 1 1 260px; }
    .hero-text h1 { margin: 0 0 .4rem; color: #c2185b; font-size: 2rem; }
    .hero-text p { margin: 0 0 1rem; color: #555; line-height: 1.5; max-width: 640px; }
    .ig {
      display: inline-block; padding: .6rem 1.2rem; border-radius: 999px;
      background: #c2185b; color: #fff; text-decoration: none; font-weight: 500;
    }
    .ig:hover { opacity: .9; }

    .catalog { margin: 2rem auto; }
    .catalog h2 { text-align: center; color: #c2185b; margin: 0 0 1.1rem; }
    .group { margin-bottom: 1.4rem; }
    .group h3 {
      margin: 0 0 .65rem; color: #c2185b; font-size: 1.05rem;
      padding-bottom: .3rem; border-bottom: 1px solid #f0dfe4;
    }
    .group h3 span { color: #888; font-weight: 400; font-size: .9rem; }
    .catalog-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: .75rem;
      padding: .25rem;
    }
    .card {
      position: relative; padding: 0; border: 2px solid #fff; border-radius: 12px;
      overflow: hidden; background: #fff; cursor: pointer; aspect-ratio: 1 / 1;
      box-shadow: 0 4px 12px rgba(194, 24, 91, .14); transition: transform .2s, box-shadow .2s;
    }
    .card:nth-child(odd) { transform: rotate(-2.2deg); }
    .card:nth-child(even) { transform: rotate(2deg); }
    .card:nth-child(3n) { transform: rotate(-1deg); }
    .card:hover {
      transform: rotate(0deg) scale(1.06); z-index: 2;
      box-shadow: 0 10px 22px rgba(194, 24, 91, .25);
    }
    .card img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .caption {
      position: absolute; left: 0; right: 0; bottom: 0; padding: .35rem .5rem;
      background: linear-gradient(transparent, rgba(0, 0, 0, .65)); color: #fff;
      font-size: .75rem; text-align: left;
    }

    .lightbox {
      position: fixed; inset: 0; z-index: 1000; background: rgba(0, 0, 0, .82);
      display: flex; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .lb-content { margin: 0; max-width: min(90vw, 820px); max-height: 88vh; text-align: center; }
    .lb-content img { max-width: 100%; max-height: 78vh; border-radius: 14px; display: block; margin: 0 auto; }
    .lb-content figcaption { color: #fff; margin-top: .75rem; font-size: .95rem; }
    .lb-close, .lb-nav {
      position: fixed; border: 0; border-radius: 50%; cursor: pointer;
      background: rgba(255, 255, 255, .92); color: #c2185b;
      display: flex; align-items: center; justify-content: center;
    }
    .lb-close { top: 1rem; right: 1rem; width: 42px; height: 42px; font-size: 1.6rem; }
    .lb-nav { top: 50%; transform: translateY(-50%); width: 44px; height: 44px; font-size: 1.8rem; }
    .lb-prev { left: 1rem; }
    .lb-next { right: 1rem; }
  `
})
export class BagsComponent {
  private readonly catalog = buildBagCatalog();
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
    if (current === null) return;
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
