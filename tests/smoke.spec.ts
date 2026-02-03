import { test, expect } from '@playwright/test';

test('Sauce Demo homepage loads', async ({ page }) => {
  // 1. Go to the target website
  await page.goto('https://www.saucedemo.com/');

  // 2. Validation: Check if the browser title contains "Swag Labs"
  await expect(page).toHaveTitle(/Swag Labs/);
});