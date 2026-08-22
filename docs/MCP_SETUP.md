# MCP Setup Guide

研修では **Context7** と **Playwright MCP** を必須とします。

## 方法A: Codex CLIで登録する

### Context7

```bash
codex mcp add context7 -- npx -y @upstash/context7-mcp
```

### Playwright MCP

```bash
codex mcp add playwright -- npx @playwright/mcp@latest
```

### 確認

```bash
codex mcp list
```

## 方法B: project-scoped config

`.codex/config.example.toml` を参考に `.codex/config.toml` を作成します。

注意: `.codex/config.toml` は信頼済みプロジェクトで利用してください。

## 研修での確認プロンプト例

1. Context7を使って、現在のNext.jsでServer Actionsを使う際の注意点を調査してください。
2. Playwright MCPを使って http://localhost:3000 を開き、Tasks画面まで移動してください。
3. New Task画面でフォームの状態を確認し、未実装箇所を報告してください。まだコードは変更しないでください。
