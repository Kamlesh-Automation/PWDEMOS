import { test, expect } from '@playwright/test';

test('Visual testing', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');

    //Approch1

    //const screenshot = await page.screenshot();
    //expect(screenshot).toMatchSnapshot('homepage.png');

    //Approch2
    await expect(page).toHaveScreenshot();

    //compare snapshot of the element

    const logo = page.locator('img[alt="Tricentis Demo Web Shop"]');
    expect(await logo.screenshot()).toMatchSnapshot('logo.png');
});