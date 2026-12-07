import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Flake {
  symbol: string;
  tone: 'gold' | 'rose' | 'pearl';
  x: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  opacity: number;
}

interface BokehOrb {
  x: number;
  y: number;
  size: number;
  tone: 'gold' | 'rose';
  delay: number;
}

@Component({
  selector: 'app-festive-backdrop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="festive-backdrop" aria-hidden="true">
      @for (orb of orbs; track $index) {
        <span
          class="orb"
          [class.rose]="orb.tone === 'rose'"
          [style.left.%]="orb.x"
          [style.top.%]="orb.y"
          [style.width.px]="orb.size"
          [style.height.px]="orb.size"
          [style.animation-delay.s]="orb.delay"
        ></span>
      }

      <div class="pendants left">
        <span class="pendant p1"><i>✦</i></span>
        <span class="pendant p2"><i>❄</i></span>
      </div>
      <div class="pendants right">
        <span class="pendant p2"><i>❄</i></span>
        <span class="pendant p1"><i>✦</i></span>
      </div>

      @for (f of flakes; track $index) {
        <span
          class="flake"
          [class]="f.tone"
          [style.left.%]="f.x"
          [style.font-size.rem]="f.size"
          [style.animation-duration.s]="f.dur"
          [style.animation-delay.s]="f.delay"
          [style.--drift.px]="f.drift"
          [style.--op]="f.opacity"
        >{{ f.symbol }}</span>
      }
    </div>
  `,
  styles: `
    .festive-backdrop {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      overflow: hidden;
      contain: strict;
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(232, 195, 158, .34) 0%, rgba(232, 195, 158, 0) 70%);
      animation: twinkle 7s ease-in-out infinite alternate;
      will-change: opacity, transform;
    }
    .orb.rose {
      background: radial-gradient(circle, rgba(244, 143, 177, .24) 0%, rgba(244, 143, 177, 0) 70%);
    }

    .pendants {
      position: absolute;
      top: 72px;
      display: flex;
      gap: 22px;
      opacity: .72;
    }
    .pendants.left { left: clamp(10px, 2.2vw, 38px); }
    .pendants.right { right: clamp(10px, 2.2vw, 38px); }

    .pendant {
      display: flex;
      flex-direction: column;
      align-items: center;
      transform-origin: top center;
      animation: sway 5.5s ease-in-out infinite alternate;
    }
    .pendant::before {
      content: '';
      width: 1px;
      height: 58px;
      background: linear-gradient(180deg, rgba(212, 163, 115, .15), rgba(212, 163, 115, .65));
    }
    .pendant.p2 { animation-duration: 6.8s; animation-delay: -1.8s; }
    .pendant.p2::before { height: 88px; }
    .pendant i {
      font-style: normal;
      font-size: 1.15rem;
      line-height: 1;
      color: #cfa06e;
      text-shadow: 0 2px 8px rgba(212, 163, 115, .45);
    }
    .pendant.p2 i { color: #e295b0; text-shadow: 0 2px 8px rgba(244, 143, 177, .4); }

    .flake {
      position: absolute;
      top: -2.4rem;
      line-height: 1;
      user-select: none;
      opacity: var(--op, .6);
      will-change: transform;
      animation: snowfall linear infinite;
    }
    .flake.gold {
      color: #c99663;
      text-shadow: 0 0 8px rgba(232, 195, 158, .55);
    }
    .flake.rose {
      color: #e091ad;
      text-shadow: 0 0 8px rgba(244, 143, 177, .45);
    }
    .flake.pearl {
      color: #fffdf9;
      text-shadow: 0 1px 4px rgba(181, 131, 90, .52), 0 0 8px rgba(232, 195, 158, .48);
    }

    @keyframes snowfall {
      0% {
        transform: translate3d(0, -5vh, 0) rotate(0deg);
      }
      50% {
        transform: translate3d(var(--drift, 22px), 52vh, 0) rotate(180deg);
      }
      100% {
        transform: translate3d(calc(var(--drift, 22px) * -0.4), 108vh, 0) rotate(360deg);
      }
    }

    @keyframes twinkle {
      0% { opacity: .45; transform: scale(.92); }
      100% { opacity: .95; transform: scale(1.08); }
    }

    @keyframes sway {
      from { transform: rotate(-2.5deg); }
      to { transform: rotate(2.5deg); }
    }

    @media (max-width: 900px) {
      .pendants { opacity: .42; }
      .pendant.p2 { display: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      .flake, .orb, .pendant { animation: none; }
      .flake { display: none; }
    }
  `
})
export class FestiveBackdropComponent {
  readonly orbs: BokehOrb[] = [
    { x: 4, y: 18, size: 170, tone: 'gold', delay: 0 },
    { x: 86, y: 14, size: 190, tone: 'rose', delay: -2.2 },
    { x: 8, y: 62, size: 210, tone: 'rose', delay: -3.5 },
    { x: 84, y: 68, size: 185, tone: 'gold', delay: -1.4 },
    { x: 46, y: 40, size: 220, tone: 'gold', delay: -4.1 }
  ];

  readonly flakes: Flake[] = [
    { symbol: '❄', tone: 'gold', x: 3, size: 1.05, dur: 19, delay: -2, drift: 24, opacity: 0.55 },
    { symbol: '✦', tone: 'rose', x: 8, size: 0.85, dur: 23, delay: -11, drift: -18, opacity: 0.5 },
    { symbol: '❅', tone: 'pearl', x: 14, size: 1.15, dur: 21, delay: -6, drift: 28, opacity: 0.75 },
    { symbol: '✧', tone: 'gold', x: 19, size: 0.8, dur: 25, delay: -16, drift: -20, opacity: 0.48 },
    { symbol: '❄', tone: 'pearl', x: 25, size: 0.95, dur: 18, delay: -4, drift: 20, opacity: 0.7 },
    { symbol: '✦', tone: 'gold', x: 31, size: 0.78, dur: 24, delay: -14, drift: -24, opacity: 0.48 },
    { symbol: '❅', tone: 'rose', x: 37, size: 1.0, dur: 20, delay: -9, drift: 22, opacity: 0.46 },
    { symbol: '❄', tone: 'pearl', x: 43, size: 1.1, dur: 22, delay: -18, drift: -26, opacity: 0.72 },
    { symbol: '✧', tone: 'gold', x: 49, size: 0.85, dur: 26, delay: -7, drift: 18, opacity: 0.5 },
    { symbol: '❅', tone: 'pearl', x: 55, size: 0.95, dur: 19, delay: -13, drift: -22, opacity: 0.68 },
    { symbol: '✦', tone: 'rose', x: 61, size: 0.82, dur: 23, delay: -3, drift: 24, opacity: 0.48 },
    { symbol: '❄', tone: 'gold', x: 67, size: 1.08, dur: 21, delay: -17, drift: -20, opacity: 0.52 },
    { symbol: '❅', tone: 'pearl', x: 73, size: 1.15, dur: 24, delay: -8, drift: 26, opacity: 0.74 },
    { symbol: '✧', tone: 'rose', x: 79, size: 0.8, dur: 20, delay: -15, drift: -18, opacity: 0.46 },
    { symbol: '❄', tone: 'gold', x: 85, size: 0.98, dur: 22, delay: -5, drift: 22, opacity: 0.54 },
    { symbol: '✦', tone: 'pearl', x: 90, size: 0.9, dur: 25, delay: -19, drift: -24, opacity: 0.7 },
    { symbol: '❅', tone: 'gold', x: 95, size: 1.05, dur: 18, delay: -10, drift: -16, opacity: 0.52 }
  ];
}
