import {test,expect, Locator} from "@playwright/test";

test("Dynamic Dropdown", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("username").fill("Admin");
    await page.getByPlaceholder("password").fill("admin123");
    await page.locator("[type='submit']").click();

    await page.getByText("PIM").click();
    await page.waitForTimeout(5000)
    
    //click on dropdown icon
    await page.locator("form i").nth(3).click();
    await page.waitForTimeout(5000);

    //capture all option from th dropdown
    const option:Locator = page.locator("[role='listbox'] span");

    const count = await option.count();
    console.log("Total option in dropdown:",count);

    //console.log("Using AllTextContent:",await option.allTextContents());

    for(let i=0;i<count;i++)
    {
        console.log(await option.nth(i).innerText());
        //console.log(await option.nth(i).textContent());
    }
    //console.log(await option.nth(5).innerText());


    await page.waitForTimeout(5000);
})