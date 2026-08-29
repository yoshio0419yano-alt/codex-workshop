# AGENTS.md

このリポジトリは、Codexを使った企業研修用のNext.jsタスク管理アプリです。変更時は、READMEと現在の研修課題を確認し、依頼された範囲だけを実装してください。

## Architecture

- Next.js App Routerを使用し、画面とRoute Handlerは`app/`に置く。
- 再利用するUIは`components/`、業務ロジックとDB処理は`lib/`、共有型は`types/`に置く。
- ReactコンポーネントはServer Componentを既定とする。ブラウザーAPI、イベント、ローカル状態が必要な場合だけ`"use client"`を追加する。
- DBアクセスはサーバー側に限定し、`lib/db.ts`の接続ヘルパーを経由する。接続文字列やDBクライアントをClient Componentへ渡さない。
- タスクのステータスは`TODO | DOING | DONE`に限定し、TypeScript型、入力検証、DB制約の整合性を維持する。
- DBの`snake_case`とTypeScriptの`camelCase`はデータアクセス層で明示的に変換する。
- 入力検証にはZodを使用し、Server ActionまたはRoute Handlerでも必ず検証する。
- `mock-tasks.ts`と`WORKSHOP TODO`は教材の進行点である。対象課題として依頼された場合だけ置換・削除する。
- 依頼されていない章の機能を先回りして実装しない。
- 新しい依存を追加する前に、既存のNext.js、React、Zodなどで実現できないか確認する。

## Testing

- 変更内容に応じて、次の検証を実行する。

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

- 画面遷移やユーザーフローを変更した場合は、加えて`npm run test:e2e`を実行する。
- Unit Testは`tests/**/*.test.{ts,tsx}`に置き、純粋関数、バリデーション、データ変換、失敗ケースを検証する。
- UIテストではTesting Libraryを使用し、実装詳細ではなくユーザーから見える振る舞いを検証する。
- E2Eテストは`e2e/`に置き、Playwrightのrole、label、表示テキストなどアクセシブルなLocatorを優先する。
- 固定sleepやテスト順序への依存を避け、テストを独立かつ再実行可能にする。
- DBテストでは本番DBを使用せず、明示的なテスト環境と再現可能な初期データを使う。
- バグ修正では、可能な限り不具合を再現するテストを追加する。
- Playwright E2Eは現在のGitHub Actionsに含まれないため、必要な変更ではローカル実行結果を報告する。
- テストを実行できなかった場合は成功と推測せず、未実行理由と必要な手順を報告する。

## Security

- `.env`、`.env.local`、`.env.*.local`、`.codex/config.toml`をコミットしない。
- `.env.example`には変数名とダミー値だけを記載し、実際の認証情報を入れない。
- `DATABASE_URL`、APIキー、トークン、Cookie、個人情報をコード、テスト、ログ、コミット、Codexへのプロンプト、チャット、画面共有へ露出させない。
- 秘密情報を発見しても内容を回答へ転載せず、対象ファイルと必要な対応だけを報告する。
- `NEXT_PUBLIC_`変数はブラウザーへ公開されるため、秘密情報には使用しない。
- Health APIでは設定有無だけを返し、接続文字列や内部例外を返さない。
- ユーザー入力はサーバー側で検証し、必須項目、文字数、許可値を制限する。
- SQLを文字列連結で組み立てず、Neonのパラメーター化されたタグ付きテンプレートを使用する。
- 認証・認可を実装するまでは、外部公開環境の管理操作を安全とみなさない。
- DBスキーマ変更、削除、初期化などの破壊的操作は、対象環境と影響範囲を確認し、明示的な許可を得てから行う。
- 新規依存の追加時は必要性、保守状況、ライセンス、既知の脆弱性を確認する。

## Development Workflow

- 作業開始時にREADME、関連コード、既存テスト、`git status`を確認する。
- 変更前に対象範囲、想定するデータフロー、検証方法を整理する。
- ユーザーの未コミット変更を保持し、依頼と無関係な差分を修正、削除、整形しない。
- `next-env.d.ts`、`.next/`、カバレッジ、Playwrightレポートなどの生成物を手作業で編集しない。
- 依存関係を変更した場合は`package.json`と`package-lock.json`を対応させる。依頼なしに依存バージョンを一括更新しない。
- 変更は小さく保ち、研修課題に関係しないリファクタリングを混在させない。
- 実装後は関連テスト、Lint、型チェックを行い、必要に応じてbuildとブラウザー動作も確認する。
- 完了前に`git diff`と`git status`を確認し、意図しない変更、秘密情報、生成物が含まれていないことを確認する。
- コミット、push、Pull Request作成、デプロイ、DB更新は、ユーザーから明示的に依頼された場合だけ行う。
- 完了報告には変更ファイル、実装内容、実行した検証、未実行項目、残課題を記載する。

## Code Review

- レビューでは、要求どおりの振る舞い、App RouterとServer/Client Componentの境界、サーバー側へのDBアクセスの隔離を確認する。
- 入力検証、エラー処理、型とDBスキーマの整合性、正常系と失敗系のテストを確認する。
- 秘密情報や機密データの露出、SQLインジェクション、意図しない外部公開がないか確認する。
- アクセシビリティ、必要なUnit/E2Eテスト、不要な依存や依頼外の変更がないか確認する。
- 指摘は重要度順に、対象ファイルと行、発生条件、影響、推奨修正を示す。
- テスト成功だけを理由に承認せず、仕様、セキュリティ、データ整合性も確認する。
- 実行していないテストや確認できない外部環境を明記する。
- 問題がない場合も、残るリスクやテスト範囲の限界を記載する。
- レビュー依頼では、明示されていない限りコードを変更せず、まず指摘を報告する。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
