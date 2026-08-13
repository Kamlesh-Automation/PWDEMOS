import{test,expect} from "@playwright/test"

test("file upload", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").setInputFiles('uploads/kamlesh_Test_Engineerr.docx')
    await page.locator("button:has-text('Upload Single File')").click();
    const txt =await page.locator('#singleFileStatus').textContent();
    expect(txt).toContain('kamlesh');
    console.log("Uploaded Successful")
    await page.waitForTimeout(4000);
})

test.only("Multiple files upload", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles(['uploads/kamlesh_Test_Engineerr.docx','uploads/Playwright+Introduction.pdf'])
    await page.locator("button:has-text('Upload Multiple Files')").click();
    const txt1 =await page.locator('#multipleFilesStatus').textContent();
    expect(txt1).toContain('kamlesh');
    expect(txt1).toContain('Playwright');
    console.log("Uploaded Successful");
    console.log(txt1);

    
    await page.waitForTimeout(4000);
})

