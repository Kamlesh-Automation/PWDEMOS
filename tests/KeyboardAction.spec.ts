import{test,expect} from "@playwright/test"

test("Keyboard Action",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const input1 = page.locator("#input1");

    await input1.focus() // input1.click();

    await page.keyboard.type("Welcome");

    await page.keyboard.down('Meta');
    await page.keyboard.press('A');
    await page.keyboard.up('Meta');

    await page.keyboard.down('Meta');
    await page.keyboard.press('C');
    await page.keyboard.up('Meta');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Meta+V');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Meta+V')

    await page.waitForTimeout(5000)
})