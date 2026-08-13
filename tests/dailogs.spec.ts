//alert(), confirm(), prompt() dialogs/jsalerts
// reference:playwright website
//1. By default, dailogs are auto-dismissed by playwright, so u dont have to handle them.
//2. however you can register a dailogs handler before the action that trigger the dailog top 
//either dailog.accept() or dailog.dismiss() it.

import {test, expect,Locator} from "@playwright/test";

test("Simple Dailog",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',(dialog)=>{
        console.log("Dailog Type is:",dialog.type());
        expect(dialog.type()).toContain('alert');
        console.log("Dailog Message is:",dialog.message());
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    });
    await page.locator("#alertBtn").click();
    await page.waitForTimeout(5000);
})

test("Confirm Dailog",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',(dialog)=>{
        console.log("Dailog Type is:",dialog.type());
        expect(dialog.type()).toContain('confirm');
        console.log("Dailog Message is:",dialog.message());
        expect(dialog.message()).toContain("Press a button!");
        //dialog.accept();
        dialog.dismiss();
    });
    await page.locator("#confirmBtn").click();
    const text = await page.locator("#demo").innerText();
    console.log("Output Text:",text);
    expect(page.locator("#demo")).toHaveText("You pressed Cancel!");
    await page.waitForTimeout(5000);
})

test.only("Prompt Dailog",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',(dialog)=>{
        console.log("Dailog Type is:",dialog.type());
        expect(dialog.type()).toContain('prompt');
        console.log("Dailog Message is:",dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");

        dialog.accept("Playwright");
    });
    await page.locator("#promptBtn").click();
    const text = await page.locator("#demo").innerText();
    console.log("Output Text:",text);
    expect(page.locator("#demo")).toHaveText("Hello Playwright! How are you today?")
    await page.waitForTimeout(5000);
})