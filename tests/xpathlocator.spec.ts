import{test,expect, Locator} from "@playwright/test";

test("Xpath Locators",async({page})=>{
    
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("//input[@id='newsletter-email']").fill("kamlesh");
    console.log(await page.locator("//h2[contains(.,'$25 Virtual Gift Card')]").textContent());
    
    let products: Locator=  page.locator("//h2//a[contains(@href,'computer')]");
    let prodcutcount:number = await products.count();
    expect(prodcutcount).toBeGreaterThan(0);
    //console.log(await products.textContent()); //strict violant becoz multiple value
    console.log("Fisrt Product",await products.first().textContent());
    console.log("Last Product",await products.last().textContent());
    console.log("N-th Computer product: ",await products.nth(1).textContent());


    let productTitle: string[] =await products.allTextContents();
    console.log(productTitle);

    for(let pt of productTitle)
    {
        console.log(pt);
    }

    //Xpath with star-with()

    console.log("starts-with Xpath:",await page.locator("//h2//a[starts-with(text(),'Simple')]").textContent());
    
    //Xpath with last()

    console.log("Xapth with Last():",await page.locator("//div[@class='column my-account']//li[last()]").textContent());

    //xapth with text()

    console.log("Xpath with text():",await page.locator("//strong[text()='Newsletter']").textContent());
    
    //xapth with position()

    console.log("Xapth with position():",await page.locator("//div[@class='block block-category-navigation']//li[position()=7]").textContent());
    
    await page.pause();
})