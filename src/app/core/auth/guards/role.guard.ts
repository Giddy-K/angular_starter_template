import { inject } from '@angular/core';
import { CanMatchFn, Route, Router } from '@angular/router';
import { AuthService } from '@core/auth/services/auth.service';
import { UserRole } from '@core/auth/models/user.model';

export const roleGuard = (requiredRoles: UserRole[]): CanMatchFn => {
  return (_route: Route) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(['/auth/login']);
    }

    if (authService.hasAnyRole(requiredRoles)) {
      return true;
    }

    return router.createUrlTree(['/dashboard']);
  };
};
