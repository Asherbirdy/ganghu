import { inject } from '@angular/core'
import type { CanActivateFn } from '@angular/router'
import { Router } from '@angular/router'
import { catchError, map, of } from 'rxjs'
import { useAuthApi } from '@/app/core/services/api'
import { AuthStore } from '@/app/core/services/store/auth-store'

/** 驗證是否已登入；若記憶體無 accessToken，會先用 Cookie refreshToken 靜默換簽，失敗才導轉至 /login */
export const authGuard: CanActivateFn = (_route, state) => {
  const authStore = inject(AuthStore)
  if (authStore.isLoggedIn()) {
    return true
  }

  const router = inject(Router)
  const authApi = useAuthApi()
  const loginRedirect = router.createUrlTree(['/login'], {
    queryParams: { redirect: state.url },
  })

  return authApi.refreshToken().pipe(
    map((res) => {
      const token = res.jwtAccessToken?.accessTokenJWT
      if (!token) {
        authStore.clear()
        return loginRedirect
      }
      authStore.setAccessToken(token)
      return true
    }),
    catchError(() => {
      authStore.clear()
      return of(loginRedirect)
    }),
  )
}
