import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (req.url.includes('/api/auth/')) {
    return next(req);
  }

  const withAuth = (token: string) =>
    req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });

  const token = authService.getToken();

  return next(token ? withAuth(token) : req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) {
        return throwError(() => error);
      }

      return authService.refreshToken().pipe(
        switchMap((res) => {
          if (!res.success || !res.data?.token) {
            return throwError(() => error);
          }
          return next(withAuth(res.data.token));
        }),
        catchError((refreshErr) => {
          authService.clearSession();
          return throwError(() => refreshErr);
        })
      );
    })
  );
};
