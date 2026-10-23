import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { ESTADO_LABEL, Job } from '../../core/models/job.model';
import { JobsService } from '../../core/services/jobs.service';
import { formatPago } from '../../core/utils/format';
import { RateJobModal } from '../../shared/rate-job-modal/rate-job-modal';

@Component({
  selector: 'app-my-jobs',
  imports: [Header, Footer, DatePipe, RateJobModal],
  templateUrl: './my-jobs.html',
  styleUrl: './my-jobs.css',
})
export class MyJobs implements OnInit {
  private readonly jobsService = inject(JobsService);

  protected readonly activeTab = signal<'publicados' | 'postulados'>('publicados');

  protected readonly publishedJobs = signal<Job[]>([]);
  protected readonly appliedJobs = signal<Job[]>([]);
  protected readonly loadingPublished = signal(true);
  protected readonly loadingApplied = signal(true);
  protected readonly error = signal('');

  protected readonly jobToRate = signal<Job | null>(null);

  protected readonly estadoLabel = ESTADO_LABEL;
  protected readonly formatPago = formatPago;

  ngOnInit(): void {
    this.jobsService.getPosted().subscribe({
      next: (jobs) => {
        this.publishedJobs.set(jobs);
        this.loadingPublished.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar tus jobs.');
        this.loadingPublished.set(false);
      },
    });

    this.jobsService.getWorked().subscribe({
      next: (jobs) => {
        this.appliedJobs.set(jobs);
        this.loadingApplied.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar tus jobs.');
        this.loadingApplied.set(false);
      },
    });
  }

  deleteJob(jobId: number): void {
    this.error.set('');
    this.jobsService.delete(jobId).subscribe({
      next: () => this.publishedJobs.update((jobs) => jobs.filter((j) => j.id !== jobId)),
      error: () => this.error.set('No se pudo eliminar el job.'),
    });
  }

  abandonJob(jobId: number): void {
    this.error.set('');
    this.jobsService.abandon(jobId).subscribe({
      next: () => this.appliedJobs.update((jobs) => jobs.filter((j) => j.id !== jobId)),
      error: () => this.error.set('No se pudo abandonar el job.'),
    });
  }

  onFinalized(jobId: number): void {
    this.publishedJobs.update((jobs) =>
      jobs.map((j) => (j.id === jobId ? { ...j, estado: 'FINALIZADO' } : j)),
    );
    this.jobToRate.set(null);
  }

  showPublished(): void {
    this.activeTab.set('publicados');
  }

  showApplied(): void {
    this.activeTab.set('postulados');
  }
}
