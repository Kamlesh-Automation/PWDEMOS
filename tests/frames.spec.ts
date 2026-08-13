import {test,expect} from "@playwright/test";

test("Frames demo", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");

    // count total frames
/*
    const frames = page.frames();
    console.log(frames.length);

    //---Approch:1 using Page.frame()------

    const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"});
    if(frame)
    {
        await frame.locator("[name='mytext1']").fill("Frame1");
        //frame.fill("[name='mytext1']","frame1")
    }
    else
    {
        console.log("No frame found..")
    }
*/
// ------Approch:2 using framelocator--------

 const inputBox = page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
 inputBox.fill("Qwerty");
    await page.waitForTimeout(5000);

})


test.only("Inner demo-framelocator", async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"});
    
    if(frame3)
    {
        await frame3.locator("[name='mytext3']").fill("Frame3");
        const childframe = frame3.childFrames();
        console.log("Child frames count:",childframe.length)
        const radio = childframe[0].getByLabel("I am a human");
        await radio.check();
        await expect(radio).toBeChecked();
    }
    else
    {
        console.log("No frame found..")
    }
    await page.waitForTimeout(5000);

})