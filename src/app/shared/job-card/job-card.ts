import { Component, Input } from '@angular/core';

export interface Job {
  id: number;
  titulo: string;
  usuario: string;
  descripcion: string;
  pago: string;
  ubicacion: string;
  estado: 'Abierto' | 'En progreso' | 'Finalizado';
  tiempo: string;
}

@Component({
  selector: 'app-job-card',
  imports: [],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  @Input({ required: true }) job!: Job;
}
