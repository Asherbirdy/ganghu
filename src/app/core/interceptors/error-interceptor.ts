import { HttpErrorResponse } from '@angular/common/http';
import type { HttpInterceptorFn } from '@angular/common/http';
import { TimeoutError, catchError, throwError, timeout } from 'rxjs';
import { HTTP_SKIP_ERROR_HANDLE, HTTP_TIMEOUT } from '@/app/core/tokens/http';
import { handleHttpErrorStatus } from '@/app/core/helpers/http-error';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const timeoutMs = req.context.get(HTTP_TIMEOUT);
  const skipErrorHandle = req.context.get(HTTP_SKIP_ERROR_HANDLE);

  return next(req).pipe(
    timeout(timeoutMs),
    catchError((err: unknown) => {
      if (!skipErrorHandle) {
        if (err instanceof TimeoutError) {
          handleHttpErrorStatus(undefined, '請求超時，請稍後再試！');
        } else if (err instanceof HttpErrorResponse) {
          handleHttpErrorStatus(err.status, err.message);
        }
      }
      return throwError(() => err);
    }),
  );
};
