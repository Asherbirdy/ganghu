import { Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { useGoogleSheetRequest } from '@/app/core/api/request-config';

export interface SheetSubmitResponse {
  status: string;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class GoogleSheetApi {
  private readonly sheetRequest = useGoogleSheetRequest();

  /** 讀取 Google Sheet 資料（可透過 params 傳遞 sheet 名稱或查詢條件） */
  getRows<T = Record<string, unknown>>(
    params?: Record<string, string | number | boolean | undefined>,
  ): Observable<T[]> {
    return this.sheetRequest.get<T[]>('', { params });
  }

  /** 送出表單資料寫入 Google Sheet */
  submitForm(payload: Record<string, unknown>): Observable<SheetSubmitResponse> {
    return this.sheetRequest.post<SheetSubmitResponse>('', JSON.stringify(payload));
  }
}
