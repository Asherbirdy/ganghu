import { DatePipe } from '@angular/common'
import { HttpErrorResponse } from '@angular/common/http'
import { Component, computed } from '@angular/core'
import { RouterLink } from '@angular/router'
import { useUserApi } from '@/app/core/services/api'
import { useAsyncState } from '@/app/core/helpers/use-async-state'
import type { CurrentUserResponse } from '@/app/type/api/user'

@Component({
  selector: 'app-user',
  imports: [DatePipe, RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export default class User {
  private readonly userApi = useUserApi()

  protected readonly userReq = useAsyncState<CurrentUserResponse>(
    () => this.userApi.currentUser(),
    { immediate: true },
  )

  protected readonly currentUser = computed(() => this.userReq.data()?.data ?? null)

  protected readonly errorMessage = computed(() => {
    const err = this.userReq.error()
    if (!err) {
      return ''
    }
    if (err instanceof HttpErrorResponse && err.status === 401) {
      return '尚未登入或登入已過期，請先重新登入。'
    }
    return '取得會員資料失敗，請稍後再試。'
  })

  protected reload(): void {
    void this.userReq.run().catch(() => undefined)
  }
}
