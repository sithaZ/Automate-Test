import { test, expect } from '@playwright/test';

test('add product to cart', async ({ page }) => {
  // 1. Log in (We repeat this because every test starts with a fresh browser)
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  // 2. Add an item
  // There are multiple "Add to cart" buttons. We use .first() to pick the first one.
  await page.getByRole('button', { name: /add to cart/i }).first().click();

  // 3. Check the cart badge
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');
});
test('view cart page', async ({ page }) => {
  // 1. Log in and Add Item
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();
  await page.getByRole('button', { name: /add to cart/i }).first().click();

  // 2. Go to Cart
  await page.locator('.shopping_cart_link').click();

  // 3. Validation
  await expect(page).toHaveURL(/cart.html/);
  await expect(page.getByText('Your Cart')).toBeVisible();
});

test('remove item from cart', async ({ page }) => {
  // 1. Log in, Add Item, Go to Cart
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();
  await page.getByRole('button', { name: /add to cart/i }).first().click();
  await page.locator('.shopping_cart_link').click();

  // 2. Remove Item
  await page.getByRole('button', { name: /remove/i }).click();

  // 3. Validation: Badge should disappear or count should be 0
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});