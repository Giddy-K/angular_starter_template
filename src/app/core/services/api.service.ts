import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '@core/models/api-response.model';
import { SKIP_LOADING } from '@core/interceptors/loading.interceptor';
import { environment } from '@env/environment';

export interface RequestOptions {
  skipLoading?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  private context(opts?: RequestOptions): HttpContext | undefined {
    if (opts?.skipLoading) {
      return new HttpContext().set(SKIP_LOADING, true);
    }
    return undefined;
  }

  get<T>(
    url: string,
    params?: Record<string, string | number | boolean>,
    opts?: RequestOptions,
  ): Observable<ApiResponse<T>> {
    const httpParams = params
      ? new HttpParams({ fromObject: params as Record<string, string> })
      : undefined;
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}${url}`, {
      params: httpParams,
      context: this.context(opts),
    });
  }

  post<T>(url: string, body: unknown, opts?: RequestOptions): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}${url}`, body, {
      context: this.context(opts),
    });
  }

  put<T>(url: string, body: unknown, opts?: RequestOptions): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${this.baseUrl}${url}`, body, {
      context: this.context(opts),
    });
  }

  patch<T>(url: string, body: unknown, opts?: RequestOptions): Observable<ApiResponse<T>> {
    return this.http.patch<ApiResponse<T>>(`${this.baseUrl}${url}`, body, {
      context: this.context(opts),
    });
  }

  delete<T>(url: string, opts?: RequestOptions): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(`${this.baseUrl}${url}`, {
      context: this.context(opts),
    });
  }
}
