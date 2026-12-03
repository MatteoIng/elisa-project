import { Component, computed, input, signal } from '@angular/core';

export interface GalleryItem {
  /** Percorso immagine (file in /public, es. '/unghie/lavoro1.jpg'). Vuoto = segnaposto. */
  src: string;
  title?: string;
}

@Component({
  selector: 'app-gallery-carousel',
  template: `
    <section class="gallery" tabindex="0"
             (keydown.arrowleft)="move(-1)" (keydown.arrowright)="move(1)"
             (touchstart)="onTouchStart($event)" (touchend)="onTouchEnd($event)"
             (wheel)="onWheel($event)">
      <h3>{{ heading() }}</h3>
      <div class="stage">
        <button class="nav prev" type="button" (click)="move(-1)" aria-label="Precedente">‹</button>
        @for (it of slides(); track $index; let i = $index) {
          <figure class="slide"
                  [class.center]="i === index()"
                  [style.--d]="offset(i)"
                  [style.z-index]="100 - abs(offset(i))"
                  [style.visibility]="abs(offset(i)) > 3 ? 'hidden' : 'visible'"
                  (click)="index.set(i)">
            <div class="img" [style.background-image]="it.src ? 'url(\&quot;' + it.src + '\&quot;)' : null">
              @if (!it.src) { <span>Lavoro {{ i + 1 }}</span> }
            </div>
            @if (it.title) { <figcaption>{{ it.title }}</figcaption> }
          </figure>
        }
        <button class="nav next" type="button" (click)="move(1)" aria-label="Successiva">›</button>
      </div>
    </section>
  `,
  styles: `
    .gallery { max-width: 1500px; margin: 2rem auto; padding: 0 1rem; outline: none; }
    h3 { text-align: center; color: #c2185b; margin: 0 0 1rem; }
    .stage { position: relative; height: 320px; overflow: hidden; user-select: none; }
    .slide {
      position: absolute; top: 0; left: 50%; margin: 0;
      width: 240px; height: 300px; cursor: pointer;
      --abs: max(var(--d), calc(var(--d) * -1));
      transform: translateX(calc(-50% + var(--d) * 210px)) scale(calc(1 - var(--abs) * 0.18));
      opacity: calc(1 - var(--abs) * 0.22);
      transition: transform .4s ease, opacity .4s ease;
      border-radius: 16px; overflow: hidden; background: #fff;
      border: 1px solid #f0dfe4; box-shadow: 0 6px 20px rgba(194, 24, 91, .12);
    }
    .slide.center { box-shadow: 0 10px 30px rgba(194, 24, 91, .25); cursor: default; }
    .img {
      width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #f8bbd0, #fce4ec) center / cover no-repeat; color: #c2185b;
    }
    figcaption {
      position: absolute; left: 0; right: 0; bottom: 0; padding: .5rem .8rem;
      background: linear-gradient(transparent, rgba(0, 0, 0, .55)); color: #fff; font-size: .9rem;
    }
    .nav {
      position: absolute; top: 50%; transform: translateY(-50%); z-index: 200;
      width: 40px; height: 40px; border: 0; border-radius: 50%; cursor: pointer;
      background: rgba(255, 255, 255, .9); color: #c2185b; font-size: 1.6rem; line-height: 1;
      box-shadow: 0 2px 8px rgba(0, 0, 0, .15);
    }
    .nav:disabled { opacity: .35; cursor: default; }
    .prev { left: 0; }
    .next { right: 0; }
    @media (max-width: 600px) {
      .slide { width: 180px; height: 240px; transform: translateX(calc(-50% + var(--d) * 110px)) scale(calc(1 - var(--abs) * 0.18)); }
      .stage { height: 260px; }
    }
  `
})
export class GalleryCarouselComponent {
  heading = input('I nostri lavori');
  items = input<GalleryItem[]>([]);

  index = signal(0);
  private touchX = 0;
  private lastWheel = 0;

  /** Senza immagini mostra 5 segnaposto. */
  slides = computed<GalleryItem[]>(() =>
    this.items().length ? this.items() : Array.from({ length: 5 }, () => ({ src: '' }))
  );

  abs = Math.abs;

  /** Distanza circolare (con segno) di una slide da quella centrale. */
  offset(i: number): number {
    const n = this.slides().length;
    let d = (((i - this.index()) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  }

  /** Scorrimento circolare: dall'ultima si torna alla prima e viceversa. */
  move(step: number) {
    const n = this.slides().length;
    this.index.update(i => (((i + step) % n) + n) % n);
  }

  onTouchStart(e: TouchEvent) { this.touchX = e.changedTouches[0].clientX; }

  onTouchEnd(e: TouchEvent) {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 40) this.move(dx < 0 ? 1 : -1);
  }

  onWheel(e: WheelEvent) {
    // Solo scroll orizzontale (trackpad), così lo scroll verticale della pagina resta libero.
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 10) return;
    e.preventDefault();
    const now = Date.now();
    if (now - this.lastWheel < 250) return;
    this.lastWheel = now;
    this.move(e.deltaX > 0 ? 1 : -1);
  }
}
