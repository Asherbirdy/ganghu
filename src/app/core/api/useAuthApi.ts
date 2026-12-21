import type { Observable } from 'rxjs';
import { useRequest } from '@/app/core/api/request-config';
import type { LoginPayload, LoginResponse } from '@/app/type/api/auth';

export function useAuthApi() {
  const request = useRequest();

  return {
    login(payload: LoginPayload): Observable<LoginResponse> {
      return request.post<LoginResponse>('/auth/login', payload);
    },
  };
}
