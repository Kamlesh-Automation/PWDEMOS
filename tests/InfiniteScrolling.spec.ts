import{test,expect} from "@playwright/test"

test("Infinite Scroll", async({page})=>{
    test.slow()
    await page.goto("https://www.booksbykilo.in/new-books?weightrange=201to500gm");
    
    let previousHeight=0;
    let bookFound=false;
    while(true)
    {
        const title = await page.locator("#productsDiv h3").allInnerTexts();
        if(title.includes('I Love You Mummy (Gift Book)'))
        {
            console.log("Book Found");
            bookFound=true;
            expect(bookFound).toBeTruthy();
            break;
        }
        await page.evaluate( ()=>{
        window.scrollTo(0,document.body.scrollHeight);
        })

        await page.waitForTimeout(2000)

        const currentHeight = await page.evaluate( ()=>{
        return document.body.scrollHeight;
    })

    console.log("Previous Height:",previousHeight);
    console.log("Current Height:",currentHeight);

        if(currentHeight===previousHeight)
        {
            break;
        }
         previousHeight=currentHeight;
    }
    console.log("Reached end of the page"); 
    if(!bookFound)
    {
        console.log("Book Not Found")
    }
})