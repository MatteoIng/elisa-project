import { Component } from '@angular/core';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { GalleryCarouselComponent, GalleryItem } from '../../gallery/gallery-carousel.component';

@Component({
  imports: [ReviewListComponent, ReviewFormComponent, GalleryCarouselComponent],
  selector: 'app-bags',
  template: `
    <section class="page">
      <h1>Borse</h1>
      <p>Qui andrà il catalogo delle borse.</p>
      <a class="ig" href="https://www.instagram.com/bag.tales_/" target="_blank" rel="noopener">Seguici su Instagram &#64;bag.tales_</a>
      <app-gallery-carousel [items]="works" />
      <div class="reviews-layout">
        <app-review-list category="borse" />
        <app-review-form category="borse" />
      </div>

    </section>
  `,
  styles: `
    .page { max-width: 1500px; margin: 0 auto; padding: 3rem 1rem; }
    .ig {
      display: inline-block; margin-top: 1rem; padding: .6rem 1.2rem; border-radius: 999px;
      background: #c2185b; color: #fff; text-decoration: none;
    }
    .ig:hover { opacity: .9; }
  `
})
export class BagsComponent {
  // Aggiungi i lavori: metti i file in /public/borse e inserisci qui il percorso.
  works: GalleryItem[] = [
    // { src: '/borse/lavoro1.jpg', title: 'Borsa ricamata' },
  ];
}
