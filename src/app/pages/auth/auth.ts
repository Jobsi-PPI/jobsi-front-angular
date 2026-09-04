import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  private readonly router = inject(Router);

  protected readonly isLogin = signal(true);
  protected readonly showPassword = signal(false);
  protected readonly showConfirmPassword = signal(false);

  onLoginSubmit(): void {
    this.router.navigate(['/home']);
  }

  showLogin(): void {
    this.isLogin.set(true);
  }

  showRegister(): void {
    this.isLogin.set(false);
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword.update((v) => !v);
  }
}
