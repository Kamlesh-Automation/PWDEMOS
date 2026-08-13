import { test, expect } from "@playwright/test"


    test.beforeEach('BeforeEach',async ()=>{
        console.log("this is before each block");
    })
    test.afterEach('AfterEach',async ()=>{
        console.log("this is after each block");
    })

    test("Test1", async () => {
        console.log("this is test1....");
    })
    test("Test2", async () => {
        console.log("this is test2....");
    })

    test("Test3", async () => {
        console.log("this is test3....");
    })
    test("Test4", async () => {
        console.log("this is test4....");
    })

