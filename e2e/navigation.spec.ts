import { test, expect } from '@playwright/test';
import { format, addDays } from 'date-fns';

test.describe('navigation to habits', () => {
  test('navigation habits', async ({ page }) => {
    await page.goto('/habits');
    await expect(page.getByLabel('page title')).toContainText('Habits');
  });
});

test.describe('navigation to tracker without habits', () => {
  test('navigation to tracker without habits', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByLabel('hasNoHabits')).toBeVisible();
  });
});

test.describe('navigation to 404', () => {
  test('navigation with broken url', async ({ page }) => {
    await page.goto('/date/2025-01-01');
    await expect(page.getByLabel('page title')).toContainText(
      '404 - Page Not Found'
    );
  });

  test('navigation with not valid date', async ({ page }) => {
    await page.goto('/day/2025-02-30');
    await expect(page.getByRole('alertdialog')).toContainText(
      'Please provide a valid date'
    );
  });
});

test.describe('navigation to tracker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/habits');
    await page.getByPlaceholder('Add new habit').click();
    await page.getByPlaceholder('Add new habit').fill('Added habit');
    await page.getByPlaceholder('Add new habit').press('Enter');
  });

  test('navigation to root url', async ({ page }) => {
    await page.goto('/');
    const today = `Record habits for ${format(new Date(), 'yyyy-MM-dd')}`;
    await expect(page.getByLabel('page title')).toContainText(today);
  });

  test('navigation to /day/:day url', async ({ page }) => {
    await page.goto('/day/2025-04-01');
    await expect(page.getByLabel('page title')).toContainText(
      'Record habits for 2025-04-01'
    );
  });

  test('navigation to future date', async ({ page }) => {
    const futureDay = addDays(new Date(), 1);
    const futureDayStr = format(futureDay, 'yyyy-MM-dd');
    await page.goto(`/day/${futureDayStr}`);
    await expect(page.getByLabel('isFutureDate')).toBeVisible();
    await expect(page.getByLabel('date-picker')).toBeHidden();
  });
});
