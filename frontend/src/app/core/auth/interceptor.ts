import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  const isAuthRequest = req.url.includes('/api/auth/');

  let clonedReq = req;
  if (token && !isAuthRequest) {
    clonedReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(clonedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // When the refresh call itself fails, log out instead of retrying it.
      if (isAuthRequest && req.url.includes('/refresh')) {
        authService.logout();
        return throwError(() => error);
      }

      if (error.status === 401 && !isAuthRequest) {
        return authService.refreshToken().pipe(
          switchMap((res) => {
            if (res.success && res.data?.token) {
              return next(
                req.clone({ setHeaders: { Authorization: `Bearer ${res.data.token}` } })
              );
            }

            authService.logout();
            return throwError(() => error);
          }),
          catchError((refreshErr) => {
            authService.logout();
            return throwError(() => refreshErr);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
