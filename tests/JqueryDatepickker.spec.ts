import {test, expect,Locator} from "@playwright/test";

test("Datepicker",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.locator("#datepicker").fill("08/15/2026");

    const dateInput:Locator = page.locator("#datepicker");
    await expect(dateInput).toBeVisible();

    //aprroch:2
    await dateInput.click();

    const year='2027';
    const month='Aug';
    const date='15';

    while(true)
    {
        const currentMonth = await page.locator(".ui-datepicker-month") .textContent();
        const currentYear = await page.locator(".ui-datepicker-year").textContent();

        if(currentMonth===month && currentYear===year)
        {
            break;
        }
        //future
        await page.locator(".ui-datepicker-next").click();

        //past
        //await page.locator(".ui-datepicker-prev").click();
    }

    const allDates = await page.locator(".ui-datepicker-calendar td").all();

    for(let dt of allDates)
    {
        const datetext = await dt.innerText();
        if(datetext===date)
        {
            await dt.click();
            break;
        }
    }
    await page.waitForTimeout(5000);


})