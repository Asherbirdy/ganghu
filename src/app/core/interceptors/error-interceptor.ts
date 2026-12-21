import { HttpErrorResponse } from '@angular/common/http'
import type { HttpInterceptorFn } from '@angular/common/http'
import { inject } from '@angular/core'
import { Router } from '@angular/router'
import {
  TimeoutError,
  catchError,
  finalize,
  map,
  shareReplay,
  switchMap,
  throwError,
  timeout,
} from 'rxjs'
import type { Observable } from 'rxjs'
import { useAuthApi } from '@/app/core/services/api'
import { handleHttpErrorStatus } from '@/app/core/helpers/http-error'
import { AuthStore } from '@/app/core/services/store/auth-store'
import { HTTP_SKIP_ERROR_HANDLE, HTTP_TIMEOUT } from '@/app/core/tokens/http'

let refreshingToken$: Observable<string> | null = null

function isAuthEndpoint(url: string): boolean {
  return url.includes('/auth/login') || url.includes('/auth/refreshToken')
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const timeoutMs = req.context.get(HTTP_TIMEOUT)
  const skipErrorHandle = req.context.get(HTTP_SKIP_ERROR_HANDLE)
  const authStore = inject(AuthStore)
  const router = inject(Router)
  const authApi = useAuthApi()

  return next(req).pipe(
    timeout(timeoutMs),
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && !isAuthEndpoint(req.url)) {
        refreshingToken$ ??= authApi.refreshToken().pipe(
          map((res) => {
            const newToken = res.jwtAccessToken?.accessTokenJWT
            if (!newToken) {
              throw new Error('Missing accessTokenJWT')
            }
            authStore.setAccessToken(newToken)
            return newToken
          }),
          shareReplay(1),
          finalize(() => {
            refreshingToken$ = null
          }),
        )

        return refreshingToken$.pipe(
          switchMap((newToken) =>
            next(
              req.clone({
                setHeaders: {
                  Authorization: `Bearer ${newToken}`,
                },
              }),
            )),
          catchError((refreshErr: unknown) => {
            authStore.clear()
            if (!router.url.startsWith('/login')) {
              void router.navigate(['/login'], {
                queryParams: { redirect: router.url },
              })
            }
            return throwError(() => refreshErr)
          }),
        )
      }

      if (!skipErrorHandle) {
        if (err instanceof TimeoutError) {
          handleHttpErrorStatus(undefined, '請求超時，請稍後再試！')
        } else if (err instanceof HttpErrorResponse) {
          handleHttpErrorStatus(err.status, err.message)
        }
      }
      return throwError(() => err)
    }),
  )
}
