import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { RatingStars } from '../../shared/rating-stars/rating-stars';
import { UserProfile } from '../../core/models/user.model';
import { AuthService } from '../../core/services/auth.service';
import { UsersService } from '../../core/services/users.service';

@Component({
  selector: 'app-profile',
  imports: [Header, Footer, RatingStars],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private readonly usersService = inject(UsersService);
  private readonly auth = inject(AuthService);

  private readonly perfil = signal<UserProfile | null>(null);

  /** Datos del backend; si aún no llegan, usa los del JWT (igual que React). */
  protected readonly user = computed(() => {
    const perfil = this.perfil();
    const session = this.auth.user();
    return {
      nombre: perfil?.nombre ?? session?.nombre ?? '',
      correo: perfil?.correo ?? session?.email ?? '',
      genero: perfil?.genero ?? session?.genero ?? 'No especificado',
    };
  });

  protected readonly rating = computed(() => this.perfil()?.valoracionPromedio ?? 0);

  ngOnInit(): void {
    this.usersService.getProfile().subscribe({
      next: (perfil) => this.perfil.set(perfil),
      error: () => {
        // Se mantiene el fallback con los datos de la sesión
      },
    });
  }
}
