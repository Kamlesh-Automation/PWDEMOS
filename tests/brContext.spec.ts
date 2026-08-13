import {test,expect, chromium} from "@playwright/test";

test("Browser Context", async()=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto("https://testautomationpractice.blogspot.com/");
    expect(page1).toHaveTitle("Automation Testing Practice");

    const page2 = await context.newPage();
    await page2.goto("https://google.com/");
    expect(page2).toHaveTitle("Google")

    await page1.waitForTimeout(3000)
    await page2.waitForTimeout(3000)
})