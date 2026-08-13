import { test, expect, Page } from "@playwright/test"

/*
    open app --beforeAll()

    login
        find product
    login
        add product
    logout

    close app --afterAll()
*/

let page: Page;

test.beforeAll('Open app', async ({ browser }) => {

    page = await browser.newPage();
    await page.goto('https://www.demoblaze.com');
})

test.afterAll('Closing app', async () => {
    await page.close();
})

test.beforeEach('Login', async () => {

    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('testing partner');
    await page.locator('#loginpassword').fill('123456');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(3000)
})

test.afterEach('LogOut', async () => {

    await page.getByRole('link', { name: 'Log out' }).click();
})

test('Find Product', async () => {

    const products =  page.locator('#tbodyid .hrefch');
    const count = await products.count();
    console.log("Number of Product",count);
    await expect(products).toHaveCount(9);
})

test('Add Product', async () => {

    await page.locator("text='Samsung galaxy s7'").click();

    //Handle the alert before the click 
    page.once('dialog', async(dialog)=>{
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();
    });
    page.locator('.btn.btn-success.btn-lg').click();
});


