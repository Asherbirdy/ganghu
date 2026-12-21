import { inject } from '@angular/core';
import { googleSheetInterceptor } from '@/app/core/interceptors/google-sheet-interceptor';
import { HttpService } from '@/app/core/services/http';
import type { HttpClientProfile, HttpRequestClient } from '@/app/core/services/http';
import { ENVIRONMENT } from '@/app/core/tokens/environment';

export type { HttpClientProfile };

/** 主 API 請求實例（DEV 走本機 proxy /api，PROD 走正式網域） */
export function useRequest(): HttpRequestClient {
  const env = inject(ENVIRONMENT);
  const url = env.NG_APP_ENV === 'DEV' ? '/api' : '';

  return inject(HttpService).createClient({
    url,
    timeout: 10000,
    abortRepetitiveRequest: true,
    interceptors: [],
  });
}

/** Google Sheet / Apps Script 請求實例 */
export function useGoogleSheetRequest(): HttpRequestClient {
  return inject(HttpService).createClient({
    url: '',
    timeout: 15000,
    abortRepetitiveRequest: true,
    interceptors: [googleSheetInterceptor],
  });
}
