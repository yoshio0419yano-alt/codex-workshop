import { expect, test, type Page } from "@playwright/test";

function taskCard(page: Page, title: string) {
  return page.getByRole("article").filter({
    has: page.getByText(title, { exact: true }),
  });
}

test("creates, edits, and deletes one uniquely named task", async ({ page }) => {
  test.setTimeout(60_000);

  const uniqueSuffix = `${Date.now()}-${test.info().workerIndex}-${Math.random().toString(36).slice(2, 8)}`;
  const originalTitle = `E2E task ${uniqueSuffix}`;
  const updatedTitle = `${originalTitle} updated`;
  const originalDescription = "Created by the Playwright CRUD flow.";
  const updatedDescription = "Updated by the Playwright CRUD flow.";

  await test.step("create a task", async () => {
    await page.goto("/tasks/new");
    await expect(page.getByRole("heading", { name: "New Task" })).toBeVisible();

    await page.getByLabel("Title", { exact: true }).fill(originalTitle);
    await page.getByLabel("Description", { exact: true }).fill(originalDescription);
    await page.getByLabel("Status", { exact: true }).selectOption("TODO");
    await page.getByRole("button", { name: "Save", exact: true }).click();

    await expect(page).toHaveURL(/\/tasks$/);
    const createdCard = taskCard(page, originalTitle);
    await expect(createdCard, "the newly created task should appear exactly once").toHaveCount(1);
    await expect(createdCard).toContainText(originalDescription);
    await expect(
      createdCard.getByLabel(`「${originalTitle}」のステータス`, { exact: true }),
    ).toHaveValue("TODO");
  });

  await test.step("edit the created task", async () => {
    const createdCard = taskCard(page, originalTitle);
    await createdCard.getByRole("link", { name: "Edit", exact: true }).click();

    await expect(page).toHaveURL(/\/tasks\/\d+\/edit$/);
    await expect(page.getByRole("heading", { name: "Edit Task" })).toBeVisible();
    await expect(page.getByLabel("Title", { exact: true })).toHaveValue(originalTitle);
    await expect(page.getByLabel("Description", { exact: true })).toHaveValue(originalDescription);

    await page.getByLabel("Title", { exact: true }).fill(updatedTitle);
    await page.getByLabel("Description", { exact: true }).fill(updatedDescription);
    await page.getByLabel("Status", { exact: true }).selectOption("DONE");
    await page.getByRole("button", { name: "Update", exact: true }).click();

    await expect(page).toHaveURL(/\/tasks$/);
    await expect(
      taskCard(page, originalTitle),
      "the old title should disappear after editing",
    ).toHaveCount(0);
    const updatedCard = taskCard(page, updatedTitle);
    await expect(updatedCard, "the edited task should appear exactly once").toHaveCount(1);
    await expect(updatedCard).toContainText(updatedDescription);
    await expect(
      updatedCard.getByLabel(`「${updatedTitle}」のステータス`, { exact: true }),
    ).toHaveValue("DONE");
  });

  await test.step("delete the edited task", async () => {
    const updatedCard = taskCard(page, updatedTitle);
    page.once("dialog", async (dialog) => {
      await dialog.accept();
    });

    await updatedCard
      .getByRole("button", { name: "Delete", exact: true })
      .click();

    await expect(
      taskCard(page, updatedTitle),
      "the task should no longer exist after deletion",
    ).toHaveCount(0);
  });
});
