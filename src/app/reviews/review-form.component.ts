import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAX_PHOTO_BYTES, Review, ReviewCategory, ReviewsService, compressImage, forbiddenChars } from './reviews.service';

@Component({
  selector: 'app-review-form',
  imports: [FormsModule],
  templateUrl: './review-form.component.html',
  styleUrl: './review-form.component.scss'
})
export class ReviewFormComponent {
  private service = inject(ReviewsService);

  /** Se impostata la categoria è fissa; nella home l'utente la sceglie. */
  category = input<ReviewCategory | null>(null);

  configured = this.service.configured;
  stars = [1, 2, 3, 4, 5];

  name = '';
  rating = 5;
  text = '';
  chosenCategory: ReviewCategory = 'unghie';

  photo: File | null = null;
  photoError = signal('');

  async onPhoto(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.photoError.set('');
    this.photo = null;
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.photoError.set('Il file scelto non è un\'immagine.');
      input.value = '';
      return;
    }
    try {
      const compressed = await compressImage(file);
      if (compressed.size > MAX_PHOTO_BYTES) throw new Error('too big');
      this.photo = compressed;
    } catch {
      this.photoError.set('Impossibile elaborare la foto, prova con un\'altra immagine (JPG o PNG).');
      input.value = '';
    }
  }

  status = signal<'idle' | 'sending' | 'ok' | 'error'>('idle');

  fill(s: number): number {
    return Math.max(0, Math.min(1, this.rating - (s - 1))) * 100;
  }

  /** Caratteri vietati attualmente presenti in nome o recensione. */
  badChars(): string {
    return forbiddenChars(this.name + this.text).join(' ');
  }

  /** Vero dopo un tentativo di invio con campi vuoti. */
  showEmpty = signal(false);

  emptyFields(): string[] {
    const missing: string[] = [];
    if (!this.name.trim()) missing.push('Nome');
    if (!this.text.trim()) missing.push('Recensione');
    return missing;
  }

  onSubmit() {
    if (this.emptyFields().length) {
      this.showEmpty.set(true);
      return;
    }
    this.showEmpty.set(false);
    this.submit();
  }

  submit() {
    if (this.badChars()) return;
    const review: Review = {
      name: this.name.trim(),
      rating: this.rating,
      text: this.text.trim(),
      category: this.category() ?? this.chosenCategory
    };
    this.status.set('sending');
    this.service.send(review, this.photo).subscribe({
      next: () => {
        this.status.set('ok');
        this.name = '';
        this.text = '';
        this.rating = 5;
        this.photo = null;
      },
      error: () => this.status.set('error')
    });
  }
}
