import { Injectable, inject, signal, computed } from '@angular/core';
import { Observable, throwError, map, tap } from 'rxjs';
import { Router } from '@angular/router';
import { ApiService } from '@core/services/api.service';
import { StorageService } from '@core/services/storage.service';
import { User, UserRole } from '@core/auth/models/user.model';
import { AuthResponse, LoginCredentials } from '@core/auth/models/auth-response.model';
import { APP_CONSTANTS } from '@core/constants/app.constants';
import { API_ENDPOINTS } from '@core/constants/api.constants';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly router = inject(Router);

  private readonly _currentUser = signal<User | null>(this.loadStoredUser());

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  login(credentials: LoginCredentials): Observable<{ data: AuthResponse; message: string; success: boolean }> {
    return this.api.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials).pipe(
      tap(response => {
        if (response.success) {
          this.storeSession(response.data);
        }
      }),
    );
  }

  refresh(): Observable<string> {
    const refreshToken = this.storage.getItem(APP_CONSTANTS.REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    return this.api
      .post<{ accessToken: string }>(API_ENDPOINTS.AUTH.REFRESH, { refreshToken }, { skipLoading: true })
      .pipe(
        tap(response => {
          this.storage.setItem(APP_CONSTANTS.TOKEN_KEY, response.data.accessToken);
        }),
        map(response => response.data.accessToken),
      );
  }

  logout(): void {
    this.storage.removeItem(APP_CONSTANTS.TOKEN_KEY);
    this.storage.removeItem(APP_CONSTANTS.REFRESH_TOKEN_KEY);
    this.storage.removeItem('current_user');
    this._currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return this.storage.getItem(APP_CONSTANTS.TOKEN_KEY);
  }

  hasRole(role: UserRole): boolean {
    return this._currentUser()?.roles.includes(role) ?? false;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  private storeSession(data: AuthResponse): void {
    this.storage.setItem(APP_CONSTANTS.TOKEN_KEY, data.accessToken);
    this.storage.setItem(APP_CONSTANTS.REFRESH_TOKEN_KEY, data.refreshToken);
    this.storage.setJson('current_user', data.user);
    this._currentUser.set(data.user);
  }

  private loadStoredUser(): User | null {
    return this.storage.getJson<User>('current_user');
  }
}
