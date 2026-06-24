import { Component, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface DialogData {
  title: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="app-dialog">
      <div class="app-dialog__header" mat-dialog-title>
        <span>{{ data.title }}</span>
        <button mat-icon-button (click)="dialogRef.close()">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <mat-dialog-content class="app-dialog__content">
        <ng-content />
      </mat-dialog-content>

      <mat-dialog-actions class="app-dialog__actions" align="end">
        <button mat-stroked-button (click)="dialogRef.close(false)">
          {{ data.cancelLabel ?? 'Cancel' }}
        </button>
        <button mat-flat-button color="primary" (click)="dialogRef.close(true)">
          {{ data.confirmLabel ?? 'Confirm' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styleUrl: './app-dialog.component.scss',
})
export class AppDialogComponent {
  readonly dialogRef = inject(MatDialogRef<AppDialogComponent>);
  readonly data: DialogData = inject(MAT_DIALOG_DATA);
}
