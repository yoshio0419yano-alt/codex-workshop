# Workshop Roadmap

このリポジトリは2日間のCodex実践ワークショップ用スターターです。

## Chapter 1: Codex導入・環境構築
- `npm run preflight`
- `npm install`
- `npm run dev`
- Codexに「変更せずにリポジトリを調査」させる

## Chapter 2: エージェント型開発
- ルートに `AGENTS.md` を受講者が作成する
- Understand -> Plan -> Implement -> Verify -> Review の流れを実践する

## Chapter 3: MCP
- Context7 MCPを接続する
- Playwright MCPを接続する
- `codex mcp list` で確認する
- ブラウザからスターターを操作し、問題点を報告させる

## Chapter 4: Next.js + Neon
- Neonプロジェクトを作成する
- `.env.example` を `.env.local` へコピーする
- `sql/schema.sql` をNeon SQL Editorで実行する
- `app/tasks/page.tsx` のモックデータをDB取得へ置き換える
- 新規登録、更新、削除、ステータス変更を実装する
- ZodによるValidationを追加する

## Chapter 5: Test / Debug / Review
- VitestでUnit Testを追加する
- PlaywrightでE2E Testを追加する
- Playwright MCPでUIを操作して再現・検証する
- Codexでdiffをレビューする

## Chapter 6: GitHub / Vercel
- feature branchを作成する
- Pull Requestを作成する
- GitHub ActionsでCIを通す
- Vercel Preview Deploymentを確認する
- レビュー後にmainへmergeし、Productionへデプロイする

## 総合演習
優先度・期限・絞り込み機能を追加し、IssueからProduction Releaseまで一連の流れを実施する。
