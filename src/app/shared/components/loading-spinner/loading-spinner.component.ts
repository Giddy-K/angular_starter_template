import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  template: `
    @if (fullscreen()) {
      <div class="loading-overlay">
        <mat-spinner [diameter]="diameter()" />
      </div>
    } @else {
      <div class="loading-inline">
        <mat-spinner [diameter]="diameter()" />
      </div>
    }
  `,
  styleUrl: './loading-spinner.component.scss',
})
export class LoadingSpinnerComponent {
  readonly fullscreen = input(false);
  readonly diameter = input(48);
}
