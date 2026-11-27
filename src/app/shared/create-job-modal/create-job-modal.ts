import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Job } from '../../core/models/job.model';
import { JobsService } from '../../core/services/jobs.service';
import { REGLAS, apiMessage, validarJob } from '../../core/utils/validators';

@Component({
  selector: 'app-create-job-modal',
  imports: [FormsModule],
  templateUrl: './create-job-modal.html',
  styleUrl: './create-job-modal.css',
})
export class CreateJobModal {
  private readonly jobsService = inject(JobsService);

  @Output() closed = new EventEmitter<void>();
  @Output() created = new EventEmitter<Job>();

  protected readonly ubicaciones = ['Palmas', 'Almendros', 'Terraza', 'P40', 'P13'];
  protected readonly categorias = ['ASESORIAS', 'TAREAS', 'MATERIALES', 'ENTRENAMIENTOS', 'OTRO'];
  protected readonly tiposPago = ['EFECTIVO', 'TRANSFERENCIA', 'INTERCAMBIO', 'OTRO'];

  protected readonly titulo = signal('');
  protected readonly descripcion = signal('');
  protected readonly pago = signal<number | null>(null);
  protected readonly tipoPago = signal('EFECTIVO');
  protected readonly ubicacion = signal('');
  protected readonly categoria = signal('ASESORIAS');

  protected readonly reglas = REGLAS;

  protected readonly submitting = signal(false);
  protected readonly error = signal('');

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    const invalido = validarJob({
      titulo: this.titulo(),
      descripcion: this.descripcion(),
      pago: this.pago(),
      ubicacion: this.ubicacion(),
    });
    if (invalido) {
      this.error.set(invalido);
      return;
    }

    this.submitting.set(true);
    this.error.set('');
    this.jobsService
      .create({
        titulo: this.titulo().trim(),
        descripcion: this.descripcion().trim(),
        pago: Number(this.pago()),
        tipoPago: this.tipoPago(),
        ubicacion: this.ubicacion(),
        categoria: this.categoria(),
      })
      .subscribe({
        next: (job) => this.created.emit(job),
        error: (err) => {
          this.submitting.set(false);
          this.error.set(apiMessage(err, 'Error publicando el Job. Intenta nuevamente.'));
        },
      });
  }
}
