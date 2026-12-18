# Ganghu

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Development server

### 環境設定（`.env` 與 Render 雲端部署）

本專案採用類似 Vite 的 `.env` 機制，所有以 `NG_APP_` 開頭的變數會在執行 `pnpm dev` / `pnpm build` 前自動產生為 `src/environments/environment.ts`（該檔與 `.env*` 均不上版控）。

**1. 本機開發（初次 clone 必做）**

```bash
# 本機開發（pnpm dev 使用）
cp .env.example .env.development

# 本機打包測試（pnpm build 使用，可選）
cp .env.example .env.production
```

**2. Render（onrender.com）雲端部署**

不需要把 `.env.production` 推上 Git：
1. 在 Render 專案後台 → **Environment** → **Environment Variables** 新增變數（例如 `NG_APP_API`、`NG_APP_API2`）。
2. Build Command 設為 `pnpm install && pnpm build`（Publish Directory 設為 `dist/ganghu/browser`）。
3. 雲端 build 時，`scripts/generate-env.mjs` 會自動從 `process.env` 讀取所有 `NG_APP_*` 並產生 `src/environments/environment.ts`。

**3. 程式中讀取方式**

建議透過 `ENVIRONMENT` InjectionToken 取得環境變數：

```ts
import { inject } from '@angular/core';
import { ENVIRONMENT } from './core/tokens/environment';

private readonly env = inject(ENVIRONMENT);
// this.env.NG_APP_API
```

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

### 新增頁面

依照專案架構規範（詳見 `docs/angular-workspace-structure.md`），頁面統一放置於 `src/app/pages/` 下，可使用 `ng generate component`（簡寫 `ng g c`）建立：

**1. 新增單一頁面**

```bash
pnpm ng g c pages/dashboard
```

會自動在 `src/app/pages/dashboard/` 產生精簡命名檔案（`dashboard.ts`、`dashboard.html`、`dashboard.css`、`dashboard.spec.ts`）。

**2. 新增模組內的子頁面（如 `list` / `create` / `edit` / `detail`）**

```bash
pnpm ng g c pages/announcements/list
pnpm ng g c pages/announcements/create
pnpm ng g c pages/announcements/edit
pnpm ng g c pages/announcements/detail
```

**常用補充參數**

- 不產生測試檔：加上 `--skip-tests`
  ```bash
  pnpm ng g c pages/dashboard --skip-tests
  ```
- 預覽將產生的檔案（不實際寫入）：加上 `--dry-run`（簡寫 `-d`）
  ```bash
  pnpm ng g c pages/dashboard -d
  ```

建立完成後，請至 `src/app/app.routes.ts` 掛上對應路由（建議使用 `loadComponent` 懶載入）；建立第一個頁面後可移除 `src/app/pages/.gitkeep`。

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
