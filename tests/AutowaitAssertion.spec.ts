import{test,expect} from "@playwright/test";

test("Autowait and Assertion", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    
    //Assertion

    await expect(page).toHaveURL('https://demowebshop.tricentis.com/',{timeout:10000});
    await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:10000});

    //Actions

    await page.locator('#small-searchterms').fill('laptop',{force:true});
    await page.locator('.button-1.search-box-button').click({force:true})

    
})