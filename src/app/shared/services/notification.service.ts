import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppSnackbarComponent, SnackbarType } from '@shared/components/app-snackbar/app-snackbar.component';
import { APP_CONSTANTS } from '@core/constants/app.constants';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly snackBar = inject(MatSnackBar);

  show(message: string, type: SnackbarType = 'info', action?: string): void {
    this.snackBar.openFromComponent(AppSnackbarComponent, {
      data: { message, type, action },
      duration: APP_CONSTANTS.SNACKBAR_DURATION_MS,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: [`snackbar-${type}`],
    });
  }

  success(message: string, action?: string): void {
    this.show(message, 'success', action);
  }

  error(message: string, action?: string): void {
    this.show(message, 'error', action);
  }

  warning(message: string, action?: string): void {
    this.show(message, 'warning', action);
  }

  info(message: string, action?: string): void {
    this.show(message, 'info', action);
  }
}
