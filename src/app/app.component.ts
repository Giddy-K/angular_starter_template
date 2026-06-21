import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StorageService } from '@core/services/storage.service';
import { APP_CONSTANTS, Theme } from '@core/constants/app.constants';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent implements OnInit {
  private readonly storage = inject(StorageService);

  ngOnInit(): void {
    this.applyStoredTheme();
    this.watchSystemTheme();
  }

  private applyStoredTheme(): void {
    const stored = this.storage.getItem(APP_CONSTANTS.THEME_KEY) as Theme | null;
    if (stored) {
      document.documentElement.setAttribute('data-theme', stored);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
  }

  private watchSystemTheme(): void {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', e => {
      const stored = this.storage.getItem(APP_CONSTANTS.THEME_KEY);
      if (!stored) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }
}
