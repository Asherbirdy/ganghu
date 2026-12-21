import { Injectable, computed, signal } from '@angular/core'

export interface AuthState {
  accessToken: string
  role: string
}

@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  private readonly _accessToken = signal<string | null>(null)
  private readonly _role = signal<string | null>(null)

  readonly accessToken = this._accessToken.asReadonly()
  readonly role = this._role.asReadonly()
  readonly isLoggedIn = computed(() => Boolean(this._accessToken()))

  setAuth(state: AuthState): void {
    this._accessToken.set(state.accessToken)
    this._role.set(state.role)
  }

  setAccessToken(accessToken: string): void {
    this._accessToken.set(accessToken)
  }

  clear(): void {
    this._accessToken.set(null)
    this._role.set(null)
  }
}
