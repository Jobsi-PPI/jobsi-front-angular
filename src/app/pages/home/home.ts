import { Component, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { JobCard, Job } from '../../shared/job-card/job-card';
import { CreateJobModal } from '../../shared/create-job-modal/create-job-modal';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, JobCard, CreateJobModal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly isModalOpen = signal(false);

  protected readonly jobs: Job[] = [
    {
      id: 1,
      titulo: 'Ayuda con taller de Cálculo II',
      usuario: 'Camila Rojas',
      descripcion:
        'Necesito ayuda resolviendo un taller de límites y derivadas para entregar el viernes.',
      pago: '$30.000',
      ubicacion: 'Campus principal',
      estado: 'Abierto',
      tiempo: 'hace 2 horas',
    },
    {
      id: 2,
      titulo: 'Asesoría en Bases de Datos',
      usuario: 'Julián Torres',
      descripcion:
        'Busco a alguien que me explique normalización y me ayude a modelar un diagrama ER.',
      pago: '$25.000/hora',
      ubicacion: 'Virtual',
      estado: 'Abierto',
      tiempo: 'hace 5 horas',
    },
    {
      id: 3,
      titulo: 'Impresión y anillado de trabajo final',
      usuario: 'Valentina Suárez',
      descripcion:
        'Necesito imprimir y anillar 3 copias de un documento de 80 páginas antes del lunes.',
      pago: '$15.000',
      ubicacion: 'A domicilio',
      estado: 'En progreso',
      tiempo: 'hace 1 día',
    },
    {
      id: 4,
      titulo: 'Corrección de estilo para ensayo',
      usuario: 'Andrés Gómez',
      descripcion: 'Ensayo de 5 páginas sobre ética profesional, necesito revisión de redacción.',
      pago: '$20.000',
      ubicacion: 'Virtual',
      estado: 'Abierto',
      tiempo: 'hace 3 horas',
    },
    {
      id: 5,
      titulo: 'Diseño de logo para proyecto de grado',
      usuario: 'Laura Méndez',
      descripcion: 'Busco un logo simple y moderno para mi proyecto de grado en Marketing.',
      pago: '$50.000',
      ubicacion: 'Virtual',
      estado: 'Abierto',
      tiempo: 'hace 6 horas',
    },
    {
      id: 6,
      titulo: 'Clases de inglés conversacional',
      usuario: 'Santiago Vélez',
      descripcion: 'Quiero practicar conversación en inglés dos veces por semana, nivel B1.',
      pago: '$18.000/hora',
      ubicacion: 'Campus principal',
      estado: 'Abierto',
      tiempo: 'hace 1 día',
    },
  ];

  protected readonly userName = 'Andrés';

  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }
}
