import { Component, Input, inject, signal } from '@angular/core';
import { ConfirmService } from '../../core/services/confirm.service';
import { ESTADO_LABEL, Job } from '../../core/models/job.model';
import { AuthService } from '../../core/services/auth.service';
import { JobsService } from '../../core/services/jobs.service';
import { formatPago, timeAgo } from '../../core/utils/format';

@Component({
  selector: 'app-job-card',
  imports: [],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  private readonly jobsService = inject(JobsService);
  private readonly auth = inject(AuthService);
  private readonly confirm = inject(ConfirmService);

  @Input({ required: true }) job!: Job;

  private readonly hasApplied = signal(false);
  protected readonly applying = signal(false);
  protected readonly error = signal('');

  protected get estadoLabel(): string {
    return ESTADO_LABEL[this.job.estado] ?? this.job.estado;
  }

  protected get pago(): string {
    return formatPago(this.job.pago);
  }

  protected get tiempo(): string {
    return timeAgo(this.job.fechaPublicacion);
  }

  protected get isOwner(): boolean {
    return this.job.solicitanteCorreo === this.auth.user()?.email;
  }

  protected get isDisabled(): boolean {
    return this.isOwner || this.job.estado !== 'PENDIENTE' || this.alreadyApplied || this.applying();
  }

  private get alreadyApplied(): boolean {
    return this.hasApplied() || this.job.yaPostulado === true;
  }

  protected get buttonText(): string {
    if (this.isOwner) return 'No disponible';
    if (this.job.estado !== 'PENDIENTE') return 'Cerrado';
    if (this.alreadyApplied) return 'Ya postulado';
    return 'Postularse';
  }

  protected async apply(): Promise<void> {
    if (this.isDisabled) return;
    const ok = await this.confirm.ask({
      title: '¿Postularte a este Job?',
      message: `Enviarás tu postulación a "${this.job.titulo}".`,
      confirmText: 'Postularme',
    });
    if (!ok) return;

    this.applying.set(true);
    this.error.set('');
    this.jobsService.apply(this.job.id).subscribe({
      next: () => {
        this.hasApplied.set(true);
        this.applying.set(false);
      },
      error: () => {
        this.applying.set(false);
        this.error.set('No se pudo enviar la postulación.');
      },
    });
  }
}
