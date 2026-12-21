import { HttpErrorResponse } from '@angular/common/http'
import { Component, inject, signal } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import { useAuthApi } from '@/app/core/services/api'
import { isRequestCancelledError, useAsyncState } from '@/app/core/helpers/use-async-state'
import { AuthStore } from '@/app/core/services/store/auth-store'
import type { LoginPayload, LoginResponse } from '@/app/type/api/auth'

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export default class Login {
  private readonly fb = inject(FormBuilder)
  private readonly router = inject(Router)
  private readonly route = inject(ActivatedRoute)
  private readonly authApi = useAuthApi()
  private readonly authStore = inject(AuthStore)

  protected readonly errorMessage = signal('')

  protected readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  })

  protected readonly loginReq = useAsyncState<LoginResponse, [LoginPayload]>(
    (payload) => this.authApi.login(payload),
    {
      onSuccess: (res) => {
        this.authStore.setAuth({
          accessToken: res.accessToken,
          role: res.role,
        })
        this.errorMessage.set('')
        void this.router.navigateByUrl(this.getSafeRedirectUrl())
      },
      onError: (err) => {
        if (err instanceof HttpErrorResponse) {
          this.errorMessage.set(
            err.status === 401 ? '帳號或密碼錯誤，請重新輸入。' : '登入失敗，請稍後再試。',
          )
          return
        }
        this.errorMessage.set('登入失敗，請檢查網路連線後再試。')
      },
    },
  )

  protected async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched()
      return
    }

    this.errorMessage.set('')

    try {
      await this.loginReq.run(this.loginForm.getRawValue())
    } catch (err) {
      if (isRequestCancelledError(err)) {
        return
      }
    }
  }

  private getSafeRedirectUrl(): string {
    const redirect = this.route.snapshot.queryParamMap.get('redirect')
    if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
      return redirect
    }
    return '/C/user'
  }
}
