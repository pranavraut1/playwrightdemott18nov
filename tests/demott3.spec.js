import { test, expect } from '@playwright/test';

test('SauceDemo Login Test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.waitForTimeout(4000);
  
  await page.click('#login-button');
  await page.waitForTimeout(5000);
  

  await expect(page.locator('.title')).toHaveText('Products');
});
