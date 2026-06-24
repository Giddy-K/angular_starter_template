import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavbarComponent } from '../navbar/navbar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { LoadingSpinnerComponent } from '@shared/components';
import { LoadingService } from '@core/services/loading.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatSidenavModule,
    NavbarComponent,
    SidebarComponent,
    LoadingSpinnerComponent,
  ],
  template: `
    <mat-sidenav-container class="layout-container">
      <mat-sidenav
        #sidenav
        class="layout-sidenav"
        [mode]="isMobile() ? 'over' : 'side'"
        [opened]="sidenavOpen()"
        (closedStart)="sidenavOpen.set(false)"
      >
        <app-sidebar />
      </mat-sidenav>

      <mat-sidenav-content class="layout-content">
        <app-navbar (menuToggled)="sidenavOpen.set(!sidenavOpen())" />
        <main class="layout-main">
          @if (loadingService.isLoading()) {
            <app-loading-spinner [fullscreen]="true" />
          }
          <router-outlet />
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);
  readonly loadingService = inject(LoadingService);

  readonly sidenavOpen = signal(true);
  readonly isMobile = signal(false);

  constructor() {
    this.breakpointObserver
      .observe([Breakpoints.Handset])
      .pipe(takeUntilDestroyed())
      .subscribe(result => {
        this.isMobile.set(result.matches);
        this.sidenavOpen.set(!result.matches);
      });
  }
}
