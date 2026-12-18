import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { HTTP_BASE_URL } from '@/app/core/tokens/http';
import { ENVIRONMENT } from '@/app/core/tokens/environment';

const ABSOLUTE_URL_PATTERN = /^https?:\/\//i;

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (ABSOLUTE_URL_PATTERN.test(req.url)) {
    return next(req);
  }

  const env = inject(ENVIRONMENT);
  const rawBaseUrl = req.context.get(HTTP_BASE_URL) ?? env['NG_APP_API_URL'];
  const baseUrl = rawBaseUrl?.replace(/\/+$/, '');
  if (!baseUrl) {
    return next(req);
  }

  if (!req.url) {
    return next(req.clone({ url: baseUrl }));
  }

  const normalizedPath = req.url.startsWith('/') ? req.url : `/${req.url}`;
  return next(req.clone({ url: `${baseUrl}${normalizedPath}` }));
};
