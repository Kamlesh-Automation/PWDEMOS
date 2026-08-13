import{test,expect} from "@playwright/test"

test("Authenticated Popup",async({browser})=>{

    const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
    const page = await context.newPage();

    //https://username:password@the-internet.herokuapp.com/basic_auth
    //page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");
    page.goto("https://the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState();
    await expect(page.locator('text=Congratulations')).toBeVisible();

    await page.waitForTimeout(5000);
})