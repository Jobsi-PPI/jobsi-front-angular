import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Applicant, ApplicationGroup } from '../models/application.model';
import { JobsService } from './jobs.service';

@Injectable({ providedIn: 'root' })
export class ApplicationsService {
  private readonly http = inject(HttpClient);
  private readonly jobsService = inject(JobsService);
  private readonly api = `${environment.apiUrl}/v1`;

  /** Total de postulaciones pendientes por revisar (badge del menú). */
  readonly pendingCount = signal(0);

  /** Postulantes de un job propio. */
  getByJob(jobId: number): Observable<Applicant[]> {
    return this.http.get<Applicant[]>(`${this.api}/requests/job/${jobId}`);
  }

  /** Asigna el job al candidato elegido y cierra las demás postulaciones. */
  choose(jobId: number, solicitudId: number): Observable<unknown> {
    return this.http.patch(`${this.api}/jobs/apply-job/${jobId}`, null, {
      params: { solicitudId },
    });
  }

  /** Jobs propios pendientes que ya tienen al menos un postulante. */
  loadGroups(): Observable<ApplicationGroup[]> {
    return this.jobsService.getPosted().pipe(
      map((jobs) => jobs.filter((j) => j.estado === 'PENDIENTE')),
      switchMap((jobs) =>
        jobs.length === 0
          ? of([] as ApplicationGroup[])
          : forkJoin(
              jobs.map((job) =>
                this.getByJob(job.id).pipe(
                  catchError(() => of([] as Applicant[])),
                  map((candidatos) => ({
                    job,
                    candidatos: Array.isArray(candidatos) ? candidatos : [],
                  })),
                ),
              ),
            ),
      ),
      map((groups) => groups.filter((g) => g.candidatos.length > 0)),
      tap((groups) => this.setCount(groups)),
    );
  }

  refreshCount(): void {
    this.loadGroups().subscribe({ error: () => this.pendingCount.set(0) });
  }

  setCount(groups: ApplicationGroup[]): void {
    this.pendingCount.set(groups.reduce((sum, g) => sum + g.candidatos.length, 0));
  }
}
