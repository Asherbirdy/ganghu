import type { Observable } from 'rxjs'
import { useAuthRequest } from '@/app/core/services/api/request-config'
import type { CurrentUserResponse } from '@/app/type/api/user'

export function useUserApi() {
  const authRequest = useAuthRequest()

  return {
    currentUser(): Observable<CurrentUserResponse> {
      return authRequest.get<CurrentUserResponse>('/member/showMe')
    },
  }
}
