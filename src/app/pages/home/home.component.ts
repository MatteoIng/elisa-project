import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { pickRandomBag } from '../bags/bags.catalog';

@Component({
  selector: 'app-home',
  imports: [ReviewListComponent, ReviewFormComponent, NgTemplateOutlet, RouterLink],
  template: `
    <section class="hero" [style.background]="heroBackground">
      <h1>🐱 Benvenuta da Elisa 🐾</h1>
    </section>
    <section class="grid">
      <ng-template #cardTpl let-c>
        <div class="card-wrap">
        <a class="item" [routerLink]="c.link">
          <div class="img" [style.background-image]="c.image ? 'url(\&quot;' + c.image + '\&quot;)' : null"></div>
          <div class="body">
            <h3>{{ c.title }}</h3>
            <p>{{ c.description }}</p>
          </div>
        </a>
        </div>
      </ng-template>
      <div class="cell"><ng-container *ngTemplateOutlet="cardTpl; context: { $implicit: showcase[0] }" /></div>
      <div class="cell"><app-review-list /></div>
      <div class="cell"><app-review-form /></div>
      <div class="cell"><ng-container *ngTemplateOutlet="cardTpl; context: { $implicit: showcase[1] }" /></div>
    </section>

  `,
  styles: `
    .hero { text-align: center; padding: 4rem 1rem; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; align-items: start; max-width: 1500px; margin: 2rem auto; padding: 0 1rem; }
    .cell { min-width: 0; }
    app-review-list, app-review-form { display: block; }
    app-review-list ::ng-deep .list, app-review-form ::ng-deep .form { margin: 0; max-width: none; }
    @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
    .card-wrap { position: relative; animation: card-in .7s ease-out both; }
    .card-wrap::before { content: ''; position: absolute; inset: 0; background: rgba(194,24,91,.18); border-radius: 16px; transform: rotate(3deg); box-shadow: 0 8px 20px rgba(0,0,0,.15); }
    @keyframes card-in { from { opacity: 0; transform: rotate(-6deg) translateY(20px); } to { opacity: 1; transform: rotate(0) translateY(0); } }
    .item { position: relative; display: block; color: inherit; text-decoration: none; cursor: pointer; background: #fff; border: 1px solid #f0dfe4; border-radius: 16px; overflow: hidden; box-shadow: 0 6px 20px rgba(194,24,91,.08); transition: transform .2s; }
    .item:hover { transform: translateY(-4px); }
    .img { height: 440px; background: linear-gradient(135deg, #f8bbd0, #fce4ec) center / cover no-repeat; }
    .body { padding: 1.1rem 1.2rem 1.4rem; text-align: left; }
    .body h3 { margin: 0 0 .4rem; color: #c2185b; }
    .body p { margin: 0; color: #555; line-height: 1.5; }
  `
})
export class HomeComponent {
  private readonly randomBag = pickRandomBag();

  // Card di esempio: sostituisci titolo, descrizione e immagine (file in /public, es. '/card1.jpg').
  showcase = [
    { title: 'Titolo card 1', description: 'Descrizione di esempio della prima card.', image: '', link: '/unghie' },
    { title: this.randomBag.modelTitle, description: this.randomBag.modelDescription, image: this.randomBag.src, link: '/borse' }
  ];

  // Sfondo della sezione "Benvenuta da Elisa": colore, gradiente o immagine.
  // Esempi:
  //   '#fce4ec'
  //   'linear-gradient(135deg, #fce4ec, #f8bbd0)'
  //   'url(/hero.jpg) center / cover no-repeat'  (metti il file in /public)
  heroBackground = 'linear-gradient(135deg, #fce4ec, #f8bbd0)';
}
