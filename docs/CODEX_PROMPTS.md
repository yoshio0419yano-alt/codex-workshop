# Codex Prompt Samples

## 1. Repository investigation

```text
このリポジトリを調査してください。
システムの目的、主要ディレクトリ、画面構成、データの流れ、テスト構成を説明してください。
まだコードを変更しないでください。
```

## 2. Implementation plan

```text
タスク登録機能を実装するために既存コードを調査し、実装計画を作成してください。
変更ファイル、DB変更、Server側処理、UI、Validation、Test、影響範囲を含めてください。
まだコードは変更しないでください。
```

## 3. Verify

```text
変更後にlint、typecheck、unit test、buildを実行してください。
失敗した場合は原因を整理し、最小限の変更で修正してください。
```

## 4. Browser inspection via MCP

```text
Playwright MCPを使用してWebアプリを操作してください。
トップページ、Tasks、新規登録画面を確認し、ブラウザ上の問題を報告してください。
まだコードを変更しないでください。
```
