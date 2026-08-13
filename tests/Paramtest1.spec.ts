import { test, expect } from "@playwright/test";

const searchItems: string[] = ['laptop', 'Gift card', 'smartphone', 'monitor'];

//using for loop
/*for(const item of searchItems)
{
test(`search the ${item}`, async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator('#small-searchterms').fill(item); //fill the text in search box
    await page.locator('.button-1.search-box-button').click(); //click the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item,{ignoreCase:true}); //check if result match or not
});
}*/

//using forEach function
/*
searchItems.forEach((item)=>{
   
    test(`search the ${item}`, async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator('#small-searchterms').fill(item); //fill the text in search box
    await page.locator('.button-1.search-box-button').click(); //click the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item,{ignoreCase:true}); //check if result match or not
}); 
}) */


test.describe("searching items", async () => {
    searchItems.forEach((item) => {

        test(`search the ${item}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            await page.locator('#small-searchterms').fill(item); //fill the text in search box
            await page.locator('.button-1.search-box-button').click(); //click the button
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true }); //check if result match or not
        });
    })
})
