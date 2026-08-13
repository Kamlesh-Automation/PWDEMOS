import {test,expect,chromium} from "@playwright/test"

test("browser context",async()=>{

    const browser = await chromium.launch({headless:false}); //UI
    //const browser = await chromium.launch({headless:true}); //without UI

    const context = await browser.newContext(
        {
            viewport:{width:400,height:400},
            locale:'en-US',
            //proxy:{server:'http://myproxy.com:3245'}
            ignoreHTTPSErrors:true
        }
    );
    const page = await context.newPage();
    //await page.goto("https://google.com");
    await page.goto("https://expired.bedssl.com");
    console.log("Title of Page:",await page.title());
})