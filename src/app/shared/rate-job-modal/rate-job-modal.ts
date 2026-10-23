import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RATING_CATEGORIES } from '../../core/models/application.model';
import { Job } from '../../core/models/job.model';
import { JobsService } from '../../core/services/jobs.service';

@Component({
  selector: 'app-rate-job-modal',
  imports: [FormsModule],
  templateUrl: './rate-job-modal.html',
  styleUrl: './rate-job-modal.css',
})
export class RateJobModal {
  private readonly jobsService = inject(JobsService);

  @Input({ required: true }) job!: Job;
  @Output() closed = new EventEmitter<void>();
  @Output() finalized = new EventEmitter<number>();

  protected readonly categorias = RATING_CATEGORIES;
  protected readonly stars = [1, 2, 3, 4, 5];

  protected readonly scores = signal<Record<string, number>>(
    Object.fromEntries(RATING_CATEGORIES.map((c) => [c, 0])),
  );
  protected readonly hover = signal<Record<string, number>>({});
  protected readonly comentario = signal('');
  protected readonly submitting = signal(false);
  protected readonly error = signal('');

  setScore(categoria: string, value: number): void {
    this.scores.update((s) => ({ ...s, [categoria]: value }));
  }

  setHover(categoria: string, value: number): void {
    this.hover.update((h) => ({ ...h, [categoria]: value }));
  }

  isActive(categoria: string, star: number): boolean {
    return star <= (this.hover()[categoria] || this.scores()[categoria]);
  }

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    const incomplete = this.categorias.some((c) => this.scores()[c] === 0);
    if (incomplete) {
      this.error.set('Debes calificar todas las categorías antes de finalizar.');
      return;
    }

    this.submitting.set(true);
    this.error.set('');
    const puntuaciones = this.categorias.map((c) => ({ categoria: c, puntuacion: this.scores()[c] }));

    this.jobsService.finalize(this.job.id, puntuaciones, this.comentario()).subscribe({
      next: () => this.finalized.emit(this.job.id),
      error: () => {
        this.submitting.set(false);
        this.error.set('No se pudo finalizar el Job. Intenta de nuevo más tarde.');
      },
    });
  }
}
