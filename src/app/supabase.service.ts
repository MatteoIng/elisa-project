import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../environments/environment';

declare global {
  interface Window {
    hcaptcha?: {
      render(el: HTMLElement, opts: Record<string, unknown>): string;
      execute(id: string, opts: { async: true }): Promise<{ response: string }>;
      reset(id: string): void;
    };
  }
}

const HCAPTCHA_SRC = 'https://js.hcaptcha.com/1/api.js?render=explicit';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  readonly client: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);

  private sessionPromise?: Promise<void>;
  private scriptPromise?: Promise<void>;

  /**
   * Garantisce una sessione anonima valida (nessun login per l'utente).
   * L'hCaptcha (invisibile) viene risolto solo quando manca una sessione:
   * poi il JWT viene riusato e rinnovato in automatico da supabase-js.
   * Tutte le query (get, insert, storage) devono attendere questo metodo.
   */
  ensureSession(): Promise<void> {
    this.sessionPromise ??= this.createSession().catch(err => {
      this.sessionPromise = undefined; // permette di riprovare
      throw err;
    });
    return this.sessionPromise;
  }

  private async createSession(): Promise<void> {
    const { data } = await this.client.auth.getSession();
    if (data.session) return;
    const captchaToken = await this.solveCaptcha();
    const { error } = await this.client.auth.signInAnonymously({ options: { captchaToken } });
    if (error) throw error;
  }

  private loadScript(): Promise<void> {
    this.scriptPromise ??= new Promise<void>((resolve, reject) => {
      const s = document.createElement('script');
      s.src = HCAPTCHA_SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        this.scriptPromise = undefined;
        reject(new Error('hCaptcha non caricato'));
      };
      document.head.appendChild(s);
    });
    return this.scriptPromise;
  }

  private async solveCaptcha(): Promise<string> {
    await this.loadScript();
    const hcaptcha = window.hcaptcha;
    if (!hcaptcha) throw new Error('hCaptcha non disponibile');
    const holder = document.createElement('div');
    document.body.appendChild(holder);
    try {
      const id = hcaptcha.render(holder, { sitekey: environment.hcaptchaSiteKey, size: 'invisible' });
      const { response } = await hcaptcha.execute(id, { async: true });
      return response;
    } finally {
      holder.remove();
    }
  }
}
