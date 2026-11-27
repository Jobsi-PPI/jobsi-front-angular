import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

/** Agrega el JWT a las peticiones hacia la API y cierra la sesión si el token expiró. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  if (!req.url.startsWith(environment.apiUrl)) return next(req);

  const outgoing = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(outgoing).pipe(
    catchError((err: HttpErrorResponse) => {
      // Con token y 401/403 de una ruta protegida: sesión vencida
      if (token && err.status === 401 && !req.url.includes('/auth/login')) auth.logout();
      return throwError(() => err);
    }),
  );
};
