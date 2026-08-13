import {test,expect,Locator} from "@playwright/test";

test("Sorted Dropdown",async({page})=>{
      await page.goto("https://testautomationpractice.blogspot.com/");
      const dropdownOption:Locator = page.locator("#colors>option");
      const optionText:string[] = (await dropdownOption.allTextContents()).map(text=>text.trim());
      
      const originalList:string[] = [...optionText]; // using spret method(... -> do not change original)
      const sortedList:string[] = [...optionText.sort()];


      console.log("Original List:",originalList);
      console.log("Sorted List:",sortedList);

      //console.log("Sorted List:",sortedList);
      //expect(originalList).toEqual(sortedList);



})