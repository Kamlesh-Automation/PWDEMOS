import {test,expect} from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';

test('Demoblaze E2E Test', async ({page}) => {
    await page.goto('https://www.demoblaze.com/index.html');
    const loginPage = new LoginPage(page); 
    await loginPage.login('pavanol', 'test@123');
    //await loginPage.clickLoginLink();
    //await loginPage.enterUserName('testuser');
    //await loginPage.enterPassword('testpassword');
    //await loginPage.clickLoginButton(); 
    const homePage = new HomePage(page);
    await homePage.addProductToCart('Samsung galaxy s6');
    await page.waitForTimeout(4000); // Wait for 2 seconds to ensure the product is added to the cart
    await homePage.gotoCart();  
    await page.waitForTimeout(4000); // Wait for 2 seconds to ensure the cart page is loaded  
    const cartPage = new CartPage(page);
    const isProductInCart = await cartPage.isProductInCart('Samsung galaxy s6');
    expect(isProductInCart).toBe(true);
})