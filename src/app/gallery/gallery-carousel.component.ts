import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, computed, inject, input, signal } from '@angular/core';

export interface GalleryItem {
  /** Percorso immagine (file in /public, es. '/unghie/lavoro1.jpg'). Vuoto = segnaposto. */
  src: string;
  title?: string;
}

@Component({
  selector: 'app-gallery-carousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="gallery" tabindex="0"
             (keydown.arrowleft)="move(-1)" (keydown.arrowright)="move(1)">
      <h3>{{ heading() }}</h3>
      <div class="stage">
        <button class="nav prev" type="button" (click)="move(-1)" aria-label="Precedente">‹</button>
        @for (it of slides(); track i; let i = $index) {
          @if (abs(offset(i)) <= 4) {
            <figure class="slide"
                    [class.center]="i === index()"
                    [style.--d]="offset(i)"
                    [style.z-index]="100 - abs(offset(i))"
                    [style.visibility]="abs(offset(i)) > 3 ? 'hidden' : 'visible'"
                    (click)="index.set(i)">
              <div class="img">
                @if (it.src) {
                  <img [src]="it.src" [alt]="it.title || ''" decoding="async" draggable="false" />
                } @else {
                  <span>Lavoro {{ i + 1 }}</span>
                }
              </div>
              @if (it.title) { <figcaption>{{ it.title }}</figcaption> }
            </figure>
          }
        }
        <button class="nav next" type="button" (click)="move(1)" aria-label="Successiva">›</button>
      </div>
    </section>
  `,
  styles: `
    .gallery {
      max-width: 1500px; margin: 2rem auto; padding: 0 1rem; outline: none;
      overscroll-behavior-x: contain; touch-action: pan-y;
    }
    h3 { text-align: center; color: var(--velvet); margin: 0 0 1.1rem; font-size: 1.4rem; letter-spacing: .02em; }
    .stage { position: relative; height: 324px; overflow: hidden; user-select: none; contain: layout paint; }
    .slide {
      position: absolute; top: 4px; left: 50%; margin: 0;
      width: 240px; height: 300px; cursor: pointer;
      --abs: max(var(--d), calc(var(--d) * -1));
      transform: translate3d(calc(-50% + var(--d) * 210px), 0, 0) scale(calc(1 - var(--abs) * 0.18));
      opacity: calc(1 - var(--abs) * 0.22);
      transition: transform .4s ease, opacity .4s ease, border-color .3s ease;
      will-change: transform, opacity;
      border-radius: 16px; overflow: hidden; background: var(--ivory-surface);
      border: 1.5px solid var(--ivory-border); box-shadow: 0 8px 22px rgba(35, 25, 29, .14);
    }
    .slide.center {
      border-color: #e2be9b;
      box-shadow: 0 12px 30px rgba(35, 25, 29, .26), 0 0 0 1px rgba(232, 195, 158, .35);
      cursor: default;
    }
    .img {
      width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #f5e7e9, #faf2eb); color: #7a5c65; font-weight: 500;
    }
    .img img { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
    figcaption {
      position: absolute; left: 0; right: 0; bottom: 0; padding: .5rem .8rem;
      background: linear-gradient(transparent, rgba(28, 18, 23, .8)); color: #fff6f8; font-size: .88rem;
    }
    .nav {
      position: absolute; top: 50%; transform: translateY(-50%); z-index: 200;
      width: 42px; height: 42px; border: 1px solid rgba(232, 195, 158, .6); border-radius: 50%; cursor: pointer;
      background: var(--velvet-grad); color: #fff3f6; font-size: 1.6rem; line-height: 1;
      box-shadow: 0 4px 12px rgba(24, 15, 19, .3);
      transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
    }
    .nav:hover { border-color: #f48fb1; box-shadow: 0 4px 16px rgba(244, 143, 177, .38); }
    .nav:disabled { opacity: .35; cursor: default; }
    .prev { left: 0; }
    .next { right: 0; }
    @media (max-width: 600px) {
      .slide { width: 180px; height: 240px; transform: translate3d(calc(-50% + var(--d) * 110px), 0, 0) scale(calc(1 - var(--abs) * 0.18)); }
      .stage { height: 260px; }
    }
  `
})
export class GalleryCarouselComponent {
  heading = input('I nostri lavori');
  items = input<GalleryItem[]>([]);

  index = signal(0);
  private touchX = 0;
  private touchY = 0;
  private lastWheel = 0;

  /** Senza immagini mostra 5 segnaposto. */
  slides = computed<GalleryItem[]>(() =>
    this.items().length ? this.items() : Array.from({ length: 5 }, () => ({ src: '' }))
  );

  abs = Math.abs;

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    zone.runOutsideAngular(() => {
      const onTouchStart = (e: TouchEvent) => {
        this.touchX = e.changedTouches[0].clientX;
        this.touchY = e.changedTouches[0].clientY;
      };
      const onTouchEnd = (e: TouchEvent) => {
        const dx = e.changedTouches[0].clientX - this.touchX;
        const dy = e.changedTouches[0].clientY - this.touchY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          zone.run(() => this.move(dx < 0 ? 1 : -1));
        }
      };
      const onWheel = (e: WheelEvent) => {
        // Solo scroll orizzontale (trackpad), passivo così non blocca mai lo scroll verticale su GPU.
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
        const now = Date.now();
        if (now - this.lastWheel < 250) return;
        this.lastWheel = now;
        zone.run(() => this.move(e.deltaX > 0 ? 1 : -1));
      };

      host.addEventListener('touchstart', onTouchStart, { passive: true });
      host.addEventListener('touchend', onTouchEnd, { passive: true });
      host.addEventListener('wheel', onWheel, { passive: true });

      destroyRef.onDestroy(() => {
        host.removeEventListener('touchstart', onTouchStart);
        host.removeEventListener('touchend', onTouchEnd);
        host.removeEventListener('wheel', onWheel);
      });
    });
  }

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
}
