import { test, expect } from '@playwright/test';

test('complete checkout successfully', async ({ page }) => {
  // 1. Login & Add to Cart
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();
  await page.getByRole('button', { name: /add to cart/i }).first().click();
  
  // 2. Start Checkout
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: /checkout/i }).click();

  // 3. Fill Information
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: /continue/i }).click();

  // 4. Finish
  await page.getByRole('button', { name: /finish/i }).click();

  // 5. Assert Success
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

test('checkout fails if info missing', async ({ page }) => {
  // 1. Login & Add to Cart
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();
  await page.getByRole('button', { name: /add to cart/i }).first().click();
  
  // 2. Start Checkout & Try to Skip Forms
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: /checkout/i }).click();
  
  // Click continue without filling anything
  await page.getByRole('button', { name: /continue/i }).click();

  // 3. Assert Error Message
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});