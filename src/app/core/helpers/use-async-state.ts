import { DestroyRef, inject, signal } from '@angular/core'
import type { Signal } from '@angular/core'
import type { Observable, Subscription } from 'rxjs'

export interface UseAsyncStateOptions<T, TArgs extends unknown[] = []> {
  /** 是否在建立時立刻執行（僅允許無參數請求設定，預設 false） */
  immediate?: TArgs extends [] ? boolean : never
  /** 初始資料值 */
  initialData?: T
  /** 成功回呼 */
  onSuccess?: (data: T) => void
  /** 失敗回呼 */
  onError?: (error: unknown) => void
  /** 完成回呼（不論成功、失敗或取消） */
  onFinally?: () => void
}

export interface UseAsyncStateReturn<T, TArgs extends unknown[] = []> {
  readonly data: Signal<T | undefined>
  readonly loading: Signal<boolean>
  readonly error: Signal<unknown>
  /** 執行請求；成功回傳資料，失敗或取消回傳 undefined（不拋例外，免 try/catch） */
  run: (...args: TArgs) => Promise<T | undefined>
  cancel: () => void
  reset: () => void
}

/**
 * Signal 狀態管理工具（免 try/catch 版本）
 * 自動管理 loading / data / error，並在元件銷毀時取消未完成的訂閱。
 */
export function useAsyncState<T, TArgs extends unknown[] = []>(
  service: (...args: TArgs) => Observable<T>,
  options: UseAsyncStateOptions<T, TArgs> = {},
): UseAsyncStateReturn<T, TArgs> {
  const destroyRef = inject(DestroyRef, { optional: true })

  const data = signal<T | undefined>(options.initialData)
  const loading = signal(false)
  const error = signal<unknown>(null)

  let activeSub: Subscription | null = null
  let activeCancelResolve: (() => void) | null = null

  const cancel = (): void => {
    if (activeSub) {
      activeSub.unsubscribe()
      activeSub = null
      loading.set(false)
    }
    if (activeCancelResolve) {
      const resolvePending = activeCancelResolve
      activeCancelResolve = null
      resolvePending()
    }
  }

  const reset = (): void => {
    cancel()
    data.set(options.initialData)
    error.set(null)
  }

  const run = (...args: TArgs): Promise<T | undefined> => {
    cancel()
    loading.set(true)
    error.set(null)

    return new Promise<T | undefined>((resolve) => {
      let settled = false

      const resolveAsCancelled = (): void => {
        if (!settled) {
          settled = true
          resolve(undefined)
        }
      }

      activeCancelResolve = resolveAsCancelled

      let source$: Observable<T>
      try {
        source$ = service(...args)
      } catch (err: unknown) {
        settled = true
        activeCancelResolve = null
        error.set(err)
        loading.set(false)
        options.onError?.(err)
        options.onFinally?.()
        resolve(undefined)
        return
      }

      const sub = source$.subscribe({
        next: (res) => {
          settled = true
          activeCancelResolve = null
          data.set(res)
          options.onSuccess?.(res)
          resolve(res)
        },
        error: (err: unknown) => {
          settled = true
          activeCancelResolve = null
          error.set(err)
          loading.set(false)
          activeSub = null
          options.onError?.(err)
          options.onFinally?.()
          resolve(undefined)
        },
        complete: () => {
          loading.set(false)
          activeSub = null
          activeCancelResolve = null
          if (!settled) {
            resolveAsCancelled()
          }
          options.onFinally?.()
        },
      })

      if (!sub.closed) {
        activeSub = sub
      }
    })
  }

  destroyRef?.onDestroy(() => {
    cancel()
  })

  if (options.immediate) {
    void (run as () => Promise<T | undefined>)()
  }

  return {
    data: data.asReadonly(),
    loading: loading.asReadonly(),
    error: error.asReadonly(),
    run,
    cancel,
    reset,
  }
}
