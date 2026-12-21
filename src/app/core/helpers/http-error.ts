export function getHttpErrorMessage(status: number | undefined, fallbackMessage?: string): string {
  switch (status) {
    case 0:
      return '[ Network Error ] 無法連線至伺服器，請檢查網路狀態！';
    case 400:
      return '[ Client Error: 400 ] 客戶端錯誤，請求格式或參數有誤！';
    case 401:
      return '[ Client Error: 401 ] 身份認證未通過，請重新登入！';
    case 403:
      return '[ Client Error: 403 ] 沒有權限存取此資源！';
    case 404:
      return '[ Client Error: 404 ] 找不到資源或未知的請求！';
    case 500:
      return '[ Server Error: 500 ] 伺服器內部錯誤！';
    case 503:
      return '[ Server Error: 503 ] 伺服器暫時無法提供服務！';
    default:
      return fallbackMessage ?? `[ HTTP Error: ${status ?? 'Unknown'} ] 請求發生錯誤！`;
  }
}

export function handleHttpErrorStatus(
  status: number | undefined,
  message?: string,
  callback: (errorMessage: string) => void = (msg) => console.error(msg),
): string {
  const errorMessage = getHttpErrorMessage(status, message);
  if (errorMessage.length > 0) {
    callback(errorMessage);
  }
  return errorMessage;
}
