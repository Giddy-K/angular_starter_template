import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card class="app-card" [class.app-card--flat]="flat()" [class.app-card--interactive]="interactive()">
      @if (title()) {
        <mat-card-header>
          <mat-card-title>{{ title() }}</mat-card-title>
          @if (subtitle()) {
            <mat-card-subtitle>{{ subtitle() }}</mat-card-subtitle>
          }
        </mat-card-header>
      }
      <mat-card-content>
        <ng-content />
      </mat-card-content>
      <ng-content select="[card-actions]" />
    </mat-card>
  `,
  styleUrl: './app-card.component.scss',
})
export class AppCardComponent {
  readonly title = input('');
  readonly subtitle = input('');
  readonly flat = input(false);
  readonly interactive = input(false);
}
