import { DestroyRef, inject, signal } from '@angular/core';
import type { Signal } from '@angular/core';
import type { Observable, Subscription } from 'rxjs';
import {
  DEFAULT_HTTP_PROFILE,
  GOOGLE_SHEET_HTTP_PROFILE,
} from '@/app/core/config/http.config';
import { HttpService } from '@/app/core/services/http';
import type { HttpRequestClient } from '@/app/core/services/http';

/** 請求被取消時拋出的錯誤（可用 isRequestCancelledError 判斷） */
export class RequestCancelledError extends Error {
  constructor(message = '請求已取消') {
    super(message);
    this.name = 'RequestCancelledError';
  }
}

export function isRequestCancelledError(err: unknown): err is RequestCancelledError {
  return err instanceof RequestCancelledError;
}

/** 主 API 請求實例（使用 NG_APP_API_URL 與預設 JSON Header） */
export function useRequest(): HttpRequestClient {
  return inject(HttpService).createClient(DEFAULT_HTTP_PROFILE);
}

/** Google Sheet / Apps Script 請求實例（使用 NG_APP_GOOGLE_SHEET_API_URL 與專屬 Header） */
export function useGoogleSheetRequest(): HttpRequestClient {
  return inject(HttpService).createClient(GOOGLE_SHEET_HTTP_PROFILE);
}

export interface UseAsyncStateOptions<T> {
  /** 是否在建立時立刻執行（僅適用於無參數請求，預設 false） */
  immediate?: boolean;
  /** 初始資料值 */
  initialData?: T;
  /** 成功回呼 */
  onSuccess?: (data: T) => void;
  /** 失敗回呼 */
  onError?: (error: unknown) => void;
  /** 完成回呼（不論成功或失敗） */
  onFinally?: () => void;
}

export interface UseAsyncStateReturn<T, TArgs extends unknown[] = []> {
  readonly data: Signal<T | undefined>;
  readonly loading: Signal<boolean>;
  readonly error: Signal<unknown>;
  run: (...args: TArgs) => Promise<T>;
  cancel: () => void;
  reset: () => void;
}

/**
 * Signal 狀態管理工具（搭配 useRequest / useGoogleSheetRequest 使用）
 * 自動管理 loading / data / error 並在元件銷毀時取消未完成的訂閱。
 */
export function useAsyncState<T, TArgs extends unknown[] = []>(
  service: (...args: TArgs) => Observable<T>,
  options: UseAsyncStateOptions<T> = {},
): UseAsyncStateReturn<T, TArgs> {
  const destroyRef = inject(DestroyRef, { optional: true });

  const data = signal<T | undefined>(options.initialData);
  const loading = signal(false);
  const error = signal<unknown>(null);

  let activeSub: Subscription | null = null;
  let activeCancelReject: (() => void) | null = null;

  const cancel = (): void => {
    if (activeSub) {
      activeSub.unsubscribe();
      activeSub = null;
      loading.set(false);
    }
    if (activeCancelReject) {
      const rejectPending = activeCancelReject;
      activeCancelReject = null;
      rejectPending();
    }
  };

  const reset = (): void => {
    cancel();
    data.set(options.initialData);
    error.set(null);
  };

  const run = (...args: TArgs): Promise<T> => {
    cancel();
    loading.set(true);
    error.set(null);

    return new Promise<T>((resolve, reject) => {
      let settled = false;

      const rejectAsCancelled = (): void => {
        if (!settled) {
          settled = true;
          reject(new RequestCancelledError());
        }
      };

      activeCancelReject = rejectAsCancelled;

      activeSub = service(...args).subscribe({
        next: (res) => {
          settled = true;
          activeCancelReject = null;
          data.set(res);
          options.onSuccess?.(res);
          resolve(res);
        },
        error: (err: unknown) => {
          settled = true;
          activeCancelReject = null;
          error.set(err);
          loading.set(false);
          activeSub = null;
          options.onError?.(err);
          options.onFinally?.();
          reject(err);
        },
        complete: () => {
          loading.set(false);
          activeSub = null;
          activeCancelReject = null;
          if (!settled) {
            // 例如被 abortRepetitiveInterceptor 的 takeUntil 取消（未發出 next 也未發出 error）
            rejectAsCancelled();
          }
          options.onFinally?.();
        },
      });
    });
  };

  destroyRef?.onDestroy(() => {
    cancel();
  });

  if (options.immediate) {
    void (run as () => Promise<T>)().catch(() => undefined);
  }

  return {
    data: data.asReadonly(),
    loading: loading.asReadonly(),
    error: error.asReadonly(),
    run,
    cancel,
    reset,
  };
}
