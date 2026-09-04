import { Component, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';

interface PublishedJob {
  id: number;
  titulo: string;
  descripcion: string;
  pago: string;
  ubicacion: string;
  estado: 'Abierto' | 'En progreso' | 'Finalizado';
}

interface AppliedJob {
  id: number;
  titulo: string;
  descripcion: string;
  pago: string;
  ubicacion: string;
  solicitadoPor: string;
  tiempoLimite: string;
}

@Component({
  selector: 'app-my-jobs',
  imports: [Header, Footer],
  templateUrl: './my-jobs.html',
  styleUrl: './my-jobs.css',
})
export class MyJobs {
  protected readonly activeTab = signal<'publicados' | 'postulados'>('publicados');

  protected readonly publishedJobs: PublishedJob[] = [
    {
      id: 1,
      titulo: 'Ayuda con taller de Cálculo II',
      descripcion: 'Necesito ayuda resolviendo un taller de límites y derivadas.',
      pago: '$30.000',
      ubicacion: 'Campus principal',
      estado: 'Abierto',
    },
    {
      id: 2,
      titulo: 'Impresión y anillado de trabajo final',
      descripcion: 'Imprimir y anillar 3 copias de un documento de 80 páginas.',
      pago: '$15.000',
      ubicacion: 'A domicilio',
      estado: 'En progreso',
    },
  ];

  protected readonly appliedJobs: AppliedJob[] = [
    {
      id: 3,
      titulo: 'Asesoría en Bases de Datos',
      descripcion: 'Explicar normalización y ayudar a modelar un diagrama ER.',
      pago: '$25.000/hora',
      ubicacion: 'Virtual',
      solicitadoPor: 'Julián Torres',
      tiempoLimite: '2 días restantes',
    },
  ];

  showPublished(): void {
    this.activeTab.set('publicados');
  }

  showApplied(): void {
    this.activeTab.set('postulados');
  }
}
