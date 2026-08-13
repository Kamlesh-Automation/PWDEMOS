import {test,expect} from "@playwright/test"

test("PLaywright Assertion Demo", async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    
    //1 autoretrying assertion (locator/page)

    expect(page).toHaveURL('https://demowebshop.tricentis.com/') //wait for correct url
    
    // auto rerty 

    await expect(page.locator('text=Welcome to our store')).toBeVisible();
    await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products');

    //2 Non retrying asssertion (execute immediate, no wait, no retry)
    
    const title = await page.title();
    expect(title.includes('Demo Web Shop')).toBeTruthy();


    //3 Negatin Matcher
    await expect(page.locator('text=Welcome to our store')).not.toBeVisible();
})