import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">2-Day Hands-on Workshop</p>
      <h1>Codex実践ワークショップ</h1>
      <p className="lead">
        このスターターから、Codex・MCP・Next.js・Neon・GitHub・Vercelを使って
        タスク管理Webアプリを完成させます。
      </p>
      <div className="actions">
        <Link className="button" href="/tasks">スターター画面を確認</Link>
        <a className="button secondary" href="/api/health">Health API</a>
      </div>
      <div className="notice">
        <strong>Starter mode:</strong> 現在はモックデータで動作しています。Neon接続は研修中に実装します。
        <br />
        AIが生成した変更はdiffとテストを確認してから採用してください。
      </div>
    </section>
  );
}
