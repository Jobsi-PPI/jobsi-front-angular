import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { JobCard } from '../../shared/job-card/job-card';
import { CreateJobModal } from '../../shared/create-job-modal/create-job-modal';
import { Job } from '../../core/models/job.model';
import { AuthService } from '../../core/services/auth.service';
import { JobsService } from '../../core/services/jobs.service';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, JobCard, CreateJobModal, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly jobsService = inject(JobsService);
  private readonly auth = inject(AuthService);

  protected readonly isModalOpen = signal(false);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  private readonly allJobs = signal<Job[]>([]);

  // Filtros
  protected readonly search = signal('');
  protected readonly categoria = signal('');
  protected readonly ubicacion = signal('');
  protected readonly tipoPago = signal('');
  protected readonly pagoMin = signal<number | null>(null);
  protected readonly pagoMax = signal<number | null>(null);
  protected readonly orden = signal<'recientes' | 'mejor-pagados'>('recientes');

  private static distinct(values: (string | undefined)[]): string[] {
    return [...new Set(values.filter((v): v is string => !!v))].sort();
  }
  protected readonly categorias = computed(() => Home.distinct(this.allJobs().map((j) => j.categoria)));
  protected readonly ubicaciones = computed(() => Home.distinct(this.allJobs().map((j) => j.ubicacion)));
  protected readonly tiposPago = computed(() => Home.distinct(this.allJobs().map((j) => j.tipoPago)));

  protected readonly hasFilters = computed(
    () =>
      !!(this.search().trim() || this.categoria() || this.ubicacion() || this.tipoPago()) ||
      this.pagoMin() !== null ||
      this.pagoMax() !== null,
  );

  /** Jobs filtrados; por defecto los más recientes primero, como en React. */
  protected readonly jobs = computed(() => {
    const q = this.search().trim().toLowerCase();
    const min = this.pagoMin();
    const max = this.pagoMax();
    const list = this.allJobs().filter(
      (j) =>
        (!q || j.titulo.toLowerCase().includes(q) || j.descripcion?.toLowerCase().includes(q)) &&
        (!this.categoria() || j.categoria === this.categoria()) &&
        (!this.ubicacion() || j.ubicacion === this.ubicacion()) &&
        (!this.tipoPago() || j.tipoPago === this.tipoPago()) &&
        (min === null || j.pago >= min) &&
        (max === null || j.pago <= max),
    );
    const fecha = (j: Job) => new Date(j.fechaPublicacion ?? 0).getTime();
    return list.sort((x, y) =>
      this.orden() === 'mejor-pagados' ? y.pago - x.pago : fecha(y) - fecha(x),
    );
  });

  protected readonly pagoInvalido = computed(
    () => this.pagoMin() !== null && this.pagoMax() !== null && this.pagoMin()! > this.pagoMax()!,
  );

  clearFilters(): void {
    this.search.set('');
    this.categoria.set('');
    this.ubicacion.set('');
    this.tipoPago.set('');
    this.pagoMin.set(null);
    this.pagoMax.set(null);
    this.orden.set('recientes');
  }

  protected readonly userName = computed(() => this.auth.user()?.nombre ?? 'Usuario');

  ngOnInit(): void {
    this.jobsService.getAll().subscribe({
      next: (jobs) => {
        this.allJobs.set(jobs);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los jobs. Intenta de nuevo más tarde.');
        this.loading.set(false);
      },
    });
  }

  onJobCreated(job: Job): void {
    this.allJobs.update((jobs) => [...jobs, job]);
    this.closeModal();
  }

  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }
}
