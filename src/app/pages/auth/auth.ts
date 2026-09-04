import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  protected readonly isLogin = signal(true);
  protected readonly showPassword = signal(false);
  protected readonly showConfirmPassword = signal(false);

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
