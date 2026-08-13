import {Page, Locator} from '@playwright/test';

export class CartPage {
    //define Variables
    private readonly page: Page;
    private readonly productNameInCart: Promise<Array<Locator>>;
    //Constructor
    constructor(page: Page) {
        this.page = page;
        //css selecters targeting all product names under the cart table
        this.productNameInCart = this.page.locator('#tbodyid tr td:nth-child(2)').all();
    }

    async isProductInCart(productName: string): Promise<boolean> {
        const productElements = this.productNameInCart;
        
        for (const product of await productElements) 
            {
                const name = await product.textContent();
                console.log(`Product name in cart: ${name}`);
                if (name?.trim() === productName) {
                    return true;
                }
            }
        return false;
    }
}