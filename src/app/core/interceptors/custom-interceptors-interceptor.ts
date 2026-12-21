import type { HttpHandlerFn, HttpInterceptorFn } from '@angular/common/http';
import { HTTP_CUSTOM_INTERCEPTORS } from '@/app/core/tokens/http';

/** 依序執行每個請求實例（profile）或單次請求自訂的攔截器 */
export const customInterceptorsInterceptor: HttpInterceptorFn = (req, next) => {
  const interceptors = req.context.get(HTTP_CUSTOM_INTERCEPTORS);
  if (interceptors.length === 0) {
    return next(req);
  }

  const chain = interceptors.reduceRight<HttpHandlerFn>(
    (nextHandler, interceptor) => (currentReq) => interceptor(currentReq, nextHandler),
    next,
  );

  return chain(req);
};
