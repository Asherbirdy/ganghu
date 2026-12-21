import { HttpContextToken } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';

/** 單次請求可覆寫的 HttpContextToken */
export const HTTP_BASE_URL = new HttpContextToken<string | undefined>(() => undefined);
export const HTTP_TIMEOUT = new HttpContextToken<number>(() => 10000);
export const HTTP_ABORT_REPETITIVE = new HttpContextToken<boolean>(() => true);
export const HTTP_SKIP_ERROR_HANDLE = new HttpContextToken<boolean>(() => false);
export const HTTP_CUSTOM_INTERCEPTORS = new HttpContextToken<HttpInterceptorFn[]>(() => []);
