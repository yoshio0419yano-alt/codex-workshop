import { expect, test } from "@playwright/test";

test("starter app opens and shows mock tasks", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Codex実践ワークショップ" })).toBeVisible();

  await page.getByRole("link", { name: "スターター画面を確認" }).click();
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
  await expect(page.getByText("Neonへ接続する")).toBeVisible();
});
