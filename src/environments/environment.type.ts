export type AppEnv = 'DEV' | 'PROD';

export interface Environment {
  NG_APP_ENV: AppEnv;
  [key: string]: string | undefined;
}
