import {test,expect} from '@playwright/test';
import * as fs from 'fs';
import {parse} from 'csv-parse/sync';

/*
Pre-requisite:
1. Create a csv file with the name data.csv in testdata folder.
2. Install the csv-parse package using the command : npm install csv-parse
*/

//Reading the Data from csv file
const csvPath="testdata/data.csv";
const fileContent = fs.readFileSync(csvPath, 'utf-8');

//Parsing the CSV data
const records:any = parse(fileContent, {
    columns: true,
    skip_empty_lines: true
});

//main test suite
test.describe('Login data driven test', async () => {
    for (const data of records) {

        test(`Login test for: ${data.email} and ${data.password}`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');
            //fill login form
            await page.locator('#Email').fill(data.email);
            await page.locator('#Password').fill(data.password);
            await page.locator("input[value='Log in']").click();

            if (data.validity.toLowerCase() === 'valid') {
                //Asser logout link is available 
                const logoutLink = page.locator('.ico-logout');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
            } else {
                //Assert error messsage is visible 
                const errorMsg = page.locator('.validation-summary-errors');
                await expect(errorMsg).toBeVisible({ timeout: 5000 });
                //Asert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }

        });
    }
});