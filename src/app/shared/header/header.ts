import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly auth = inject(AuthService);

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

  logout(): void {
    this.closeDrawer();
    this.auth.logout();
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }
}
