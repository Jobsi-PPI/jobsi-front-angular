import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationsService } from '../../core/services/applications.service';
import { ConfirmService } from '../../core/services/confirm.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly confirm = inject(ConfirmService);
  private readonly applications = inject(ApplicationsService);

  protected readonly pendingCount = this.applications.pendingCount;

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

  ngOnInit(): void {
    this.applications.refreshCount();
  }

  toggleFilter(): void {
    this.isFilterOpen.update((v) => !v);
  }

  toggleDrawer(): void {
    this.isDrawerOpen.update((v) => !v);
  }

  async logout(): Promise<void> {
    this.closeDrawer();
    const ok = await this.confirm.ask({
      title: '¿Cerrar sesión?',
      message: 'Tendrás que iniciar sesión de nuevo para volver a entrar.',
      confirmText: 'Cerrar sesión',
      danger: true,
    });
    if (ok) this.auth.logout();
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }
}
