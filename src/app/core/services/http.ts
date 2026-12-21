import { HttpClient, HttpContext, HttpParams } from '@angular/common/http'
import type { HttpHeaders, HttpInterceptorFn } from '@angular/common/http'
import { Injectable, inject } from '@angular/core'
import type { Observable } from 'rxjs'
import {
  HTTP_ABORT_REPETITIVE,
  HTTP_BASE_URL,
  HTTP_CUSTOM_INTERCEPTORS,
  HTTP_SKIP_ERROR_HANDLE,
  HTTP_TIMEOUT,
} from '@/app/core/tokens/http'

export interface HttpClientProfile {
  /** API Base URL */
  url: string
  /** 請求超時時間（毫秒） */
  timeout: number
  /** 是否自動取消重複的進行中請求 */
  abortRepetitiveRequest: boolean
  /** 是否攜帶 Cookie（跨站或同站 Cookie 驗證用） */
  withCredentials?: boolean
  /** 該請求實例專屬的攔截器清單 */
  interceptors?: HttpInterceptorFn[]
}

export interface ApiResponse<T = unknown> {
  code: number
  message?: string
  result: T
}

export interface HttpRequestOptions {
  params?: Record<string, string | number | boolean | null | undefined>
  headers?: HttpHeaders | Record<string, string | string[]>
  timeout?: number
  abortRepetitiveRequest?: boolean
  skipErrorHandle?: boolean
  withCredentials?: boolean
  interceptors?: HttpInterceptorFn[]
}

export interface HttpRequestClient {
  get: <T>(url: string, options?: HttpRequestOptions) => Observable<T>
  post: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>
  put: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>
  patch: <T>(url: string, body?: unknown, options?: HttpRequestOptions) => Observable<T>
  delete: <T>(url: string, options?: HttpRequestOptions) => Observable<T>
}

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient)

  /** 建立帶有獨立 url 與 interceptors 的請求實例 */
  createClient(profile: HttpClientProfile): HttpRequestClient {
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
    }
  }

  get<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.get<T>(url, this.buildOptions(undefined, options))
  }

  post<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.post<T>(url, body ?? null, this.buildOptions(undefined, options))
  }

  put<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.put<T>(url, body ?? null, this.buildOptions(undefined, options))
  }

  patch<T>(url: string, body?: unknown, options?: HttpRequestOptions): Observable<T> {
    return this.http.patch<T>(url, body ?? null, this.buildOptions(undefined, options))
  }

  delete<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.http.delete<T>(url, this.buildOptions(undefined, options))
  }

  private buildOptions(profile?: HttpClientProfile, options?: HttpRequestOptions): {
    params?: HttpParams
    headers?: HttpHeaders | Record<string, string | string[]>
    withCredentials?: boolean
    context: HttpContext
  } {
    const context = new HttpContext()

    if (profile?.url) {
      context.set(HTTP_BASE_URL, profile.url)
    }

    const timeoutMs = options?.timeout ?? profile?.timeout
    if (timeoutMs !== undefined) {
      context.set(HTTP_TIMEOUT, timeoutMs)
    }

    const abortRepetitive = options?.abortRepetitiveRequest ?? profile?.abortRepetitiveRequest
    if (abortRepetitive !== undefined) {
      context.set(HTTP_ABORT_REPETITIVE, abortRepetitive)
    }

    if (options?.skipErrorHandle !== undefined) {
      context.set(HTTP_SKIP_ERROR_HANDLE, options.skipErrorHandle)
    }

    const customInterceptors = [
      ...(profile?.interceptors ?? []),
      ...(options?.interceptors ?? []),
    ]
    if (customInterceptors.length > 0) {
      context.set(HTTP_CUSTOM_INTERCEPTORS, customInterceptors)
    }

    let params: HttpParams | undefined
    if (options?.params) {
      params = new HttpParams()
      for (const [key, value] of Object.entries(options.params)) {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value))
        }
      }
    }

    return {
      params,
      headers: options?.headers,
      withCredentials: options?.withCredentials ?? profile?.withCredentials,
      context,
    }
  }
}
