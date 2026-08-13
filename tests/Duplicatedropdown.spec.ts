import {test,expect,Locator} from "@playwright/test";

test("Duplicate Dropdown",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const dropdownOption:Locator = page.locator("#colors>option");
    const optionText:string[] = (await dropdownOption.allTextContents()).map(text=>text.trim());

    const myset = new Set<string>();
    const duplicates:string[]=[];

    for(const value of optionText)
    {
        if(myset.has(value))
        {
            duplicates.push(value);
        }
        else
        {
            myset.add(value);
        }
    }
    //console.log("Duplicate value:",duplicates);

    //expect(duplicates.length).toBe(0);
    if(duplicates.length>0)
    {
        console.log("Duplicate value:",duplicates);
    }
    else
    {
        console.log("No Duplicate value found");
    }
})