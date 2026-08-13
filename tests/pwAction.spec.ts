/*
Textbox / inputbox / Text input
Radio button
Checkbox
*/

import {test,expect,Locator} from "@playwright/test"

test("Input Box",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    let textbox = page.locator("#name");
    await expect(textbox).toBeVisible();
    await expect(textbox).toBeEnabled();
    const maxlength:string | null = await textbox.getAttribute("maxlength");
    expect(maxlength).toBe("15");
    await textbox.fill("Will Smith");

    console.log("Input Value of th Firstname:",await textbox.inputValue());
});

test("Radio button",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const radiobtn = page.locator("#male");
    await expect(radiobtn).toBeVisible();
    await expect(radiobtn).toBeEnabled();
    expect(await radiobtn.isChecked()).toBe(false);

    await radiobtn.check(); //select the radio button
    expect(await radiobtn.isChecked()).toBe(true);
    await expect(radiobtn).toBeChecked();

    await page.waitForTimeout(3000);
    
})

test.only("Checkbox",async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/");
        const sundaycheckbox:Locator =  page.getByLabel('sunday');
        //sundaycheckbox.check();
        //await expect(sundaycheckbox).toBeChecked();

        const days:string[] = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
        const checkboxes:Locator[] = days.map(index =>page.getByLabel(index));
        expect(checkboxes.length).toBe(7);

        //2. Select all checkbox and assert it.
/*
        for(const checkbox of checkboxes)
        {
            await checkbox.check();
            expect(checkbox).toBeChecked();
        }
        await page.waitForTimeout(2000);
*/

        //3. Uncheck last 3 checkboxes and assert
/*
        for(const checkbox of checkboxes.slice(-3))
        {
            await checkbox.uncheck();
            expect(checkbox).not.toBeChecked();
        }
        await page.waitForTimeout(2000);
*/
        //4. toggle uncheck checkbox checked and check should be unchecked
/*
        for(const checkbox of checkboxes)
        {
            if(await checkbox.isChecked())
            {
                await checkbox.uncheck();
                expect(checkbox).not.toBeChecked();
            }
            else
            {
                await checkbox.check();
                expect(checkbox).toBeChecked();
            }
        }
*/  
        //5. Randomaly checked checkboxes

        const indexes:number[]=[1,3,6];

        for(const i of indexes)
        {
            await checkboxes[i].check();
            await expect(checkboxes[i]).toBeChecked();
        }

        //6. label based on checkbox checked
/*
        const weekname:string = "Friday";
        for(const label of days)
        {
            if(label.toLowerCase() === weekname.toLowerCase())
            {
                const checkbox = page.getByLabel(label);
                checkbox.check();
                await expect(checkbox).toBeChecked();
            }
        }

*/

        await page.waitForTimeout(5000);
})


