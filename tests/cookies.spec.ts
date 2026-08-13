import {test,expect,chromium} from "@playwright/test"

test("browser context",async()=>{

    const browser = await chromium.launch({headless:false}); //UI

    const context = await browser.newContext();
    const page = await context.newPage();
    context.addCookies(
        [
            {   name:'mycookie',
                value:'12345',
                url:'https://testautomationpractice.blogspot.com/p/download-files_25.html'
            }
        ]);
        console.log("cookie added..");

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");
    
    //get the details of cookie by name 
    const allCookiesadded = await context.cookies();
    const retrievedCookie = allCookiesadded.find((i)=>i.name==='mycookie');

    console.log("Retrived Cookie:",retrievedCookie);
    expect(retrievedCookie?.value).toBe('12345');
    expect(retrievedCookie).toBeDefined();

    //get all cookies
    console.log("Total number of cookies created:",allCookiesadded.length);
    expect(allCookiesadded.length).toBeGreaterThan(0);

    console.log("Print All cookies by loop");
    for(let cookie of allCookiesadded)
    {
        console.log(`${cookie.name},${cookie.value}`);
    }

    //clear all cookies
    context.clearCookies();

    //verify number of cookies after clear
    const allCookie = await context.cookies();
    console.log("Number of cookies after clear all cookies:",allCookie);
    expect(allCookie.length).toBe(0);
    await page.waitForTimeout(5000)
})