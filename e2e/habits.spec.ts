import { test, expect } from '@playwright/test';

test.describe('add habit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
  });

  test('added habit in habits', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
  });
  test('added habit in habit tracker', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
  });
  test('added habit with the same name', async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByLabel('errorMsg')).toBeVisible();
    await expect(page.getByLabel('errorMsg')).toContainText(
      'Habit with the same name is already in habits!'
    );
  });

  test('added habit name as space', async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('  ');
    await page.getByPlaceholder('Add new habit').press('Enter');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByLabel('errorMsg')).toBeVisible();
    await expect(page.getByLabel('errorMsg')).toContainText(
      "Habit name can't be empty"
    );
  });
});

test.describe('remove habit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added another habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
  });
  test('added habits in habits and tracker', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('ADDED ANOTHER HABIT')).toHaveCount(1);
    await page.goto('/');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('ADDED ANOTHER HABIT')).toHaveCount(1);
  });
  test('deleted habit in habits and tracker', async ({ page }) => {
    await page.goto('/habits');
    await page
      .locator('tr')
      .filter({ hasText: 'ADDED ANOTHER HABIT✎ Delete' })
      .locator('button[name="delete"]')
      .click();
    await page.getByRole('button', { name: '✔️' }).click();
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('ADDED ANOTHER HABIT')).toHaveCount(0);
    await page.goto('/');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('ADDED ANOTHER HABIT')).toHaveCount(0);
  });
});

test.describe('rename habit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added another habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
  });
  test('rename habit in habits', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await page
      .locator('tr')
      .filter({ hasText: 'ADDED HABIT✎ Delete' })
      .locator('button[name="edit"]')
      .click();
    await page.locator('#edit_habit_name').click();
    await page.locator('#edit_habit_name').fill('habit with new name');
    await page.locator('#edit_habit_name').press('Enter');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(0);
    await expect(page.getByText('HABIT WITH NEW NAME')).toHaveCount(1);
  });
  test('renamed habit in tracker', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await page
      .locator('tr')
      .filter({ hasText: 'ADDED HABIT✎ Delete' })
      .locator('button[name="edit"]')
      .click();
    await page.locator('#edit_habit_name').click();
    await page.locator('#edit_habit_name').fill('habit with new name');
    await page.locator('#edit_habit_name').press('Enter');
    await page.goto('/day/2025-04-01');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(0);
    await expect(page.getByText('HABIT WITH NEW NAME')).toHaveCount(1);
  });
  test('renamed habit in tracker keeps value', async ({ page }) => {
    await page.goto('/day/2025-04-01');
    await page.getByText('To do').nth(1).click();
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await page
      .locator('tr')
      .filter({ hasText: 'ADDED HABIT✎ Delete' })
      .locator('button[name="edit"]')
      .click();
    await page.locator('#edit_habit_name').click();
    await page.locator('#edit_habit_name').fill('habit with new name');
    await page.locator('#edit_habit_name').press('Enter');
    await page.goto('/day/2025-04-01');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(0);
    await expect(page.getByText('HABIT WITH NEW NAME')).toHaveCount(1);
    await expect(page.getByText('Done').nth(1)).toBeChecked();
  });
});

test.describe('deactivate habits', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added another habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
  });
  test('deactivate habit', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('ADDED ANOTHER HABIT')).toHaveCount(1);
    await page
      .locator('tr')
      .filter({ hasText: 'ADDED ANOTHER HABIT✎ Delete' })
      .locator('label span')
      .click();
    await page.goto('/day/2025-04-01');
    await expect(page.getByText('ADDED HABIT')).toHaveCount(1);
    await expect(page.getByText('HABIT WITH NEW NAME')).toHaveCount(0);
  });
});
