import { Injectable, inject } from '@angular/core';
import { Observable, from, map, throwError } from 'rxjs';
import { SupabaseService } from '../supabase.service';

export type ReviewCategory = 'unghie' | 'borse';

export interface Review {
  name: string;
  rating: number;
  text: string;
  category: ReviewCategory;
  date?: string;
}

const TABLE = 'Recensioni';

/** Caratteri non ammessi in nome e recensione (anti XSS/injection). */
const FORBIDDEN = /[<>?=;:$%{}\[\]\\`|^~#&*+\/@"]/g;

/** Restituisce i caratteri vietati presenti nel testo (senza duplicati). */
export function forbiddenChars(s: string): string[] {
  return [...new Set(s.match(FORBIDDEN) ?? [])];
}

@Injectable({ providedIn: 'root' })
export class ReviewsService {
  private supabase = inject(SupabaseService).client;

  readonly configured = true;

  send(review: Review): Observable<unknown> {
    // Difesa in profondità: pulizia e limiti (il rendering è già escapato da Angular).
    const clean = (s: string, max: number) =>
      s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
    const name = clean(review.name, 50);
    const text = clean(review.text, 200);
    const rating = Math.min(5, Math.max(1, Number(review.rating) || 5));
    const category: ReviewCategory = review.category === 'borse' ? 'borse' : 'unghie';
    if (!name || !text || forbiddenChars(name + text).length) return throwError(() => new Error('Campi non validi'));
    return from(
      this.supabase
        .from(TABLE)
        .insert({
          tipologia: category.charAt(0).toUpperCase() + category.slice(1),
          recensione: text,
          nome_utente: name,
          rate: rating
        })
        .then(({ error }) => {
          if (error) throw error;
          return true;
        })
    );
  }

  list(category?: ReviewCategory): Observable<Review[]> {
    let query = this.supabase.from(TABLE).select('*').order('created_at', { ascending: false });
    if (category) query = query.ilike('tipologia', category);
    return from(query.then(({ data, error }) => {
      if (error) throw error;
      return data ?? [];
    })).pipe(
      map(rows =>
        rows.map(r => ({
          name: r.nome_utente,
          rating: Number(r.rate),
          text: r.recensione,
          category: String(r.tipologia).toLowerCase() as ReviewCategory,
          date: r.created_at
        }))
      )
    );
  }
}
