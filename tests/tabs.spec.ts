import{test,expect,chromium} from "@playwright/test";

test("Tabs", async()=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const parentPage = await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/")
    //two statement put in one action
    const [childPage] = await Promise.all([context.waitForEvent('page'),parentPage.locator("button:has-text('New Tab')").click()]);

    //Approch:1 switch page and get title
    const pages = context.pages();
    console.log("Number of pages created",pages.length)

    console.log("Title of parent page:",await pages[0].title());
    console.log("Title of child page:",await pages[1].title());

    //Approch:2
    console.log("Title of parent page:-",await parentPage.title());
    console.log("Title of child page:-",await childPage.title());
})