import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  // ✅ Do NOT attach token to login API
  const isAuthApi = req.url.includes('/auth/login');

  let authReq = req;

  if (token && !isAuthApi) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error: any) => {

      if (error.status === 401) {

        localStorage.removeItem('token');

        // ✅ PREVENT MULTIPLE REDIRECTS
        if (router.url !== '/login') {
          router.navigate(['/login']);
        }
      }

      return throwError(() => error);
    })
  );
};