import {test,expect,Locator} from "@playwright/test";

test("Static Table",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table:Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //count number of row

    const rows:Locator = table.locator("tr");
    await expect(rows).toHaveCount(7);

    const rowCount:number = await rows.count();
    console.log("Number of Rows:",rowCount);
    expect(rowCount).toBe(7);

    //count number of header/columns

    const columns:Locator = rows.locator("th");
    await expect(columns).toHaveCount(4); //approch:1

    const columnCount:number = await columns.count();
    console.log("Number of Column",columnCount);
    expect(columnCount).toBe(4);

    //3 Read all data from 3rd row

    const secondRowCell:Locator = rows.nth(2).locator('td');
    const secondRowData:string[] = await secondRowCell.allInnerTexts();
    console.log("Second Row Data:",secondRowData);

    await expect(secondRowCell).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);
     // using loop

     for(let text of secondRowData)
     {
        console.log(text)
     }

     //Read all data expect header

     const AllRowData:Locator[] = await rows.all();
     for(let value of AllRowData.slice(1))
     {
        const cols = await value.locator('td').allInnerTexts();
        console.log(cols);
     }

     //print bookname where author is Mukesh
     const mukeshbook:string[]=[];
     for(let value of AllRowData.slice(1))
     {
        const cells = await value.locator('td').allInnerTexts();
        const author = cells[1];
        const book = cells[0];

        if(author=="Mukesh")
        {
            console.log(`${author},${book}`);
            mukeshbook.push(book);
        }
     }
      expect(mukeshbook).toHaveLength(2);

      //total count of price
     let total:number =0;
     for(let text of AllRowData.slice(1))
     {
        const cells = await text.locator('td').allInnerTexts();
        const price = cells[3];
        total=total+parseInt(price);
        
     }
     console.log(total);
})