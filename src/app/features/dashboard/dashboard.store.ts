import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ComponentStore } from '@ngrx/component-store';
import { tapResponse } from '@ngrx/operators';
import { switchMap, tap } from 'rxjs';
import { ApiService } from '@core/services/api.service';
import { API_ENDPOINTS } from '@core/constants/api.constants';
import { APP_CONSTANTS } from '@core/constants/app.constants';

export interface DashboardItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface DashboardState {
  items: DashboardItem[];
  loading: boolean;
  error: string | null;
  page: number;
}

const initialState: DashboardState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
};

@Injectable()
export class DashboardStore extends ComponentStore<DashboardState> {
  private readonly api = inject(ApiService);

  constructor() {
    super(initialState);
  }

  readonly items = toSignal(this.select(s => s.items), { initialValue: [] as DashboardItem[] });
  readonly loading = toSignal(this.select(s => s.loading), { initialValue: false });
  readonly error = toSignal(this.select(s => s.error), { initialValue: null });
  readonly page = toSignal(this.select(s => s.page), { initialValue: 1 });
  readonly isEmpty = toSignal(
    this.select(s => !s.loading && s.items.length === 0),
    { initialValue: true },
  );

  readonly setPage = this.updater((state, page: number) => ({ ...state, page }));

  readonly resetState = this.updater(() => initialState);

  readonly loadItems = this.effect<void>(trigger$ =>
    trigger$.pipe(
      tap(() => this.patchState({ loading: true, error: null })),
      switchMap(() =>
        this.api
          .get<DashboardItem[]>(API_ENDPOINTS.DASHBOARD.ITEMS, {
            page: this.get(s => s.page),
            pageSize: APP_CONSTANTS.DEFAULT_PAGE_SIZE,
          })
          .pipe(
            tapResponse(
              response => this.patchState({ items: response.data, loading: false }),
              (err: { message?: string }) =>
                this.patchState({ error: err.message ?? 'Failed to load items', loading: false }),
            ),
          ),
      ),
    ),
  );
}
