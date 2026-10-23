import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { RatingStars } from '../../shared/rating-stars/rating-stars';
import { ApplicationGroup } from '../../core/models/application.model';
import { ApplicationsService } from '../../core/services/applications.service';
import { formatPago, timeAgo } from '../../core/utils/format';

@Component({
  selector: 'app-applications',
  imports: [Header, Footer, RatingStars, RouterLink],
  templateUrl: './applications.html',
  styleUrl: './applications.css',
})
export class Applications implements OnInit {
  private readonly applications = inject(ApplicationsService);

  protected readonly groups = signal<ApplicationGroup[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly choosing = signal<number | null>(null);

  protected readonly formatPago = formatPago;
  protected readonly timeAgo = timeAgo;

  ngOnInit(): void {
    this.applications.loadGroups().subscribe({
      next: (groups) => {
        this.groups.set(groups);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las postulaciones.');
        this.loading.set(false);
      },
    });
  }

  choose(group: ApplicationGroup, solicitudId: number): void {
    if (!confirm('¿Elegir a este candidato? Se asignará tu Job y se cerrarán las demás postulaciones.')) {
      return;
    }

    this.choosing.set(solicitudId);
    this.error.set('');
    this.applications.choose(group.job.id, solicitudId).subscribe({
      next: () => {
        const remaining = this.groups().filter((g) => g.job.id !== group.job.id);
        this.groups.set(remaining);
        this.applications.setCount(remaining);
        this.choosing.set(null);
      },
      error: () => {
        this.choosing.set(null);
        this.error.set('No se pudo elegir el candidato. Intenta de nuevo más tarde.');
      },
    });
  }
}
