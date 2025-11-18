import { test, expect } from '@playwright/test';

test('Google Search for Playwright', async ({ page }) => {
  await page.goto('https://google.com');

  // Accept Google consent if appears
  const agreeButton = page.getByRole('button', { name: /I agree|Accept all/i });
  await page.waitForTimeout(8000);
  if (await agreeButton.isVisible().catch(() => false)) {
      await page.waitForTimeout(8000);

    await agreeButton.click();
   
  }

  // Search text
  await page.getByRole('combobox', { name: /search/i }).fill('Playwright Testing');
  await page.keyboard.press('Enter');
        await page.waitForTimeout(8000);

  // Verify page loaded
  await expect(page.locator('body')).toContainText(/Playwright/i);
          await page.waitForTimeout(8000);

});
