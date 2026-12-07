import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { GalleryCarouselComponent, GalleryItem } from '../../gallery/gallery-carousel.component';

@Component({
  imports: [ReviewListComponent, ReviewFormComponent, GalleryCarouselComponent],
  selector: 'app-nails',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page">
      <header class="hero">
        <span class="logo-ring">
          <img class="brand-logo" src="/logo-nails.jpg" alt="Elisa Nails logo" />
        </span>
        <div class="hero-text">
          <h1>Unghie</h1>
          <p>Nail art personalizzate, ricostruzione e cura delle unghie: ogni dettaglio è pensato per valorizzare le tue mani con eleganza.</p>
          <a class="ig" href="https://www.instagram.com/elinails2_/" target="_blank" rel="noopener">
            Seguici su Instagram &#64;elinails2_
          </a>
        </div>
      </header>

      <app-gallery-carousel [items]="works" />

      <div class="reviews-layout">
        <app-review-list category="unghie" />
        <app-review-form category="unghie" />
      </div>
    </section>
  `,
  styles: `
    .page { max-width: 1500px; margin: 0 auto; padding: 2.5rem 1rem 3rem; }
    .hero {
      position: relative; overflow: hidden;
      display: flex; flex-wrap: wrap; align-items: center; gap: 1.6rem;
      padding: 1.9rem 2rem; border-radius: 22px; margin-bottom: 1.8rem;
      background: var(--velvet-grad);
      border: 1px solid rgba(232, 195, 158, .38);
      box-shadow: 0 12px 30px rgba(28, 18, 23, .22);
    }
    .hero::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
      background: var(--gold-line);
    }
    .logo-ring {
      display: inline-flex; padding: 3px; border-radius: 50%;
      background: var(--ring-grad);
      box-shadow: 0 0 22px rgba(244, 143, 177, .28), 0 6px 16px rgba(0, 0, 0, .35);
    }
    .brand-logo {
      width: 92px; height: 92px; border-radius: 50%; object-fit: cover;
      background: #fff; display: block;
    }
    .hero-text { flex: 1 1 260px; }
    .hero-text h1 { margin: 0 0 .45rem; color: #fff5f8; font-size: 2rem; letter-spacing: .02em; }
    .hero-text p { margin: 0 0 1.15rem; color: rgba(248, 236, 240, .8); line-height: 1.55; max-width: 660px; }
    .ig {
      display: inline-block; padding: .62rem 1.3rem; border-radius: 999px;
      background: linear-gradient(135deg, rgba(232,195,158,.2), rgba(244,143,177,.22));
      border: 1px solid rgba(232, 195, 158, .65);
      color: #fff6f8; text-decoration: none; font-weight: 500; letter-spacing: .02em;
      transition: background .25s ease, box-shadow .25s ease, transform .2s ease;
    }
    .ig:hover {
      background: linear-gradient(135deg, rgba(232,195,158,.32), rgba(244,143,177,.35));
      box-shadow: 0 0 16px rgba(244, 143, 177, .38);
      transform: translateY(-1px);
    }
  `
})
export class NailsComponent {
  // Aggiungi i lavori: metti i file in /public/unghie e inserisci qui il percorso.
  works: GalleryItem[] = [
    // { src: '/unghie/lavoro1.jpg', title: 'Nail art rosa' },
  ];
}
