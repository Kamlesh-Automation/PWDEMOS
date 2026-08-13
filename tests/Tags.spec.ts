import {test,expect} from "@playwright/test";

/*
test1 - sanity
test2 - sanity,regression
test3 - regression
*/

test('Test1',{tag:'@sanity'}, async({page})=>{
    await page.goto('https://www.demoblaze.com/');
    await expect(page).toHaveTitle('STORE');
})

test('Test2',{tag:['@sanity','@regression']}, async({page})=>{
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})

test('Test3',{tag:'@regression'}, async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle('Demo Web Shop');
})