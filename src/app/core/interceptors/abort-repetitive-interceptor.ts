import type { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Subject, finalize, takeUntil } from 'rxjs';
import { HTTP_ABORT_REPETITIVE } from '@/app/core/tokens/http';

const pendingMap = new Map<string, Subject<void>>();

function getRequestKey(req: HttpRequest<unknown>): string {
  return `${req.urlWithParams}:${req.method}`;
}

/** 取消目前所有進行中的請求（例如切換頁面或登出時呼叫） */
export function cancelAllPendingRequests(): void {
  pendingMap.forEach((cancel$) => {
    cancel$.next();
    cancel$.complete();
  });
  pendingMap.clear();
}

export const abortRepetitiveInterceptor: HttpInterceptorFn = (req, next) => {
  const shouldAbort = req.context.get(HTTP_ABORT_REPETITIVE);
  if (!shouldAbort) {
    return next(req);
  }

  const key = getRequestKey(req);

  // 若已有相同進行中的請求，先取消舊請求
  const existing$ = pendingMap.get(key);
  if (existing$) {
    existing$.next();
    existing$.complete();
    pendingMap.delete(key);
  }

  const cancel$ = new Subject<void>();
  pendingMap.set(key, cancel$);

  return next(req).pipe(
    takeUntil(cancel$),
    finalize(() => {
      if (pendingMap.get(key) === cancel$) {
        pendingMap.delete(key);
      }
      cancel$.complete();
    }),
  );
};
