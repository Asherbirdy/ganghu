export interface Environment {
  production: boolean;
  NG_APP_API?: string;
  NG_APP_API2?: string;
  [key: string]: string | boolean | undefined;
}
