import { Component, inject, OnInit } from '@angular/core';
import { DashboardStore } from './dashboard.store';
import { AuthService } from '@core/auth/services/auth.service';
import { AppCardComponent, LoadingSpinnerComponent, EmptyStateComponent, ErrorStateComponent } from '@shared/components';
import { TimeAgoPipe } from '@shared/pipes';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    AppCardComponent,
    LoadingSpinnerComponent,
    EmptyStateComponent,
    ErrorStateComponent,
    TimeAgoPipe,
  ],
  providers: [DashboardStore],
  template: `
    <div class="dashboard">
      <header class="dashboard__header">
        <h1>Dashboard</h1>
        <p>Welcome back, {{ currentUser()?.firstName ?? 'User' }}</p>
      </header>

      @if (store.loading()) {
        <app-loading-spinner />
      } @else {
        @if (store.error(); as error) {
          <app-error-state [errorMessage]="error" (retryClicked)="store.loadItems()" />
        } @else if (store.isEmpty()) {
          <app-empty-state
            icon="dashboard"
            title="No items yet"
            message="Your dashboard items will appear here."
            actionLabel="Refresh"
            (actionClicked)="store.loadItems()"
          />
        } @else {
          <div class="dashboard__grid">
            @for (item of store.items(); track item.id) {
              <app-card [title]="item.title" [subtitle]="item.createdAt | timeAgo">
                <p>{{ item.description }}</p>
              </app-card>
            }
          </div>
        }
      }
    </div>
  `,
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  readonly store = inject(DashboardStore);
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;

  ngOnInit(): void {
    this.store.loadItems();
  }
}
