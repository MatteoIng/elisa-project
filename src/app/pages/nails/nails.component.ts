import { Component } from '@angular/core';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { GalleryCarouselComponent, GalleryItem } from '../../gallery/gallery-carousel.component';

@Component({
  imports: [ReviewListComponent, ReviewFormComponent, GalleryCarouselComponent],
  selector: 'app-nails',
  template: `
    <section class="page">
      <h1>Unghie</h1>
      <p>Qui andranno servizi, listino e galleria dei lavori.</p>
      <a class="ig" href="https://www.instagram.com/elinails2_/" target="_blank" rel="noopener">Seguici su Instagram &#64;elinails2_</a>
      <app-gallery-carousel [items]="works" />
      <div class="reviews-layout">
        <app-review-list category="unghie" />
        <app-review-form category="unghie" />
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
export class NailsComponent {
  // Aggiungi i lavori: metti i file in /public/unghie e inserisci qui il percorso.
  works: GalleryItem[] = [
    // { src: '/unghie/lavoro1.jpg', title: 'Nail art rosa' },
  ];
}
