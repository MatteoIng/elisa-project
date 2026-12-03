import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section class="about">
      <div class="photo" [style.background-image]="photo ? 'url(' + photo + ')' : null">
        @if (!photo) {
          <span>La tua foto</span>
        }
      </div>
      <div class="info">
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
  standalone: true,
  styles: `
    .about {
      display: flex;
      flex-wrap: wrap;
      gap: 2.5rem;
      align-items: center;
      justify-content: center;
      max-width: 1100px;
      margin: 3rem auto;
      padding: 0 1rem;
    }

    .photo {
      flex: 0 0 320px;
      height: 400px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f8bbd0, #fce4ec) center / cover no-repeat;
      color: #c2185b;
      box-shadow: 0 10px 30px rgba(194, 24, 91, .2);
    }

    .info {
      flex: 1 1 380px;
      text-align: left;
    }

    h1 {
      color: #c2185b;
      margin: 0 0 1rem;
    }

    p {
      line-height: 1.7;
      color: #555;
      white-space: pre-line;
    }

    h3 {
      margin: 1.5rem 0 .6rem;
    }

    .links {
      display: flex;
      flex-wrap: wrap;
      gap: .6rem;
    }

    .links a {
      padding: .6rem 1.2rem;
      border-radius: 999px;
      background: #c2185b;
      color: #fff;
      text-decoration: none;
    }

    .links a:hover {
      opacity: .9;
    }
  `
})
export class AboutComponent {
  // Foto: metti il file in /public (es. /public/chi-sono.jpg) e scrivi '/chi-sono.jpg'. Vuoto = segnaposto.
  photo = '';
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
