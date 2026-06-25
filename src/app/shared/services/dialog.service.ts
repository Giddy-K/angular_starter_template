import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { AppDialogComponent, DialogData } from '@shared/components/app-dialog/app-dialog.component';

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly dialog = inject(MatDialog);

  open(data: DialogData): Observable<boolean | undefined> {
    return this.dialog
      .open(AppDialogComponent, { data, maxWidth: '500px', autoFocus: false })
      .afterClosed();
  }

  confirm(title: string, options?: Partial<Omit<DialogData, 'title'>>): Observable<boolean | undefined> {
    return this.open({ title, ...options });
  }
}
