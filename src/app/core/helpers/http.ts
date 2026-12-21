import { HttpClient, HttpContext, HttpParams } from '@angular/common/http'
import type { HttpHeaders, HttpInterceptorFn } from '@angular/common/http'
import { inject } from '@angular/core'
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

function buildRequestOptions(profile?: HttpClientProfile, options?: HttpRequestOptions): {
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

/** 建立帶有獨立 url 與 interceptors 的請求實例（需於 Injection Context 內呼叫） */
export function createHttpClient(profile?: HttpClientProfile): HttpRequestClient {
  const http = inject(HttpClient)

  return {
    get: <T>(url: string, options?: HttpRequestOptions) =>
      http.get<T>(url, buildRequestOptions(profile, options)),
    post: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
      http.post<T>(url, body ?? null, buildRequestOptions(profile, options)),
    put: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
      http.put<T>(url, body ?? null, buildRequestOptions(profile, options)),
    patch: <T>(url: string, body?: unknown, options?: HttpRequestOptions) =>
      http.patch<T>(url, body ?? null, buildRequestOptions(profile, options)),
    delete: <T>(url: string, options?: HttpRequestOptions) =>
      http.delete<T>(url, buildRequestOptions(profile, options)),
  }
}
