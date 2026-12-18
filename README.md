# Ganghu

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Development server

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
