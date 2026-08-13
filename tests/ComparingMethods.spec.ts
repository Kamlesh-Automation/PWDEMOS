import {test,expect,Locator} from "@playwright/test";

test("Coparing Methods",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    const products:Locator = page.locator(".product-title");

/*
    //1. innerText VS textContent

    //console.log(await products.nth(1).innerText());
    //console.log(await products.nth(1).textContent());
    const count = await products.count();
    console.log("Total Products:",count);

    for(let i=0;i<count;i++)
    {
        //const productName = await products.nth(i).innerText();
        //console.log(productName);

        const productName: string | null= await products.nth(i).textContent();
        console.log(productName?.trim());
    }
*/
    //2. allInnerText() Vs allTextcontent()
/*
    console.log("Comparing allInnerText vs allTextContent");

    //const productsNames:string[] = await products.allInnerTexts();
    //console.log("ProductName captured by AllinnerText",productsNames); 

    const productsNames:string[] = await products.allTextContents();
    //console.log("ProductName captured by allTextContents:",productsNames); 
    const trimmedProductName:string[] = productsNames.map(text=>text.trim());
    console.log(trimmedProductName)
*/

const productLocators:Locator[] = await products.all();
console.log(productLocators);

//console.log(await productLocators[1].innerText());

for(let prodlocator of productLocators)
{
    console.log(await prodlocator.innerText());
}
})