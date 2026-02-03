import { test, expect } from '@playwright/test';

test('sort products by price (low to high)', async ({ page }) => {
  // 1. Login
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  // 2. Change Sort Order
  // The dropdown has the class .product_sort_container
  await page.locator('.product_sort_container').selectOption('lohi');

  // 3. Validation
  // We grab the price of the VERY first item in the list
  const firstItemPrice = page.locator('.inventory_item_price').first();
  
  // Check if it equals $7.99
  await expect(firstItemPrice).toHaveText('$7.99');
});