import { Injectable, inject } from '@angular/core';
import { Observable, from, map, throwError } from 'rxjs';
import { SupabaseService } from '../supabase.service';

export type ReviewCategory = 'unghie' | 'borse' | 'creazioni';

export interface Review {
  name: string;
  rating: number;
  text: string;
  category: ReviewCategory;
  date?: string;
  photoUrl?: string | null;
}

const TABLE = 'Recensioni';
/** Bucket Supabase (privato, accesso via signed URL) dove vengono caricate le foto delle recensioni. */
const BUCKET = 'recensioni';
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

/** Caratteri non ammessi in nome e recensione (anti XSS/injection). */
const FORBIDDEN = /[<>?=;:$%{}[\]\\`|^~#&*+/@"]/g;

/** Restituisce i caratteri vietati presenti nel testo (senza duplicati). */
export function forbiddenChars(s: string): string[] {
  return [...new Set(s.match(FORBIDDEN) ?? [])];
}

/**
 * Ridimensiona (lato lungo max 1600px) e ricomprime l'immagine in JPEG,
 * così le foto dei telefoni stanno sotto il limite di MAX_PHOTO_BYTES.
 */
export async function compressImage(file: File, maxSide = 1600): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('canvas non disponibile');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  for (const quality of [0.82, 0.7, 0.55]) {
    const blob = await new Promise<Blob | null>(res => canvas.toBlob(res, 'image/jpeg', quality));
    if (blob && blob.size <= MAX_PHOTO_BYTES) {
      return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
    }
  }
  throw new Error('impossibile comprimere');
}

@Injectable({ providedIn: 'root' })
export class ReviewsService {
  private readonly supabaseService = inject(SupabaseService);
  private readonly supabase = this.supabaseService.client;

  readonly configured = true;

  /** Carica la foto sul bucket e restituisce il path del file. */
  private async uploadPhoto(file: File): Promise<string> {
    const ext = ALLOWED_TYPES[file.type];
    if (!ext || file.size > MAX_PHOTO_BYTES) throw new Error('Foto non valida');
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await this.supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
    if (error) throw error;
    return path;
  }

  /** Estrae il path nel bucket (supporta anche i vecchi URL pubblici salvati). */
  private toPath(value: string): string {
    const m = new RegExp(/\/recensioni\/([^?]+)/).exec(value);
    return m ? decodeURIComponent(m[1]) : value;
  }

  /** Mappa path -> signed URL (1 ora). */
  private async signUrls(values: string[]): Promise<Map<string, string>> {
    const result = new Map<string, string>();
    const paths = [...new Set(values.map(v => this.toPath(v)))];
    if (!paths.length) return result;
    const { data } = await this.supabase.storage.from(BUCKET).createSignedUrls(paths, 3600);
    for (const d of data ?? []) if (d.path && d.signedUrl) result.set(d.path, d.signedUrl);
    return result;
  }

  send(review: Review, photo?: File | null): Observable<unknown> {
    // Difesa in profondità: pulizia e limiti (il rendering è già escapato da Angular).
    const clean = (s: string, max: number) =>
      s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
    const name = clean(review.name, 50);
    const text = clean(review.text, 200);
    const rating = Math.min(5, Math.max(1, Number(review.rating) || 5));
    const validCategories: ReviewCategory[] = ['unghie', 'borse', 'creazioni'];
    const category: ReviewCategory = validCategories.includes(review.category) ? review.category : 'unghie';
    if (!name || !text || forbiddenChars(name + text).length) return throwError(() => new Error('Campi non validi'));
    return from(
      (async () => {
        await this.supabaseService.ensureSession();
        const foto_url = photo ? await this.uploadPhoto(photo) : null;
        const { error } = await this.supabase.from(TABLE).insert({
          tipologia: category.charAt(0).toUpperCase() + category.slice(1),
          recensione: text,
          nome_utente: name,
          rate: rating,
          foto_url
        });
        if (error) throw error;
        return true;
      })()
    );
  }

  list(category?: ReviewCategory): Observable<Review[]> {
    return from((async () => {
      await this.supabaseService.ensureSession();
      let query = this.supabase.from(TABLE).select('*').order('created_at', { ascending: false });
      if (category === 'creazioni') {
        query = query.or('tipologia.ilike.creazioni,tipologia.ilike.decorazioni');
      } else if (category) {
        query = query.ilike('tipologia', category);
      }
      const { data, error } = await query;
      if (error) throw error;
      const rows = data ?? [];
      const signed = await this.signUrls(rows.map(r => r.foto_url).filter(Boolean));
      return rows.map(r => ({ ...r, foto_url: r.foto_url ? signed.get(this.toPath(r.foto_url)) ?? null : null }));
    })()).pipe(
      map(rows =>
        rows.map(r => {
          const rawCategory = String(r.tipologia).toLowerCase();
          return {
            name: r.nome_utente,
            rating: Number(r.rate),
            text: r.recensione,
            category: (rawCategory === 'decorazioni' ? 'creazioni' : rawCategory) as ReviewCategory,
            date: r.created_at,
            photoUrl: r.foto_url ?? null
          };
        })
      )
    );
  }
}
