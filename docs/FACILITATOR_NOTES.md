# Facilitator Notes

講師向けのスターター運用メモです。

## 配布時点

受講者にはこのリポジトリの `main` を配布します。

スターターでは以下を意図的に未実装にしています。

- `AGENTS.md`
- 実際のMCP設定 `.codex/config.toml`
- Neonからのデータ取得
- CRUD処理
- 入力Validation
- E2Eテストの拡充
- Vercel設定

## Zoom研修での推奨チェックポイント

講師用リポジトリでは、教材完成後に次のブランチまたはタグを用意することを推奨します。

- `checkpoint/starter`
- `checkpoint/mcp-ready`
- `checkpoint/neon-connected`
- `checkpoint/crud-complete`
- `checkpoint/test-complete`
- `checkpoint/release-ready`

受講者の環境復旧に時間がかかる場合は、該当チェックポイントから再開できるようにします。

## Zoom画面共有時の注意

- `.env.local` を開かせない
- Neonの接続文字列をチャットへ貼らせない
- Vercel / GitHub / MCPのSecretを画面共有しない
- エラー共有時はSecret部分をマスクする

## 講師による開始前確認

受講者へ事前に以下を実行してもらいます。

```bash
npm install
npm run preflight
npm run dev
```

`http://localhost:3000` が表示できれば、第1章を開始できます。
