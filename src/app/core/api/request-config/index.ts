import { inject } from '@angular/core'
import { authInterceptor } from '@/app/core/interceptors/auth-interceptor'
import { googleSheetInterceptor } from '@/app/core/interceptors/google-sheet-interceptor'
import { HttpService } from '@/app/core/services/http'
import type { HttpClientProfile, HttpRequestClient } from '@/app/core/services/http'
import { ENVIRONMENT } from '@/app/core/tokens/environment'

export type { HttpClientProfile }

function getApiBaseUrl(): string {
  const env = inject(ENVIRONMENT)
  return env.NG_APP_ENV === 'DEV' ? '/api' : ''
}

/** 主 API 請求實例（不帶 Token，適合公開 API、登入與 refreshToken） */
export function useRequest(): HttpRequestClient {
  return inject(HttpService).createClient({
    url: getApiBaseUrl(),
    timeout: 10000,
    abortRepetitiveRequest: true,
    withCredentials: true,
    interceptors: [],
  })
}

/** 需驗證的 API 請求實例（自動從 AuthStore 帶入 Bearer accessToken） */
export function useAuthRequest(): HttpRequestClient {
  return inject(HttpService).createClient({
    url: getApiBaseUrl(),
    timeout: 10000,
    abortRepetitiveRequest: true,
    withCredentials: true,
    interceptors: [authInterceptor],
  })
}

/** Google Sheet / Apps Script 請求實例 */
export function useGoogleSheetRequest(): HttpRequestClient {
  return inject(HttpService).createClient({
    url: '',
    timeout: 15000,
    abortRepetitiveRequest: true,
    interceptors: [googleSheetInterceptor],
  })
}
