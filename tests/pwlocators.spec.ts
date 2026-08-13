import{test,expect,Locator} from "@playwright/test";

test("PLaywright Locators",async({page})=>{

    await page.goto("http://127.0.0.1:5500/tests/demo.html");

    //1. getByAltText()
    await expect(page.getByAltText("logo image")).toBeVisible();

    //2. getByText()
    await expect(page.getByText("List item 1")).toBeVisible();
    await expect(page.getByText("List item 2 with ")).toBeVisible();
    await expect(page.getByText("Submit Form")).toBeVisible();
    //diffrent way
    const p:Locator = page.getByText("Click the button above to submit your information.");
    await expect(p).toBeVisible();

    //3. getByRole()
    //button
    await expect(page.getByRole('button',{name:/Primary Action/i})).toBeVisible();
    await expect(page.getByRole('button',{name:/Toggle Button/i})).toBeVisible();
    //Textbox & checkbox
    await page.getByRole('textbox',{name:/Username:/i}).fill("Kamlesh_123");
    await page.getByRole('checkbox',{name:/Accept terms/i}).click();
    //link
    await page.getByRole('link',{name:'Home'}).first().click();
    await page.getByRole('link',{name:'Products'}).first().click();
    await page.getByRole('link',{name:'Contact'}).first().click();
    
    //4.getByLabel

    await page.getByLabel("Email Address:").fill("test@test.com");
    await page.getByLabel("Password:").fill("123456");
    await page.getByLabel("Your Age:").fill("35");
    await page.getByLabel("Standard").click();

    //5. getByPlaceholder()

    await page.getByPlaceholder("Enter your full name").fill("FullName");
    await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("1234567890");
    await page.getByPlaceholder("Search products...").fill("macbook");
    await page.getByRole('button',{name:'Search'}).click();

    //6. getByTitle

    await page.getByTitle("Home page link").click();
    await page.getByTitle("HyperText Markup Language").click();
    //await page.getByTitle("Click to save your changes").click();
    await page.getByRole('button',{name:'Save'}).click();


    //7. getByTestId()

    await expect(page.getByTestId("profile-name")).toHaveText("John Doe");
    await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
    //await expect(page.getByTestId("product-name")).toHaveText("Product A");
    //await expect(page.getByTestId("product-price")).toHaveText("$19.99");
    await page.pause();
})