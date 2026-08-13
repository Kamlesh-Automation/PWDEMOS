import{test,expect} from "@playwright/test"

test("Automatic Scroll", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#footer-3 a:first-child").click();
    const logo = page.getByAltText("iStock by Getty Images logo");
    expect(logo).toBeTruthy();
    await page.waitForTimeout(4000)
})

test("Scrolling inside Dropdown", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#comboBox").click();
    const numb = page.locator("div:nth-child(70)");
    console.log("option captured from dropdown",await numb.innerText());
    await numb.click();
    await page.waitForTimeout(4000)
})

test.only("Scrolling Inside Table", async({page})=>{

    await page.goto("https://datatables.net/examples/core/basic_init/scroll_xy.html");
    const name =  page.locator("tbody tr:nth-child(10) td:nth-child(2)").innerText();
    console.log("Last row and second column :",await name);

    const email = page.locator("tbody tr:nth-child(10) td:nth-child(9)").innerText();
    console.log("Last row and last column:",await email);
    
    await page.waitForTimeout(4000)
})