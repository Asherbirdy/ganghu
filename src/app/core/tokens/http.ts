import { HttpContextToken } from '@angular/common/http';
import { DEFAULT_HTTP_PROFILE } from '@/app/core/config/http.config';

/** 單次請求可覆寫的 HttpContextToken */
export const HTTP_BASE_URL = new HttpContextToken<string | undefined>(() => undefined);
export const HTTP_TIMEOUT = new HttpContextToken<number>(() => DEFAULT_HTTP_PROFILE.timeout);
export const HTTP_ABORT_REPETITIVE = new HttpContextToken<boolean>(
  () => DEFAULT_HTTP_PROFILE.abortRepetitiveRequest,
);
export const HTTP_SKIP_ERROR_HANDLE = new HttpContextToken<boolean>(() => false);
