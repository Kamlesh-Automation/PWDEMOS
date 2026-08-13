import {test,expect} from "@playwright/test"
//import fs from "fs"

test("Download the file",async({page})=>{

  await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");
  page.locator("#inputText").fill("Welocme");
  page.locator("#generateTxt").click();

  //start waiting for download before clicking
  const [download] = await Promise.all([page.waitForEvent('download'),
  page.locator("#txtDownloadLink").click()]);

  //save the custom path
  const downloadpath="download/testfile.txt";
  download.saveAs(downloadpath);

  //check if file is exist in path

  //const fileexist = fs.existSync(downloadpath);
  //expect(fileexist).toBe
  

  await page.waitForTimeout(5000);
})
