import {test,expect, Locator} from "@playwright/test";

test("Autosuggestion Dropdown", async({page})=>{

    await page.goto("https://www.google.com/");
    await page.locator("#APjFqb").fill("playwright");
    
    const options:Locator = page.locator(".G43f7e li");
    await page.waitForTimeout(3000);
    const count  = await options.count();

    //total number of sueegted option
    console.log("Number of suggested option:",count)

    //pring all options 

    console.log(await options.nth(3).innerText());

    for(let i=0;i<count;i++)
    {
        console.log(await options.nth(i).innerText()); //inner text use for plain text
        //console.log(await options.nth(i).textContent());
    }

    //click on single item
    for(let i=0;i<count;i++)
    {
        const text = await options.nth(i).innerText();

        if(text==="playwright")
        {
            options.nth(i).click();
            break;
        }
        
    }

    await page.waitForTimeout(3000);

})