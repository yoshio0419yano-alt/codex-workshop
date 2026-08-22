import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codex Workshop Task Manager",
  description: "Starter application for the Codex hands-on workshop",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/">Codex Workshop</Link>
            <nav aria-label="Main navigation">
              <Link href="/tasks">Tasks</Link>
              <Link href="/tasks/new">New Task</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
