import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly isFilterOpen = signal(false);
  protected readonly isDrawerOpen = signal(false);

  protected readonly categories = [
    'Tareas',
    'Asesorías',
    'Materiales',
    'Servicios',
    'Traducciones',
    'Diseño',
  ];

  toggleFilter(): void {
    this.isFilterOpen.update((v) => !v);
  }

  toggleDrawer(): void {
    this.isDrawerOpen.update((v) => !v);
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }
}
