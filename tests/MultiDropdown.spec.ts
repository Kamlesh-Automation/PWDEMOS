import {test,Locator,expect} from "@playwright/test";

//single value selelct dropdown.

test("Multi Dropdown",async({page})=>{

    //1) Select option from the dropdown (4 ways)
    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.locator("#colors").selectOption(["Red","Green","Blue"]);
    //await page.locator("#colors").selectOption(["red","green"]);
    //await page.locator("#colors").selectOption([{label:'Red'},{label:'Yellow'},{label:'White'}]);
    //sawait page.locator("#colors").selectOption([{index:1},{index:2},{index:5}]);
/*
    //2) Select number of option in the dropdown
    const dropdownOptions:Locator = page.locator("#colors>option");
    await expect(dropdownOptions).toHaveCount(7);

    //3) check an option present in the dropdown
    const optionText:string[] = (await dropdownOptions.allTextContents()).map(text=>text.trim());
    console.log(optionText);
    expect(optionText).toContain('Blue');

    //4) printing option from dropdown

    for(const value of optionText)
    {
        console.log(value);
    } */
    await page.waitForTimeout(2000); 
})