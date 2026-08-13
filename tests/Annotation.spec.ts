import {test,expect} from "@playwright/test"
/*
only
skip
fail
fixme
slow
*/
test('Annotation1', async({page})=>{
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})

test.skip('Annotation2', async({page})=>{
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})
//skip based on condition
test('Annotation3', async({page,browserName})=>{
    test.skip(browserName==='firefox', 'this test skipped if browser is firefox');
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})

test.fail('Annotation4', async({page})=>{
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})

test.fixme('Annotation5', async({page})=>{
    await page.goto('https://google.com');
})

test('Annotation6',async({page})=>{
    test.slow(); //90 seconds take to complete
    await page.goto('https://google.com');
    await expect(page).toHaveTitle('Google');
})

