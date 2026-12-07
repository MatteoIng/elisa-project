import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReviewFormComponent } from '../../reviews/review-form.component';
import { ReviewListComponent } from '../../reviews/review-list.component';
import { pickRandomBag } from '../bags/bags.catalog';
import { pickRandomDecoration } from '../decorations/decorations.catalog';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReviewListComponent, ReviewFormComponent, NgTemplateOutlet, RouterLink],
  template: `
    <section class="hero" [style.background]="heroBackground">
      <div class="hero-inner">
        <span class="eyebrow">✨ Creazioni Artigianali & Nail Art ✨</span>
        <h1>🐱 Benvenuta da Elisa 🐾</h1>
        <p>Passione, cura dei dettagli e creatività fatte a mano.</p>
      </div>
    </section>

    <ng-template #cardTpl let-c>
      <div class="card-wrap">
        <a class="item" [routerLink]="c.link">
          <div class="img">
            @if (c.image) {
              <img [src]="c.image" [alt]="c.title" decoding="async" />
            } @else {
              <span class="placeholder-icon">💅</span>
            }
          </div>
          <div class="body">
            <h3>{{ c.title }}</h3>
            <p>{{ c.description }}</p>
            <span class="cta">Scopri la sezione →</span>
          </div>
        </a>
      </div>
    </ng-template>

    <section class="cards-grid">
      @for (card of showcase; track card.link) {
        <div class="cell"><ng-container *ngTemplateOutlet="cardTpl; context: { $implicit: card }" /></div>
      }
    </section>

    <section class="grid">
      <div class="cell"><app-review-list /></div>
      <div class="cell"><app-review-form /></div>
    </section>
  `,
  styles: `
    .hero { position: relative; text-align: center; padding: 3.6rem 1rem 3.8rem; color: #fff5f7; overflow: hidden; box-shadow: 0 10px 28px rgba(24,15,19,.2); }
    .hero::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: var(--festive-pattern-dark), radial-gradient(ellipse at 50% 100%, rgba(244,143,177,.2), transparent 68%); }
    .hero::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--gold-line); }
    .hero-inner { position: relative; max-width: 780px; margin: 0 auto; }
    .eyebrow { display: inline-block; font-size: .82rem; letter-spacing: .12em; text-transform: uppercase; color: #e8c39e; margin-bottom: .6rem; font-weight: 600; }
    .hero h1 { margin: 0 0 .5rem; font-size: clamp(1.85rem, 4vw, 2.5rem); color: #fff6f8; text-shadow: 0 2px 18px rgba(244,143,177,.35); }
    .hero p { margin: 0; color: rgba(248,236,240,.78); font-size: 1.05rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.2rem; align-items: stretch; max-width: 1500px; margin: 2.6rem auto; padding: 0 1rem; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; align-items: start; max-width: 1500px; margin: 2.2rem auto 3rem; padding: 0 1rem; }
    .cell { min-width: 0; }
    app-review-list, app-review-form { display: block; }
    app-review-list ::ng-deep .list, app-review-form ::ng-deep .form { margin: 0; max-width: none; }
    @media (max-width: 1050px) { .cards-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 800px) { .cards-grid, .grid { grid-template-columns: 1fr; } }
    .card-wrap { position: relative; height: 100%; animation: card-in .7s ease-out both; }
    .card-wrap::before { content: ''; position: absolute; inset: 0; background: var(--velvet-grad); border: 1px solid rgba(232,195,158,.45); border-radius: 18px; transform: rotate(2.6deg); box-shadow: 0 10px 24px rgba(32,20,26,.22); }
    @keyframes card-in { from { opacity: 0; transform: rotate(-5deg) translateY(18px); } to { opacity: 1; transform: rotate(0) translateY(0); } }
    .item { position: relative; display: flex; flex-direction: column; height: 100%; color: inherit; text-decoration: none; cursor: pointer; background: var(--ivory-surface); border: 1px solid var(--ivory-border); border-radius: 18px; overflow: hidden; box-shadow: 0 8px 24px rgba(39,28,33,.1); transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
    .item:hover { transform: translateY(-5px); border-color: #dfbfa6; box-shadow: 0 14px 30px rgba(39,28,33,.18); }
    .img { height: 440px; flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f5e6e8, #faf2eb); border-bottom: 2px solid transparent; border-image: var(--gold-line) 1; }
    .img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .4s ease; }
    .item:hover .img img { transform: scale(1.03); }
    .placeholder-icon { font-size: 3.4rem; filter: drop-shadow(0 4px 10px rgba(39,28,33,.15)); }
    .body { display: flex; flex-direction: column; flex: 1; padding: 1.2rem 1.35rem 1.4rem; text-align: left; }
    .body h3 { margin: 0 0 .45rem; color: var(--velvet); font-size: 1.25rem; }
    .body p { margin: 0 0 1rem; color: var(--text-muted); line-height: 1.55; flex: 1; }
    .cta { display: inline-flex; align-self: flex-start; font-size: .86rem; font-weight: 600; letter-spacing: .03em; color: #fff3f6; background: var(--velvet-grad); padding: .42rem .95rem; border-radius: 999px; border: 1px solid rgba(232,195,158,.5); box-shadow: 0 3px 10px rgba(35,25,29,.18); transition: box-shadow .2s ease, border-color .2s ease; }
    .item:hover .cta { border-color: #f48fb1; box-shadow: 0 4px 14px rgba(244,143,177,.32); }
  `
})
export class HomeComponent {
  private readonly randomBag = pickRandomBag();
  private readonly randomDecoration = pickRandomDecoration();

  // Card di esempio: sostituisci titolo, descrizione e immagine (file in /public, es. '/card1.jpg').
  showcase = [
    { title: this.randomBag.modelTitle, description: this.randomBag.modelDescription, image: this.randomBag.src, link: '/borse' },
    {
      title: this.randomDecoration?.modelTitle ?? 'Decorazioni',
      description: this.randomDecoration?.modelDescription ?? 'Creazioni e decorazioni fatte a mano, curate in ogni dettaglio per ogni occasione.',
      image: this.randomDecoration?.src ?? '',
      link: '/decorazioni'
    },
    { title: 'Nail Art & Unghie', description: 'Trattamenti e nail art personalizzate, curate in ogni minimo dettaglio per valorizzare il tuo stile.', image: '', link: '/unghie' }
  ];

  // Sfondo della sezione "Benvenuta da Elisa": colore, gradiente o immagine.
  heroBackground = 'linear-gradient(135deg, #23191d 0%, #38262e 52%, #261b20 100%)';
}
