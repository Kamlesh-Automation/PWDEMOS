import{test,expect} from "@playwright/test"

test("Mouse Hover", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const pointme = page.locator(".dropbtn");
    await pointme.hover();

    const laptop = page.locator(".dropdown-content a:nth-child(2)");
    await laptop.hover();

    await page.waitForTimeout(4000);
})


test("Right Click", async({page})=>{

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    const rightclick = page.locator("span.context-menu-one");
    await rightclick.click({button:'right'});

    await page.waitForTimeout(4000);
})

test("Double Click", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const btncopy = page.locator("button[ondblclick='myFunction1()']");
    await btncopy.dblclick();

    const value = page.locator("#field2");
    expect(value).toHaveValue("Hello World!");

    await page.waitForTimeout(4000);
})

test.only("Drag and Drop", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Approch:1
    const source = page.locator("#draggable");
    const target = page.locator("#droppable");
   /* await source.hover();
    await page.mouse.down();
    await target.hover();
    await page.mouse.up(); */

    //Approch:2
    await source.dragTo(target);
    await page.waitForTimeout(4000);
})