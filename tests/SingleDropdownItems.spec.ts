import {test,Locator,expect} from "@playwright/test";

//single value selelct dropdown.

test("Single Dropdown",async({page})=>{

    //1) Select option from the dropdown (4 ways)
    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.locator("#country").selectOption("Germany");
    //await page.locator("#country").selectOption({value:'france'});
    //await page.locator("#country").selectOption({label:'United Kingdom'});
    await page.locator("#country").selectOption({index:5});

    //2) Select number of option in the dropdown
    const dropdownOptions:Locator = page.locator("#country>option");
    await expect(dropdownOptions).toHaveCount(10);

    //3) check an option present in the dropdown
    const optionText:string[] = (await dropdownOptions.allTextContents()).map(text=>text.trim());
    console.log(optionText);

    expect(optionText).toContain('Japan');

    //4) printing option from dropdown

    for(const value of optionText)
    {
        console.log(value);
    }
    await page.waitForTimeout(2000);
})