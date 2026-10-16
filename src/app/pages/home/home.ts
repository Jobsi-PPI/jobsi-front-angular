import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { JobCard } from '../../shared/job-card/job-card';
import { CreateJobModal } from '../../shared/create-job-modal/create-job-modal';
import { Job } from '../../core/models/job.model';
import { AuthService } from '../../core/services/auth.service';
import { JobsService } from '../../core/services/jobs.service';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, JobCard, CreateJobModal],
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

  /** Más recientes primero, como en el front de React. */
  protected readonly jobs = computed(() =>
    [...this.allJobs()].sort(
      (a, b) =>
        new Date(b.fechaPublicacion ?? 0).getTime() - new Date(a.fechaPublicacion ?? 0).getTime(),
    ),
  );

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
