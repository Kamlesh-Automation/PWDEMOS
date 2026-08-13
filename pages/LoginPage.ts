import { Page, Locator } from "@playwright/test";

export class LoginPage {
    //define Variables
    private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly UserNameInput: Locator;
    private readonly PasswordInput: Locator;
    private readonly LoginButton: Locator;


    //Constructor
    constructor(page: Page) {
        this.page = page;
        this.loginLink = this.page.locator('#login2');
        this.UserNameInput = this.page.locator('#loginusername');
        this.PasswordInput = this.page.locator('#loginpassword');
        this.LoginButton = this.page.locator('button[onclick="logIn()"]');
    }

    //actions class

    async clickLoginLink(): Promise<void> {
        await this.loginLink.click();
    }

    async enterUserName(username: string): Promise<void> {
        await this.UserNameInput.clear();
        await this.UserNameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.PasswordInput.clear();
        await this.PasswordInput.fill(password);
    }

    async clickLoginButton(): Promise<void> {
        await this.LoginButton.click();
    }

    async login(username: string, password: string): Promise<void> {
        await this.clickLoginLink();
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}