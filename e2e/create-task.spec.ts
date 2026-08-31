import { expect, test } from "@playwright/test";

test("new task form exposes validated task fields", async ({ page }) => {
  await page.goto("/tasks/new");

  await expect(page.getByRole("heading", { name: "New Task" })).toBeVisible();
  await expect(page.getByLabel("Title")).toHaveAttribute("required", "");
  await expect(page.getByLabel("Title")).toHaveAttribute("maxlength", "200");
  await expect(page.getByLabel("Status")).toHaveValue("TODO");
  await expect(page.getByRole("button", { name: "Save" })).toBeEnabled();

  await page.getByRole("button", { name: "Save" }).click();

  await expect(page).toHaveURL(/\/tasks\/new$/);
  await expect(page.getByLabel("Title")).toBeFocused();
});
