import { Injectable, inject, signal, computed } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class BrandService {
  private router = inject(Router);
  private url = signal(this.router.url);

  constructor() {
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) this.url.set(e.urlAfterRedirects);
    });
  }

  /** Logo in base alla sezione: borse -> logo-borse, altrimenti logo-nails. */
  logo = computed(() =>
    this.url().startsWith('/borse') ? '/logo-borse.jpg' : '/logo-nails.jpg'
  );
}
