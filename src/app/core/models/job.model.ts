export type JobEstado = 'PENDIENTE' | 'ASIGNADO' | 'FINALIZADO';

export interface Job {
  id: number;
  titulo: string;
  descripcion: string;
  pago: number;
  tipoPago: string;
  ubicacion: string;
  categoria: string;
  estado: JobEstado;
  solicitanteCorreo: string;
  fechaPublicacion?: string;
  fechaLimite?: string;
  yaPostulado?: boolean;
}

export interface CreateJobRequest {
  titulo: string;
  descripcion: string;
  pago: number;
  tipoPago: string;
  ubicacion: string;
  categoria: string;
}

export const ESTADO_LABEL: Record<JobEstado, string> = {
  PENDIENTE: 'Abierto',
  ASIGNADO: 'En progreso',
  FINALIZADO: 'Finalizado',
};
