import {test,expect} from "@playwright/test";

test("popup",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    //multiple popup
    await Promise.all([page.waitForEvent('popup'),await page.locator("#PopUp").click()]);

    const allPopupWindow = context.pages();
    console.log("Number of Pages/Popup:",allPopupWindow.length);
    console.log(allPopupWindow[0].url()); //return url of main page/parent
    console.log(allPopupWindow[1].url());
    //console.log(allPopupWindow[2].url());

    for(const pw  of allPopupWindow)
    {
        const title = await pw.title();
        if(title.includes('selenium'))
        {
            pw.locator("[href='https://seleniumconf.com/']").click();
            await page.waitForTimeout(5000);
            await pw.close();
        }
    }

    await page.waitForTimeout(5000);

    




})