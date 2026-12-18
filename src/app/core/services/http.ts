import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import { DEFAULT_HTTP_PROFILE } from '@/app/core/config/http.config';
import type { HttpClientProfile } from '@/app/core/config/http.config';
import { ENVIRONMENT } from '@/app/core/tokens/environment';
import {
  HTTP_ABORT_REPETITIVE,
  HTTP_BASE_URL,
  HTTP_SKIP_ERROR_HANDLE,
  HTTP_TIMEOUT,
} from '@/app/core/tokens/http';

export interface ApiResponse<T = unknown> {
  code: number;
  message?: string;
  result: T;
}

export interface HttpRequestOptions {
  params?: Record<string, string | number | boolean | null | undefined>;
  headers?: HttpHeaders | Record<string, string | string[]>;
  timeout?: number;
  abortRepetitiveRequest?: boolean;
  skipErrorHandle?: boolean;
}

export interface HttpRequestClient {
  get: <T>(url: string, options?: HttpRequestOptions) => Observable<T>;
  post: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>;
  put: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>;
  patch: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>;
  delete: <T>(url: string, options?: HttpRequestOptions) => Observable<T>;
}

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient);
  private readonly env = inject(ENVIRONMENT);

  /** 建立帶有獨立 baseUrl 與 headers 的請求實例 */
  createClient(profile: HttpClientProfile = DEFAULT_HTTP_PROFILE): HttpRequestClient {
    return {
      get: <T>(url: string, options?: HttpRequestOptions) =>
        this.http.get<T>(url, this.buildOptions(profile, options)),
      post: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
        this.http.post<T>(url, body ?? null, this.buildOptions(profile, options)),
      put: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
        this.http.put<T>(url, body ?? null, this.buildOptions(profile, options)),
      patch: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
        this.http.patch<T>(url, body ?? null, this.buildOptions(profile, options)),
      delete: <T>(url: string, options?: HttpRequestOptions) =>
        this.http.delete<T>(url, this.buildOptions(profile, options)),
    };
  }

  get<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.get<T>(url, this.buildOptions(DEFAULT_HTTP_PROFILE, options));
  }

  post<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.post<T>(url, body ?? null, this.buildOptions(DEFAULT_HTTP_PROFILE, options));
  }

  put<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.put<T>(url, body ?? null, this.buildOptions(DEFAULT_HTTP_PROFILE, options));
  }

  patch<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.patch<T>(url, body ?? null, this.buildOptions(DEFAULT_HTTP_PROFILE, options));
  }

  delete<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.delete<T>(url, this.buildOptions(DEFAULT_HTTP_PROFILE, options));
  }

  private buildOptions(profile: HttpClientProfile, options?: HttpRequestOptions): {
    params?: HttpParams;
    headers: HttpHeaders;
    context: HttpContext;
  } {
    const context = new HttpContext();
    const profileBaseUrl = this.env[profile.baseUrlEnvKey];

    if (profileBaseUrl) {
      context.set(HTTP_BASE_URL, profileBaseUrl);
    }
    context.set(HTTP_TIMEOUT, options?.timeout ?? profile.timeout);
    context.set(
      HTTP_ABORT_REPETITIVE,
      options?.abortRepetitiveRequest ?? profile.abortRepetitiveRequest,
    );

    if (options?.skipErrorHandle !== undefined) {
      context.set(HTTP_SKIP_ERROR_HANDLE, options.skipErrorHandle);
    }

    let headers = new HttpHeaders(profile.headers);
    if (options?.headers instanceof HttpHeaders) {
      for (const key of options.headers.keys()) {
        const values = options.headers.getAll(key);
        if (values) {
          headers = headers.set(key, values);
        }
      }
    } else if (options?.headers) {
      for (const [key, value] of Object.entries(options.headers)) {
        headers = headers.set(key, value);
      }
    }

    let params: HttpParams | undefined;
    if (options?.params) {
      params = new HttpParams();
      for (const [key, value] of Object.entries(options.params)) {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value));
        }
      }
    }

    return {
      params,
      headers,
      context,
    };
  }
}
