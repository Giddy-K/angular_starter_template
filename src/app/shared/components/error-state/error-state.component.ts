import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AppButtonComponent } from '@shared/components/app-button/app-button.component';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule, MatIconModule, AppButtonComponent],
  template: `
    <div class="error-state">
      <mat-icon class="error-state__icon">error_outline</mat-icon>
      <h3 class="error-state__title">Something went wrong</h3>
      <p class="error-state__message">{{ errorMessage() }}</p>
      @if (showRetry()) {
        <app-button variant="secondary" (clicked)="retryClicked.emit()">
          Try Again
        </app-button>
      }
    </div>
  `,
  styleUrl: './error-state.component.scss',
})
export class ErrorStateComponent {
  readonly errorMessage = input('An unexpected error occurred. Please try again.');
  readonly showRetry = input(true);

  readonly retryClicked = output<void>();
}
