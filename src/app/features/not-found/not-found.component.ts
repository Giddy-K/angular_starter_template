import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AppButtonComponent } from '@shared/components';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule, MatIconModule, AppButtonComponent],
  template: `
    <div class="not-found">
      <mat-icon class="not-found__icon">search_off</mat-icon>
      <h1 class="not-found__code">404</h1>
      <p class="not-found__title">Page not found</p>
      <p class="not-found__message">The page you're looking for doesn't exist or has been moved.</p>
      <app-button variant="primary" routerLink="/dashboard">Go to Dashboard</app-button>
    </div>
  `,
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {}
