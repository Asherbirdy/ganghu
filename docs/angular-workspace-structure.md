# Angular 專案資料夾結構規範

本文件整理自 Angular 單一專案之實務目錄結構，已去除特定專案與領域名稱，可作為團隊開發規範或新專案初始化範本使用。

---

## 一、整體目錄結構

```text
my-angular-app/
├── .github/                              # CI/CD Workflows 與 GitHub 設定
├── .vscode/                              # 編輯器建議擴充套件與格式化設定
├── docs/                                 # 專案技術文件與架構說明
├── patches/                              # 第三方套件補丁（如 patch-package）
├── public/                               # 靜態公開資源（建置時直接複製至輸出根目錄）
│   └── assets/
│       ├── files/                        # 下載範本或靜態檔案
│       └── images/                       # 依模組分類的圖片資源（Logo、登入背景等）
│           ├── default/
│           ├── login/
│           └── not-found/
├── src/
│   ├── environments/                     # 各環境設定（dev, staging, prod）
│   ├── styles/                           # 全域樣式與主題設定
│   │   └── overrides/                    # 第三方 UI 套件樣式覆寫
│   └── app/
│       ├── core/                         # 全站單例與基礎設施
│       │   ├── config/                   # 功能開關、角色權限等靜態設定
│       │   ├── guards/                   # 路由守衛（auth-guard.ts, permission-guard.ts）
│       │   ├── helpers/                  # 共用邏輯輔助函式（params.ts, validation.ts）
│       │   ├── interceptors/             # HTTP 攔截器（auth, error, cleanup）
│       │   ├── pipes/                    # 全域 Pipe（註：亦可移至 shared/pipes/）
│       │   ├── services/                 # 全站 API 與狀態 Service
│       │   └── tokens/                   # InjectionToken（如 environment.ts）
│       ├── layouts/                      # 共用版面外框骨架
│       │   ├── components/               # 外框子元件（Header, Sidebar, Footer）
│       │   ├── auth-layout/
│       │   ├── login-layout/
│       │   ├── main-layout/
│       │   └── misc-layout/
│       ├── pages/                        # 業務功能頁面（Feature-based）
│       │   ├── auth/
│       │   ├── dashboard/
│       │   ├── announcements/
│       │   │   └── resource-item/
│       │   │       ├── list/
│       │   │       │   ├── list.ts
│       │   │       │   ├── list.html
│       │   │       │   ├── list.css
│       │   │       │   └── list.spec.ts
│       │   │       ├── create/
│       │   │       ├── edit/
│       │   │       └── detail/
│       │   ├── users/
│       │   ├── reports/
│       │   ├── system-management/
│       │   ├── feature-a/
│       │   ├── feature-b/
│       │   └── not-found/
│       ├── shared/                       # 跨功能共用 UI 元件與套件封裝
│       │   ├── components/               # 通用業務／互動元件（表單容器、日曆、彈窗等）
│       │   └── ui-kits/                  # 第三方 UI 套件整合封裝（如 ui-lib-a, form-engine）
│       ├── app.config.ts                 # 應用程式全域 Provider 設定
│       ├── app.routes.ts                 # 根路由設定
│       └── app.ts                        # 根元件（App）
├── angular.json                          # Angular 專案建置設定
├── package.json
└── tsconfig.json
```

---

## 二、各資料夾職責說明

| 資料夾 | 定位 | 放置內容範例 |
| --- | --- | --- |
| `public/` | 靜態資源層 | 圖片、Logo、下載範本等不經編譯打包的公開檔案 |
| `src/environments/` | 環境設定層 | 各環境（`dev`、`staging`、`prod`）的 API 端點與環境參數 |
| `src/styles/` | 全域樣式層 | Design Tokens、主題變數與第三方套件樣式覆寫（`overrides/`） |
| `src/app/core/` | 基礎設施層 | Guards、Interceptors、InjectionToken、全域設定、API Services |
| `src/app/layouts/` | 版面骨架層 | 主架構版型（側邊欄 + 頂部列）、登入版型、空白版型 |
| `src/app/pages/` | 業務功能層 | 依功能領域拆分的頁面模組，內含 `list` / `create` / `edit` / `detail` |
| `src/app/shared/` | 共用視圖層 | 跨頁面共用的元件、Directive、Pipe 與第三方 UI 封裝（`ui-kits/`） |

---

## 三、實務開發原則

1. **分層明確，就近放置**
   - 全站單例服務、路由守衛與攔截器統一放於 `src/app/core/`。
   - 跨 2 個以上頁面會用到的 UI 元件或套件封裝放於 `src/app/shared/`；僅單一頁面使用的子元件，直接就近放於該 `src/app/pages/<feature>/` 目錄內。
2. **命名規範**
   - 資料夾與檔案一律使用 `kebab-case`（例如 `system-management/`、`auth-guard.ts`）。
   - 採用 Angular v20+ 精簡檔名風格：頁面與服務可省略 `.component` / `.service` 後綴（例如 `list.ts`、`account.ts`），同元件的 `.ts`、`.html`、`.css`、`.spec.ts` 集中擺放於同一目錄。
3. **目錄扁平化（LIFT 原則）**
   - 依業務功能分組而非依檔案類型分組。
   - 避免超過 3～4 層無意義巢狀；若 `core/services/` 檔案量隨規模大幅成長，可再依業務領域切一層子目錄。
4. **可選優化建議**
   - 若團隊嚴格區分 `core/` 與 `shared/`，可將共用 `pipes/` 與純函式 `utils/` 統一歸類於 `shared/` 下。