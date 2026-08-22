# Codex実践ワークショップ Starter Repository

2日間・15時間の企業研修用スターターリポジトリです。

## 研修の技術スタック

- Codex CLI / IDE
- Next.js 16.3
- React 19
- Neon PostgreSQL
- GitHub
- Vercel
- MCP: Context7 / Playwright MCP
- Vitest / Playwright

## このスターターで完成済みのもの

- Next.js App Routerの基本構成
- タスク一覧UI（モックデータ）
- 新規タスクフォームUI（保存処理は未実装）
- Health API
- Neon接続ヘルパー
- Neon用SQLスキーマ
- VitestのUnit Test
- PlaywrightのE2E Smoke Test
- GitHub Actions CI
- Zoom参加向けPreflightスクリプト
- MCP設定例

## 研修中に実装するもの

- `AGENTS.md`
- MCPの実設定
- Neonからのタスク取得
- Create / Update / Delete
- Server Action / Validation
- Unit Test / E2E Test拡充
- CodexによるDebug / Review
- GitHub Pull Request
- Vercel Preview / Production Deployment

## Quick Start

```bash
npm install
npm run preflight
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

## Test

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

E2Eテストを初回実行する前にChromiumをインストールします。

```bash
npx playwright install chromium
npm run test:e2e
```

## Neon接続（Chapter 4）

1. Neonでプロジェクトを作成します。
2. `.env.example` を `.env.local` にコピーします。
3. `DATABASE_URL` を設定します。
4. Neon SQL Editorで `sql/schema.sql` を実行します。

`db:check` はシェル環境変数を参照するため、必要に応じてDATABASE_URLをexport/setして実行してください。

## MCP（Chapter 3）

詳細は `docs/MCP_SETUP.md` を参照してください。

## Zoom参加者

事前確認とトラブル時の情報は `docs/REMOTE_TRAINING.md` を参照してください。

## Workshop TODOを探す

```bash
grep -R "WORKSHOP TODO" app lib components
```

Windows PowerShellの場合:

```powershell
Get-ChildItem app,lib,components -Recurse -File | Select-String "WORKSHOP TODO"
```

## 重要

- `.env.local` をGitへcommitしないでください。
- DATABASE_URLやAPI KeyをCodexへのプロンプト、Zoomチャット、画面共有へ露出させないでください。
- AIが生成した変更はdiff、test、browser動作を確認してから採用してください。
