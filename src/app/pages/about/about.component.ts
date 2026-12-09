import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="about">
      <div class="photo-frame">
        <div class="photo" [style.background-image]="photo ? 'url(' + photo + ')' : null">
          @if (!photo) {
            <span>✨ La tua foto ✨</span>
          }
        </div>
      </div>
      <div class="info">
        <span class="eyebrow">Artigianato & Passione</span>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
        <h3>Contattami</h3>
        <div class="links">
          @for (l of links; track l.label) {
            <a [href]="l.url" target="_blank" rel="noopener noreferrer">{{ l.label }}</a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .about {
      display: flex; flex-wrap: wrap; gap: 2.8rem;
      align-items: center; justify-content: center;
      max-width: 1120px; margin: 3rem auto 3.5rem; padding: 2.2rem;
      background: var(--ivory-surface);
      border: 1px solid var(--ivory-border);
      border-radius: 24px;
      box-shadow: 0 12px 34px rgba(39, 28, 33, .08);
    }
    .photo-frame {
      flex: 0 0 320px; padding: 4px; border-radius: 22px;
      background: var(--ring-grad);
      box-shadow: 0 14px 32px rgba(35, 25, 29, .22);
    }
    .photo {
      width: 100%; height: 400px; border-radius: 19px;
      display: flex; align-items: center; justify-content: center;
      background: var(--velvet-grad) center / cover no-repeat;
      color: #e8c39e; font-weight: 500; letter-spacing: .04em;
    }
    .info { flex: 1 1 380px; text-align: left; }
    .eyebrow {
      display: inline-block; font-size: .8rem; text-transform: uppercase;
      letter-spacing: .12em; color: #b5835a; font-weight: 600; margin-bottom: .35rem;
    }
    h1 {
      color: var(--velvet); margin: 0 0 1rem; font-size: 2.1rem;
      padding-bottom: .5rem; border-bottom: 2px solid transparent;
      border-image: linear-gradient(90deg, #d4a373, #f48fb1 40%, transparent 85%) 1;
    }
    p { line-height: 1.75; color: var(--text-muted); white-space: pre-line; margin: 0; }
    h3 { margin: 1.7rem 0 .75rem; color: var(--velvet); font-size: 1.1rem; }
    .links { display: flex; flex-wrap: wrap; gap: .65rem; }
    .links a {
      padding: .62rem 1.25rem; border-radius: 999px;
      background: var(--velvet-grad);
      border: 1px solid rgba(232, 195, 158, .55);
      color: #fff5f8; text-decoration: none; font-weight: 500; font-size: .92rem;
      box-shadow: 0 4px 14px rgba(35, 25, 29, .2);
      transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
    }
    .links a:hover {
      transform: translateY(-2px); border-color: #f48fb1;
      box-shadow: 0 6px 18px rgba(35, 25, 29, .28), 0 0 14px rgba(244, 143, 177, .3);
    }
    @media (max-width: 600px) {
      .about { padding: 1.4rem; margin: 1.5rem 1rem 2.5rem; }
      .photo-frame { flex: 1 1 100%; }
      .photo { height: 340px; }
    }
  `
})
export class AboutComponent {
  // Foto: metti il file in /public (es. /public/chi-sono.jpg) e scrivi '/chi-sono.jpg'. Vuoto = segnaposto.
  photo = '/logo-principale.jpg';
  title = 'Chi sono';
  description = 'Ciao, mi chiamo Elisa Caccianini e vengo da Lariano, nel cuore dei castelli romani, in provincia di Roma. Determinazione, creatività e passione' +
      ' sono ciò che mi rappresenta. Sono una ragazza che non si arrende mai, sempre pronta a mettersi in gioco e a creare qualcosa di nuovo.' +
      ' Tra uncinetto e nail art, do vita alle mie idee mettendo cuore e personalità in ogni singolo dettaglio. Due passioni diverse, unite dalla stessa voglia di creare, esprimere e non smettere mai di sognare.';

  links = [
    { label: 'Instagram Unghie', url: 'https://www.instagram.com/elinails2_/' },
    { label: 'Instagram Borse', url: 'https://www.instagram.com/bag.tales_/' },
    { label: 'Instagram Elisa', url: 'https://www.instagram.com/elisacaccianini_/' }
    // { label: 'WhatsApp', url: 'https://wa.me/39XXXXXXXXXX' },
    // { label: 'Email', url: 'mailto:tuamail@esempio.it' }
  ];
}
