/// <reference types="node" />
import{test,expect} from '@playwright/test';
import * as fs from 'fs';
import * as XLSX from 'xlsx';

//reading the data from excel file
//file-->workbpook-->sheet-->row-->cell
const excelPath="testdata/data.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

//converting the worksheet data to JSON format

const loginData:any = XLSX.utils.sheet_to_json(worksheet);
console.log(loginData);
//main test suite

test.describe('Login data driven test', async () => {
    for (const {email, password, validity} of loginData) {

        test(`Login test for: ${email} and ${password}`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');
            //fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator("input[value='Log in']").click();

            if (validity.toLowerCase() === 'valid') {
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