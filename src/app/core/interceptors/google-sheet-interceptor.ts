import type { HttpInterceptorFn } from '@angular/common/http';

/** Google Sheet 專屬攔截器範例（非 GET 請求自動套用 text/plain 避免 GAS CORS preflight） */
export const googleSheetInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method === 'GET') {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
    }),
  );
};
