import{test,expect} from "@playwright/test";

test("Verify the URL",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const url =page.url();
    console.log(url);
    await expect(page).toHaveURL(/blogspot/);
})