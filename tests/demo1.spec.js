import { test, expect } from '@playwright/test';

const searchData = [
  { keyword: 'Apple', expectedTitle: 'Apple' },
  { keyword: 'Microsoft', expectedTitle: 'Microsoft' },
  { keyword: 'OpenAI', expectedTitle: 'OpenAI' },
];

test.describe('Wikipedia Search Tests - Parameterized', () => {

  for (const data of searchData) {
    test(`Search Wikipedia for: ${data.keyword}`, async ({ page }) => {

      await test.step('Open Wikipedia', async () => {
        await page.goto('https://www.wikipedia.org/');
      });

      await test.step(`Search for ${data.keyword}`, async () => {
        await page.getByPlaceholder('Search Wikipedia').fill(data.keyword);
        await page.keyboard.press('Enter');
      });

      await test.step('Verify heading text', async () => {
        const heading = page.locator('#firstHeading');
        // Use toContainText to ignore case issues
        await expect(heading).toContainText(data.expectedTitle, { ignoreCase: true });
      });

    });
  }

});
