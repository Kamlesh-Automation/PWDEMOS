import {test,expect} from "@playwright/test";

test("Assignment", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");
    const frame1 = page.frameLocator("[src='frame_1.html']");
    frame1.locator("[name='mytext1']").fill("Frame-1");

    await page.waitForTimeout(2000);
    const frame2 = page.frameLocator("[src='frame_2.html']");
    frame2.locator("[name='mytext2']").fill("Frame-2");

   await page.waitForTimeout(2000);
    const frame3 = page.frameLocator("[src='frame_3.html']");
    frame3.locator("[name='mytext3']").fill("Frame-3");

    await page.waitForTimeout(2000);
    const frame4 = page.frameLocator("[src='frame_4.html']");
    frame4.locator("[name='mytext4']").fill("Frame-4");

    const frame5 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_5"});
    if(frame5)
    {
        await frame5.locator("[name='mytext5']").fill("Frame-5");
        await frame5.locator("[href='https://a9t9.com']").click();
        const logo = frame5.locator("[alt='Ui.Vision by a9t9 software - Image-Driven Automation']");
        expect(logo).toBeVisible();
    }
    else
    {
        console.log("No frame found..");
    }
    await page.waitForTimeout(5000);


})