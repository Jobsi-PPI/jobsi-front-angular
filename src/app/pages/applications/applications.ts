import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmService } from '../../core/services/confirm.service';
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
  private readonly confirm = inject(ConfirmService);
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

  async choose(group: ApplicationGroup, solicitudId: number): Promise<void> {
    const candidato = group.candidatos.find((c) => c.solicitudId === solicitudId);
    const ok = await this.confirm.ask({
      title: '¿Elegir a este candidato?',
      message: `Asignarás "${group.job.titulo}" a ${candidato?.nombreUsuario ?? 'este candidato'} y se cerrarán las demás postulaciones.`,
      confirmText: 'Elegir candidato',
    });
    if (!ok) return;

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
