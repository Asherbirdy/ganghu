export interface HttpClientProfile {
  /** 對應環境變數名稱（例如 NG_APP_API_URL） */
  baseUrlEnvKey: string;
  /** 該請求實例的預設 Headers */
  headers: Record<string, string>;
  /** 請求超時時間（毫秒） */
  timeout: number;
  /** 是否自動取消重複的進行中請求 */
  abortRepetitiveRequest: boolean;
}

/** 主 API 預設設定（useRequest） */
export const DEFAULT_HTTP_PROFILE: HttpClientProfile = {
  baseUrlEnvKey: 'NG_APP_API_URL',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
  abortRepetitiveRequest: true,
};

/** Google Sheet / Apps Script 預設設定（useGoogleSheetRequest） */
export const GOOGLE_SHEET_HTTP_PROFILE: HttpClientProfile = {
  baseUrlEnvKey: 'NG_APP_GOOGLE_SHEET_API_URL',
  headers: {
    'Content-Type': 'text/plain;charset=utf-8',
  },
  timeout: 15000,
  abortRepetitiveRequest: true,
};
