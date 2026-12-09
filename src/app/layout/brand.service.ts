import { Injectable, inject, signal, computed } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class BrandService {
  private readonly router = inject(Router);
  private readonly url = signal(this.router.url);

  constructor() {
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) this.url.set(e.urlAfterRedirects);
    });
  }

  /**
   * Logo in base alla sezione:
   * - unghie (nails) -> logo-nails
   * - borse (bag) e creazioni -> logo-borse
   * - home e chi-sono -> logo-principale
   */
  logo = computed(() => {
    const currentUrl = this.url();
    if (currentUrl.startsWith('/unghie')) {
      return '/logo-nails.jpg';
    }
    if (
      currentUrl.startsWith('/borse') ||
      currentUrl.startsWith('/creazioni') ||
      currentUrl.startsWith('/decorazioni')
    ) {
      return '/logo-borse.jpg';
    }
    return '/logo-principale.jpg';
  });
}
