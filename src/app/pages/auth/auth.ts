import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { REGLAS, apiMessage, requisitosClave, validarRegistro } from '../../core/utils/validators';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-auth',
  imports: [RouterLink, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  protected readonly isLogin = signal(true);
  protected readonly showPassword = signal(false);
  protected readonly showConfirmPassword = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  // Campos compartidos (login y registro)
  protected readonly email = signal('');
  protected readonly password = signal('');

  // Campos del registro
  protected readonly nombre = signal('');
  protected readonly apellidos = signal('');
  protected readonly cedula = signal('');
  protected readonly celular = signal('');
  protected readonly sexo = signal('Femenino');
  protected readonly fechaNacimiento = signal('');
  protected readonly confirmPassword = signal('');

  protected readonly forgotUrl = `${environment.apiUrl}/auth/password/forgot`;
  protected readonly maxDate = new Date().toISOString().split('T')[0];
  protected readonly claveMax = REGLAS.claveMax;

  /** Checklist en vivo de la política de contraseña del back. */
  protected readonly requisitos = computed(() =>
    requisitosClave(this.password(), this.nombre(), this.email()),
  );

  onLoginSubmit(): void {
    if (!this.email().trim() || !this.password()) {
      this.error.set('Ingresa tu correo y contraseña.');
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.email().trim(), this.password()).subscribe({
      next: () => this.router.navigate(['/home']),
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.error.set(apiMessage(err, 'Correo o contraseña incorrectos.'));
      },
    });
  }

  onRegisterSubmit(): void {
    const apellidos = this.apellidos().trim().split(/\s+/).filter(Boolean);
    const camposVacios =
      !this.nombre().trim() ||
      !this.email().trim() ||
      !this.cedula().trim() ||
      !this.celular().trim() ||
      !this.fechaNacimiento() ||
      !this.password() ||
      !this.confirmPassword();

    if (camposVacios) {
      this.error.set('Por favor completa todos los campos del formulario.');
      return;
    }
    if (apellidos.length < 2) {
      this.error.set('Ingresa tu primer y segundo apellido.');
      return;
    }
    const invalido = validarRegistro({
      nombre: this.nombre(),
      primerApellido: apellidos[0],
      segundoApellido: apellidos.slice(1).join(' '),
      email: this.email(),
      cedula: this.cedula(),
      celular: this.celular(),
      fechaNacimiento: this.fechaNacimiento(),
      password: this.password(),
      confirmPassword: this.confirmPassword(),
    });
    if (invalido) {
      this.error.set(invalido);
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.auth
      .register({
        documento: Number(this.cedula()),
        nombre: this.nombre().trim(),
        primerApellido: apellidos[0],
        segundoApellido: apellidos.slice(1).join(' '),
        email: this.email().trim(),
        password: this.password(),
        telefono: this.celular().trim(),
        fechaNacimiento: this.fechaNacimiento(),
        genero: this.sexo(),
        rol: null,
      })
      .subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err: HttpErrorResponse) => {
          this.loading.set(false);
          this.error.set(apiMessage(err, 'Error registrando usuario.'));
        },
      });
  }

  showLogin(): void {
    this.error.set('');
    this.isLogin.set(true);
  }

  showRegister(): void {
    this.error.set('');
    this.isLogin.set(false);
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword.update((v) => !v);
  }
}
