import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginResponse, RegisterRequest, SessionUser } from '../models/user.model';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly _user = signal<SessionUser | null>(this.readStoredUser());

  readonly token = this._token.asReadonly();
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => !!this._token());

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(tap((res) => this.saveSession(res.token)));
  }

  /** Crea la cuenta y hace login automático, igual que el front de React. */
  register(data: RegisterRequest): Observable<LoginResponse> {
    return this.http
      .post(`${environment.apiUrl}/v1/public/users/create`, data)
      .pipe(switchMap(() => this.login(data.email, data.password)));
  }

  logout(): void {
    this._token.set(null);
    this._user.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.router.navigate(['/auth']);
  }

  private saveSession(jwt: string): void {
    const payload = this.decodeJwt(jwt);
    const user: SessionUser = {
      email: payload['sub'],
      role: payload['role'],
      genero: payload['genero'] ?? null,
      nombre: payload['nombre'] ?? 'Usuario',
      fechaNacimiento: payload['fechaNacimiento'] ?? null,
    };
    localStorage.setItem(TOKEN_KEY, jwt);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this._token.set(jwt);
    this._user.set(user);
  }

  private decodeJwt(jwt: string): Record<string, any> {
    const base64 = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  private readStoredUser(): SessionUser | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as SessionUser) : null;
    } catch {
      return null;
    }
  }
}
