import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSnackBarModule, MatSnackBarRef, MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export type SnackbarType = 'success' | 'error' | 'warning' | 'info';

export interface SnackbarData {
  message: string;
  type: SnackbarType;
  action?: string;
}

@Component({
  selector: 'app-snackbar',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule, MatIconModule, MatButtonModule],
  template: `
    <div class="app-snackbar app-snackbar--{{ data.type }}">
      <mat-icon class="app-snackbar__icon">{{ iconMap[data.type] }}</mat-icon>
      <span class="app-snackbar__message">{{ data.message }}</span>
      @if (data.action) {
        <button mat-button class="app-snackbar__action" (click)="snackRef.dismissWithAction()">
          {{ data.action }}
        </button>
      }
    </div>
  `,
  styleUrl: './app-snackbar.component.scss',
})
export class AppSnackbarComponent {
  readonly snackRef = inject(MatSnackBarRef<AppSnackbarComponent>);
  readonly data: SnackbarData = inject(MAT_SNACK_BAR_DATA);

  readonly iconMap: Record<SnackbarType, string> = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info',
  };
}
