import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import type { ApplicationConfig } from '@angular/core';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { abortRepetitiveInterceptor } from '@/app/core/interceptors/abort-repetitive-interceptor';
import { baseUrlInterceptor } from '@/app/core/interceptors/base-url-interceptor';
import { customInterceptorsInterceptor } from '@/app/core/interceptors/custom-interceptors-interceptor';
import { errorInterceptor } from '@/app/core/interceptors/error-interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([
        baseUrlInterceptor,
        customInterceptorsInterceptor,
        abortRepetitiveInterceptor,
        errorInterceptor,
      ]),
    ),
  ],
};
