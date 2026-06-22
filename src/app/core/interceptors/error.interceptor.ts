import { HttpInterceptorFn, HttpErrorResponse, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '@core/auth/services/auth.service';

let isRefreshing = false;
const accessTokenSubject = new BehaviorSubject<string | null>(null);

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const isAuthUrl = req.url.includes('/auth/login') || req.url.includes('/auth/refresh');

      if (error.status === 401 && !isAuthUrl) {
        return handle401(req, next, authService, router);
      }

      if (error.status === 403) {
        router.navigate(['/dashboard']);
      }

      if (error.status >= 500) {
        console.error('Server error:', error.message);
      }

      return throwError(() => error);
    }),
  );
};

function handle401(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  authService: AuthService,
  router: Router,
) {
  if (isRefreshing) {
    return accessTokenSubject.pipe(
      filter(token => token !== null),
      take(1),
      switchMap(token =>
        next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })),
      ),
    );
  }

  isRefreshing = true;
  accessTokenSubject.next(null);

  return authService.refresh().pipe(
    switchMap(token => {
      isRefreshing = false;
      accessTokenSubject.next(token);
      return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
    }),
    catchError(err => {
      isRefreshing = false;
      authService.logout();
      router.navigate(['/auth/login']);
      return throwError(() => err);
    }),
  );
}
