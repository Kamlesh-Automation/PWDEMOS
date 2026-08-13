import { test, expect } from '@playwright/test';

test('test', async ({ page}) => {

  //context.tracing.start({screenshots:true,snapshots:true});
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('testing partner');
  await page.locator('#loginpassword').fill('123456');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
  //context.tracing.stop({path:'trace.zip'});
});