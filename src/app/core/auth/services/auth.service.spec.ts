import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';
import { StorageService } from '@core/services/storage.service';
import { environment } from '@env/environment';
import { API_ENDPOINTS } from '@core/constants/api.constants';
import { APP_CONSTANTS } from '@core/constants/app.constants';
import { AuthResponse } from '@core/auth/models/auth-response.model';
import { ApiResponse } from '@core/models/api-response.model';

const mockUser = {
  id: '1',
  email: 'test@example.com',
  firstName: 'Test',
  lastName: 'User',
  roles: ['user' as const],
  createdAt: new Date().toISOString(),
};

const mockAuthResponse: ApiResponse<AuthResponse> = {
  success: true,
  message: 'Login successful',
  data: {
    accessToken: 'mock-token',
    refreshToken: 'mock-refresh',
    user: mockUser,
    expiresIn: 3600,
  },
};

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let storageService: StorageService;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        AuthService,
        StorageService,
      ],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    storageService = TestBed.inject(StorageService);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('is not authenticated when localStorage is empty on boot', () => {
    expect(service.isAuthenticated()).toBe(false);
    expect(service.currentUser()).toBeNull();
  });

  describe('login()', () => {
    it('stores token and sets currentUser on success', done => {
      service.login({ email: 'test@example.com', password: 'password123' }).subscribe(response => {
        expect(response.success).toBe(true);
        expect(storageService.getItem(APP_CONSTANTS.TOKEN_KEY)).toBe('mock-token');
        expect(service.isAuthenticated()).toBe(true);
        expect(service.currentUser()?.email).toBe('test@example.com');
        done();
      });

      const req = httpMock.expectOne(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`);
      expect(req.request.method).toBe('POST');
      req.flush(mockAuthResponse);
    });

    it('does not authenticate on server error', done => {
      service.login({ email: 'bad@example.com', password: 'wrong' }).subscribe({
        error: () => {
          expect(service.isAuthenticated()).toBe(false);
          expect(service.currentUser()).toBeNull();
          done();
        },
      });

      const req = httpMock.expectOne(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`);
      req.flush({ message: 'Invalid credentials' }, { status: 401, statusText: 'Unauthorized' });
    });
  });

  describe('logout()', () => {
    it('clears user signal and removes token from storage', done => {
      service.login({ email: 'test@example.com', password: 'password123' }).subscribe(() => {
        service.logout();
        expect(service.isAuthenticated()).toBe(false);
        expect(service.currentUser()).toBeNull();
        expect(storageService.getItem(APP_CONSTANTS.TOKEN_KEY)).toBeNull();
        done();
      });

      const req = httpMock.expectOne(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`);
      req.flush(mockAuthResponse);
    });
  });

  describe('hasRole()', () => {
    it('returns true when user has the role', done => {
      service.login({ email: 'test@example.com', password: 'password123' }).subscribe(() => {
        expect(service.hasRole('user')).toBe(true);
        expect(service.hasRole('admin')).toBe(false);
        done();
      });

      httpMock.expectOne(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`).flush(mockAuthResponse);
    });
  });
});
