import type { Observable } from 'rxjs'
import { useRequest } from '@/app/core/services/api/request-config'
import type { LoginPayload, LoginResponse, RefreshTokenResponse } from '@/app/type/api/auth'

export function useAuthApi() {
  const request = useRequest()

  return {
    login(payload: LoginPayload): Observable<LoginResponse> {
      return request.post<LoginResponse>('/auth/login', payload)
    },
    refreshToken(): Observable<RefreshTokenResponse> {
      return request.get<RefreshTokenResponse>('/auth/refreshToken', {
        skipErrorHandle: true,
      })
    },
  }
}
