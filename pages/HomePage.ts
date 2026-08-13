import { Page, Locator,expect } from "@playwright/test";

export class HomePage {
    //define Variables
    private readonly page: Page;
    private readonly productList: Promise<Array<Locator>>;
    private readonly addToCartButton: Locator;
    private readonly cartLink: Locator;

    //Constructor
    constructor(page: Page) {
        this.page = page;
        //css selecters targeting all product links under the product cards

        this.productList = this.page.locator('#tbodyid div.card h4.card-title a').all();

        //Add to cart button 
        this.addToCartButton = this.page.locator('a:has-text("Add to cart")');

        //cart link in the top menu bar
        this.cartLink = this.page.locator('#cartur');
    }

    async addProductToCart(productName: string): Promise<void> {
        //click on the product link based on the product name
        const productElements = this.productList;

        for (const product of await productElements) {
            const name = await product.textContent();
            if (name?.trim() === productName) {
                await product.click();
                break;
            }
        };
         //await expect(this.addToCartButton).toBeVisible();
        //handle the alert popup after clicking on the add to cart button
        this.page.on('dialog', async dialog => {
            if (dialog.message().includes('added')) {
                await dialog.accept();
            }
        });
        //click on the add to cart button
        await this.addToCartButton.click();
    }
    //Method to navigate to the cart page
    async gotoCart() {
        await this.cartLink.click();
    }
}
