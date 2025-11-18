import {test,expect} from '@playwright/test';   

test('verifiy page',async ({page})=>
    {
      await page.goto('https://google.com')      
      await page.waitForTimeout(2000);
      await page.screenshot({path:'google.png'});
      await expect(page).toHaveTitle(/google/i);
    });