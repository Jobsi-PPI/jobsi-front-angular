import { Job } from './job.model';

export interface Applicant {
  solicitudId: number;
  nombreUsuario: string;
  correoUsuario: string;
  fechaSolicitud: string;
  valoracionPromedio?: number | null;
}

/** Un job propio pendiente junto con quienes se postularon a él. */
export interface ApplicationGroup {
  job: Job;
  candidatos: Applicant[];
}

export interface RatingScore {
  categoria: string;
  puntuacion: number;
}

export const RATING_CATEGORIES = [
  'Calidad',
  'Puntualidad',
  'Comunicacion',
  'Profesionalismo',
  'Recomendacion',
] as const;
