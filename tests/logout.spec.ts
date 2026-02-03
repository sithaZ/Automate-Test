import { test, expect } from '@playwright/test';

test('user can log out successfully', async ({ page }) => {
  // 1. Login
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  // 2. Open the Hamburger Menu
  // "react-burger-menu-btn" is the ID for the menu button
  await page.getByRole('button', { name: 'Open Menu' }).click();

  // 3. Click Logout
  // The menu animation takes a split second, but Playwright auto-waits!
  await page.getByRole('link', { name: 'Logout' }).click();

  // 4. Validation
  // We should see the login button again
  await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  // We should be back at the base URL (no inventory.html)
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});