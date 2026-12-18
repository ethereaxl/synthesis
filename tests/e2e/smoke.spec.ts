import { test, expect } from '@playwright/test';

test('app renders keyboard', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('keyboard')).toBeVisible();
});