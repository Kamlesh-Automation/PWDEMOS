import{test,expect} from "@playwright/test";
//const {test,expect} = require('@playwright/test');

test("Verify the Title",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    let title:string = await page.title();
    console.log("Title:",title);
    await expect(page).toHaveTitle("Automation Testing Practice");
    
})