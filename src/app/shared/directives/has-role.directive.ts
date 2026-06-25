import { Directive, input, TemplateRef, ViewContainerRef, inject, effect } from '@angular/core';
import { AuthService } from '@core/auth/services/auth.service';
import { UserRole } from '@core/auth/models/user.model';

@Directive({
  selector: '[appHasRole]',
  standalone: true,
})
export class HasRoleDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly authService = inject(AuthService);

  readonly appHasRole = input<UserRole | UserRole[]>('user');

  constructor() {
    effect(() => {
      const roles = this.appHasRole();
      const required = Array.isArray(roles) ? roles : [roles];
      const hasAccess = this.authService.hasAnyRole(required);

      this.viewContainer.clear();
      if (hasAccess) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });
  }
}
