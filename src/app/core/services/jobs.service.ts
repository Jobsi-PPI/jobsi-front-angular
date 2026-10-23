import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RatingScore } from '../models/application.model';
import { CreateJobRequest, Job } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class JobsService {
  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/v1`;

  /** Todos los jobs públicos (Home). */
  getAll(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.api}/public/all-jobs`);
  }

  create(data: CreateJobRequest): Observable<Job> {
    return this.http.post<Job>(`${this.api}/jobs/create`, data);
  }

  /** Postularse a un job. */
  apply(jobId: number): Observable<unknown> {
    return this.http.post(`${this.api}/requests`, { trabajo: jobId });
  }

  /** Jobs publicados por el usuario autenticado. */
  getPosted(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.api}/jobs/posted-by-me`);
  }

  /** Jobs tomados por el usuario autenticado. */
  getWorked(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.api}/jobs/worked-by-me`);
  }

  delete(jobId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/jobs/published/delete/${jobId}`);
  }

  abandon(jobId: number): Observable<unknown> {
    return this.http.patch(`${this.api}/jobs/abandon/${jobId}`, null);
  }

  /** Finaliza un job asignado y califica al estudiante que lo realizó. */
  finalize(jobId: number, puntuaciones: RatingScore[], comentario: string): Observable<unknown> {
    return this.http.patch(`${this.api}/jobs/finalize/${jobId}`, { puntuaciones, comentario });
  }
}
