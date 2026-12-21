import { inject } from '@angular/core';
import { googleSheetInterceptor } from '@/app/core/interceptors/google-sheet-interceptor';
import { HttpService } from '@/app/core/services/http';
import type { HttpClientProfile, HttpRequestClient } from '@/app/core/services/http';

export type { HttpClientProfile };

/** 主 API 請求實例 */
export function useRequest(): HttpRequestClient {
  return inject(HttpService).createClient({
    url: 'https://ganghu.onrender.com',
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
