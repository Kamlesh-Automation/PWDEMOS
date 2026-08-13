import {test,expect} from "@playwright/test"

test("PLaywright Assertion Demo", async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    
    //Hard Assertion
    /*
    await expect(page).toHaveTitle('Demo Web Shop2');
    expect(page).toHaveURL('https://demowebshop.tricentis.com/') //wait for correct url
    
    const logo = page.getByAltText('Tricentis Demo Web Shop');
    expect(logo).toBeVisible();
    */
   
   //Soft Assertion 
    await expect(page).toHaveTitle('Demo Web Shop2');
    expect(page).toHaveURL('https://demowebshop.tricentis.com/') //wait for correct url
    
    const logo = page.getByAltText('Tricentis Demo Web Shop');
    expect(logo).toBeVisible();
})